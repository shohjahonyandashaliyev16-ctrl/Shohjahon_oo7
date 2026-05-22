import { createClient } from '@supabase/supabase-js';
import { Project } from '@/types/portfolio';
import { portfolioProjects } from '@/data/portfolioData';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// True if keys are provided and look valid
export const isSupabaseConfigured = () => {
  return (
    supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl !== 'YOUR_SUPABASE_URL' &&
    supabaseAnonKey !== 'YOUR_SUPABASE_ANON_KEY'
  );
};

export const supabase = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Helper to open IndexedDB
const openDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('IndexedDB is not available on server-side'));
      return;
    }
    const request = indexedDB.open('ChustPortfolioDB', 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('store')) {
        db.createObjectStore('store');
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

// Helper to get value from IndexedDB
const getDBValue = async (key: string): Promise<any> => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('store', 'readonly');
      const store = tx.objectStore('store');
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } catch (e) {
    console.error('IndexedDB get error:', e);
    // Fallback to localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(key);
      if (stored) {
        try { return JSON.parse(stored); } catch { return null; }
      }
    }
    return null;
  }
};

// Helper to set value in IndexedDB
const setDBValue = async (key: string, value: any): Promise<void> => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('store', 'readwrite');
      const store = tx.objectStore('store');
      const req = store.put(value, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (e) {
    console.error('IndexedDB set error, falling back to localStorage:', e);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (err) {
        console.error('LocalStorage backup quota exceeded:', err);
      }
    }
  }
};

// Helper to get projects from IndexedDB or fallback to static data
const getLocalProjects = async (): Promise<Project[]> => {
  if (typeof window === 'undefined') return portfolioProjects;
  
  const stored = await getDBValue('portfolio_projects');
  if (stored) {
    return stored;
  }
  
  // Set default initial projects in IndexedDB if not already there
  await setDBValue('portfolio_projects', portfolioProjects);
  return portfolioProjects;
};

// Helper to save projects to IndexedDB
const saveLocalProjects = async (projects: Project[]): Promise<void> => {
  if (typeof window === 'undefined') return;
  await setDBValue('portfolio_projects', projects);
};

// Unified Portfolio Service Layer
export const portfolioService = {
  // Fetch all projects (both published and drafts, or filtered)
  async getProjects(options?: { onlyPublished?: boolean }): Promise<Project[]> {
    if (supabase) {
      try {
        let query = supabase.from('projects').select('*').order('created_at', { ascending: false });
        if (options?.onlyPublished) {
          query = query.eq('published', true);
        }
        const { data, error } = await query;
        if (error) throw error;
        
        // Map db fields to project interface
        return (data || []).map(p => this.mapDbProjectToInterface(p));
      } catch (err) {
        console.error('Supabase getProjects error, falling back to local storage:', err);
        // Fallback to local storage if DB fails
      }
    }
    
    // Local Storage / IndexedDB Mock
    const projects = await getLocalProjects();
    if (options?.onlyPublished) {
      return projects.filter(p => p.published !== false); // default to true if undefined
    }
    return projects;
  },

  // Fetch a single project by id or slug
  async getProject(idOrSlug: string): Promise<Project | null> {
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .or(`id.eq.${idOrSlug},slug.eq.${idOrSlug}`)
          .single();
          
        if (error) {
          if (error.code === 'PGRST116') return null; // Not found
          throw error;
        }
        return this.mapDbProjectToInterface(data);
      } catch (err) {
        console.error('Supabase getProject error, falling back to local storage:', err);
      }
    }

    const projects = await getLocalProjects();
    // Helper to generate slug if missing
    const findProject = projects.find(
      p => p.id === idOrSlug || this.generateSlug(p.title) === idOrSlug
    );
    return findProject || null;
  },

  // Create a new project
  async createProject(project: Omit<Project, 'id'> & { id?: string }): Promise<Project> {
    const newId = project.id || `proj-${Date.now()}`;
    const slug = this.generateSlug(project.title);
    
    const projectWithId: Project = {
      ...project,
      id: newId,
      published: project.published ?? true,
    };

    if (supabase) {
      try {
        const dbProject = this.mapInterfaceProjectToDb(projectWithId, slug);
        const { data, error } = await supabase
          .from('projects')
          .insert([dbProject])
          .select()
          .single();
          
        if (error) throw error;
        return this.mapDbProjectToInterface(data);
      } catch (err) {
        console.error('Supabase createProject error, falling back to local storage:', err);
      }
    }

    // Local Storage / IndexedDB Mock
    const projects = await getLocalProjects();
    projects.unshift(projectWithId);
    await saveLocalProjects(projects);
    return projectWithId;
  },

  // Update an existing project
  async updateProject(id: string, updates: Partial<Project>): Promise<Project> {
    if (supabase) {
      try {
        const slug = updates.title ? this.generateSlug(updates.title) : undefined;
        // Map updates to DB format
        /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
        const dbUpdates: any = {};
        if (updates.title !== undefined) dbUpdates.title = updates.title;
        if (slug !== undefined) dbUpdates.slug = slug;
        if (updates.description !== undefined) dbUpdates.description = updates.description;
        if (updates.longDescription !== undefined) dbUpdates.long_description = updates.longDescription;
        if (updates.category !== undefined) dbUpdates.category = updates.category;
        if (updates.categoryLabel !== undefined) dbUpdates.category_label = updates.categoryLabel;
        if (updates.imageUrl !== undefined) dbUpdates.cover_image = updates.imageUrl;
        if (updates.beforeImageUrl !== undefined) dbUpdates.before_image_url = updates.beforeImageUrl;
        if (updates.client !== undefined) dbUpdates.client = updates.client;
        if (updates.year !== undefined) dbUpdates.year = updates.year;
        if (updates.prompt !== undefined) dbUpdates.prompt = updates.prompt;
        if (updates.workflow !== undefined) dbUpdates.workflow = updates.workflow;
        if (updates.behanceUrl !== undefined) dbUpdates.behance_link = updates.behanceUrl;
        if (updates.dribbbleUrl !== undefined) dbUpdates.dribbble_link = updates.dribbbleUrl;
        if (updates.images !== undefined) dbUpdates.images = updates.images;
        if (updates.aiTools !== undefined) dbUpdates.ai_tools = updates.aiTools;
        if (updates.colors !== undefined) dbUpdates.colors = updates.colors;
        if (updates.typography !== undefined) dbUpdates.typography = updates.typography;
        if (updates.published !== undefined) dbUpdates.published = updates.published;
        if (updates.tools !== undefined) dbUpdates.tools = updates.tools;

        const { data, error } = await supabase
          .from('projects')
          .update(dbUpdates)
          .eq('id', id)
          .select()
          .single();
          
        if (error) throw error;
        return this.mapDbProjectToInterface(data);
      } catch (err) {
        console.error('Supabase updateProject error, falling back to local storage:', err);
      }
    }

    // Local Storage / IndexedDB Mock
    const projects = await getLocalProjects();
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Project not found');
    
    const updatedProject = {
      ...projects[index],
      ...updates,
    };
    
    projects[index] = updatedProject;
    await saveLocalProjects(projects);
    return updatedProject;
  },

  // Delete a project
  async deleteProject(id: string): Promise<boolean> {
    if (supabase) {
      try {
        const { error } = await supabase.from('projects').delete().eq('id', id);
        if (error) throw error;
        return true;
      } catch (err) {
        console.error('Supabase deleteProject error, falling back to local storage:', err);
      }
    }

    // Local Storage / IndexedDB Mock
    const projects = await getLocalProjects();
    const filtered = projects.filter(p => p.id !== id);
    if (filtered.length === projects.length) return false;
    await saveLocalProjects(filtered);
    return true;
  },

  // Helper to upload project files (cover, previews, videos)
  async uploadFile(file: File, progressCallback?: (progress: number) => void): Promise<string> {
    if (supabase) {
      try {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
        const filePath = `project-media/${fileName}`;

        // Monitor progress by chunking, or just basic simulated progress before return
        if (progressCallback) {
          progressCallback(30);
        }

        const { error } = await supabase.storage
          .from('portfolio')
          .upload(filePath, file, {
            cacheControl: '3600',
            upsert: false
          });

        if (error) throw error;
        if (progressCallback) progressCallback(100);

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
          .from('portfolio')
          .getPublicUrl(filePath);

        return publicUrl;
      } catch (err) {
        console.error('Supabase storage upload error, falling back to Base64:', err);
      }
    }

    // Local Storage / Offline Mock File Upload
    // We convert the file to base64 so they can preview it locally!
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      // Simulate upload progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += 20;
        if (progressCallback) progressCallback(Math.min(progress, 95));
        if (progress >= 100) {
          clearInterval(interval);
        }
      }, 100);

      reader.onloadend = () => {
        clearInterval(interval);
        if (progressCallback) progressCallback(100);
        resolve(reader.result as string);
      };
      
      reader.onerror = () => {
        clearInterval(interval);
        reject(new Error('File reading failed'));
      };
      
      reader.readAsDataURL(file);
    });
  },

  // Generate URL slug from title
  generateSlug(title: string): string {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  },

  // Map DB structure to internal Project interface
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  mapDbProjectToInterface(dbProj: any): Project {
    return {
      id: dbProj.id,
      title: dbProj.title,
      category: dbProj.category,
      categoryLabel: dbProj.category_label || this.getCategoryLabel(dbProj.category),
      description: dbProj.description || '',
      longDescription: dbProj.long_description,
      tools: dbProj.tools || [],
      imageUrl: dbProj.cover_image || dbProj.image_url || '',
      beforeImageUrl: dbProj.before_image_url,
      client: dbProj.client || '',
      year: String(dbProj.year || new Date().getFullYear()),
      prompt: dbProj.prompt,
      workflow: dbProj.workflow || [],
      behanceUrl: dbProj.behance_link,
      dribbbleUrl: dbProj.dribbble_link,
      images: dbProj.images || [],
      aiTools: dbProj.ai_tools || [],
      colors: dbProj.colors || [],
      typography: dbProj.typography || [],
      published: dbProj.published ?? true
    };
  },

  // Map Project interface to database schema structure
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  mapInterfaceProjectToDb(proj: Project, slug: string): any {
    return {
      id: proj.id,
      title: proj.title,
      slug: slug,
      description: proj.description,
      long_description: proj.longDescription,
      category: proj.category,
      category_label: proj.categoryLabel || this.getCategoryLabel(proj.category),
      cover_image: proj.imageUrl,
      before_image_url: proj.beforeImageUrl,
      client: proj.client,
      year: parseInt(proj.year) || new Date().getFullYear(),
      prompt: proj.prompt,
      workflow: proj.workflow || [],
      behance_link: proj.behanceUrl,
      dribbble_link: proj.dribbbleUrl,
      images: proj.images || [],
      ai_tools: proj.aiTools || [],
      colors: proj.colors || [],
      typography: proj.typography || [],
      published: proj.published ?? true,
      tools: proj.tools || []
    };
  },

  getCategoryLabel(cat: string): string {
    const labels: Record<string, string> = {
      'ai-art': 'AI Art & Concept',
      'branding': 'Branding & Identity',
      'posters': 'Poster Design',
      'social': 'Social Media Design',
      'thumbnails': 'Thumbnail Design',
      'mockups': 'Mockup & Visuals'
    };
    return labels[cat] || cat;
  }
};
