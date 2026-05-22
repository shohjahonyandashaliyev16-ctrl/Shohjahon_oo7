import { Project, Skill, TimelineItem, ServiceItem, Testimonial } from '@/types/portfolio';

export const portfolioProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'Neon Pantheon: Mechanical Deities',
    category: 'ai-art',
    categoryLabel: 'AI Art & Concept',
    description: 'A cinematic exploration of cyberpunk mythological figures generated via Midjourney v6 and detailed in Photoshop.',
    longDescription: 'This project explores a futuristic pantheon of synthetic deities. By blending classical Greek sculpture aesthetics with raw industrial cyberpunk elements, the series evokes a sense of sacred technology. Each piece underwent extensive prompt iterations, followed by manual color grading, texture overlaying, and resolution upscaling in Adobe Photoshop.',
    tools: ['Midjourney v6', 'Stable Diffusion', 'Photoshop AI', 'Lightroom'],
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80',
    beforeImageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1000&auto=format&fit=crop&q=80', // raw output comparison
    client: 'Satori Records (Album Art)',
    year: '2026',
    prompt: '/imagine prompt: a colossal marble statue of Zeus integrated with glowing neon fiber-optics and mechanical copper wiring, dark brutalist temple background, cinematic lighting, dramatic shadows, octane render, photorealistic, 8k resolution, raw style --ar 16:9 --v 6.0',
    workflow: [
      'Concept ideation and moodboarding in Figma.',
      'Prompt composition targeting specific lighting, camera lens physics, and artistic styles.',
      'Generating base renders and selecting the best seeds.',
      'Inpainting structural errors (hands, wires) via Stable Diffusion webUI.',
      'Final compositing, detailing, and color grading in Photoshop.'
    ]
  },
  {
    id: 'proj-2',
    title: 'Aether Skincare Branding',
    category: 'branding',
    categoryLabel: 'Branding & Identity',
    description: 'Minimalistic and premium visual identity system for a futuristic, sustainable organic skincare line.',
    longDescription: 'Aether Skincare required a visual language that felt both organic and laboratory-precise. We crafted a custom geometric logotype, selected a muted earth-tone color scheme paired with reflective silver foil accents, and designed the full suite of physical bottle packaging and paper cartons.',
    tools: ['Illustrator', 'Dimension', 'Figma', 'Photoshop'],
    imageUrl: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=1000&auto=format&fit=crop&q=80',
    client: 'Aether Laboratories',
    year: '2025',
    workflow: [
      'Brand positioning research and core values workshop.',
      'Sketching geometric logo variations.',
      'Defining color palette, typography hierarchy (Syne + Inter), and packaging guidelines.',
      '3D modeling bottle mockups in Adobe Dimension.',
      'Designing print-ready vector dielines for production.'
    ]
  },
  {
    id: 'proj-3',
    title: 'Retro-Futurism Event Poster Series',
    category: 'posters',
    categoryLabel: 'Poster Design',
    description: 'A dual-poster set commemorating the Tokyo Synthesizer Expo, using halftone textures and heavy Swiss layout principles.',
    longDescription: 'This series blends Japanese typography, bold grids, and glowing cybernetic vectors. Utilizing high-contrast duotones, gritty noise filters, and bold geometric alignments, the posters represent the raw hardware-based nature of analog synthesizer music.',
    tools: ['Illustrator', 'InDesign', 'Photoshop'],
    imageUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1000&auto=format&fit=crop&q=80',
    client: 'Tokyo Synth Alliance',
    year: '2026',
    workflow: [
      'Sourcing archival photography and vectorizing vintage synth parts.',
      'Developing a custom Japanese glyph set for display headings.',
      'Creating a tight grid system utilizing 8 columns and raw structural borders.',
      'Layering analog paper textures and halftone pattern matrices.'
    ]
  },
  {
    id: 'proj-4',
    title: 'Voltaic Energy Drink Launch Mockup',
    category: 'mockups',
    categoryLabel: 'Mockup & Visuals',
    description: 'High-fidelity 3D aluminum can mockup designs showcasing holographic labeling and droplet rendering.',
    longDescription: 'Voltaic wanted a packaging design that would jump off store shelves. We designed a holographic label that shifts color depending on lighting angles, and modeled the cans with high-definition condensation droplets to emphasize refreshing coldness.',
    tools: ['Cinema 4D', 'Redshift', 'Illustrator', 'Photoshop'],
    imageUrl: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=1000&auto=format&fit=crop&q=80',
    client: 'Voltaic Labs Co.',
    year: '2025',
    workflow: [
      'Modeling standard 330ml aluminum cans with sub-division surfaces.',
      'Writing a custom holographic shader in Redshift Renderer.',
      'Simulating realistic moisture/condensation droplets using Cloner objects.',
      'Overlaying vector brand elements in Photoshop.'
    ]
  },
  {
    id: 'proj-5',
    title: 'Cyber-Samurai Experimental Visuals',
    category: 'ai-art',
    categoryLabel: 'AI Art & Concept',
    description: 'Concept art series blending feudal Japanese armor with carbon-fiber cybernetics and hyper-reflective visors.',
    longDescription: 'This AI-assisted project pushes the boundaries of texture rendering. The focal point of the series was achieving realistic carbon-fiber weaves, polished lacquer surfaces, and atmospheric smoke particles directly in the generation pipeline.',
    tools: ['Midjourney v6', 'Magnific AI', 'Photoshop'],
    imageUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1000&auto=format&fit=crop&q=80',
    beforeImageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1000&auto=format&fit=crop&q=80',
    client: 'Project Ronin (Indie Game)',
    year: '2026',
    prompt: '/imagine prompt: hyper-detailed close up of a modern samurai warrior wearing a glossy black carbon-fiber helmet, neon magenta visor reflecting Tokyo streetlights, volumetric steam, rain droplets, shot on 35mm anamorphic lens, depth of field, photorealistic, Unreal Engine 5 --ar 16:9 --style raw --v 6.0',
    workflow: [
      'Drafting compositional guides with sketches.',
      'Iterative text prompts focusing on texture words (glossy, carbon-fiber, wet).',
      'Detail enhancement and resolution upscaling using Magnific AI.',
      'Color correction and lighting enhancements in Photoshop.'
    ]
  },
  {
    id: 'proj-6',
    title: 'Tech-Nexus Social Campaign',
    category: 'social',
    categoryLabel: 'Social Media Design',
    description: 'High-engagement social media carousel template kit for a developer-focused tech startup.',
    longDescription: 'Tech-Nexus needed an Instagram and LinkedIn campaign strategy that broke through standard flat tech graphics. We designed a modular grid framework containing dark backgrounds, custom neon iconography, code snippets, and glowing glass panes.',
    tools: ['Figma', 'Photoshop', 'Illustrator'],
    imageUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1000&auto=format&fit=crop&q=80',
    client: 'NexusDev Inc.',
    year: '2025',
    workflow: [
      'Creating grid templates matching Instagram 4:5 and carousel metrics.',
      'Styling glassmorphism card templates inside Figma.',
      'Designing isometric custom vector icons.',
      'Establishing clear guidelines for typography hierarchy.'
    ]
  },
  {
    id: 'proj-7',
    title: 'Future of Tech: YouTube Thumbnail',
    category: 'thumbnails',
    categoryLabel: 'Thumbnail Design',
    description: 'Click-optimized thumbnail design for a prominent tech YouTuber, featuring neon highlights and high-contrast text.',
    longDescription: 'Thumbnail design requires instant readability on small screens. We utilized three core principles: a highly emotional human face, high-contrast neon lighting split (cyan and magenta), and short, bold, custom-lettered display text with drop glow.',
    tools: ['Photoshop', 'Lightroom', 'Illustrator'],
    imageUrl: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1000&auto=format&fit=crop&q=80',
    client: 'Marques Tech (YouTube Creator)',
    year: '2026',
    workflow: [
      'Background removal and facial skin retouching.',
      'Painting manual hair lights and neon cyan/purple rim lights.',
      'Designing three-dimensional volumetric text with metallic textures.',
      'Output optimization and color vibrance grading.'
    ]
  },
  {
    id: 'proj-8',
    title: 'Solaris Corporate Stationery Suite',
    category: 'mockups',
    categoryLabel: 'Mockup & Visuals',
    description: 'Minimal premium stationery mockup set illustrating blind debossing, textured paper, and black edge painting.',
    longDescription: 'Solaris is an architectural advisory firm. To reflect their attention to detail, we designed business cards on 600gsm textured cotton paper, folder sets with blind debossed grid patterns, and sleek stationery mockups demonstrating high-end tactile finishes.',
    tools: ['Photoshop', 'Illustrator', 'Figma'],
    imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1000&auto=format&fit=crop&q=80',
    client: 'Solaris Group',
    year: '2025',
    workflow: [
      'Defining absolute mechanical sizing for paper products.',
      'Applying custom tactile shadows and paper grain overlays.',
      'Configuring dual-tone copper hot-stamping smart objects.',
      'Exporting print-ready vector shapes.'
    ]
  }
];

export const skillsData: Skill[] = [
  // Design
  { name: 'Visual Identity & Branding', level: 95, category: 'design' },
  { name: 'Typography & Layout', level: 90, category: 'design' },
  { name: 'Print & Packaging Design', level: 85, category: 'design' },
  { name: 'Marketing & Poster Design', level: 92, category: 'design' },
  
  // AI Tools
  { name: 'Midjourney (Prompt Engineering)', level: 98, category: 'ai-tools' },
  { name: 'Stable Diffusion (Inpaint/ControlNet)', level: 88, category: 'ai-tools' },
  { name: 'Photoshop Generative Fill & Retouching', level: 95, category: 'ai-tools' },
  { name: 'Creative Workflow Automation', level: 80, category: 'ai-tools' },
  
  // Motion & UI
  { name: 'Motion Graphics (After Effects)', level: 82, category: 'motion-ui' },
  { name: 'Figma UI/UX Mockups', level: 90, category: 'motion-ui' },
  { name: 'Cinema 4D & Redshift Render', level: 75, category: 'motion-ui' }
];

export const timelineExperience: TimelineItem[] = [
  {
    year: '2024 - Present',
    role: 'Lead Creative AI Director & Brand Designer',
    company: 'Vektor Agency London',
    description: 'Pioneered custom AI generation pipelines for Fortune 500 clients. Directed visual design sprints, designed brand identity systems, and reduced visual production timelines by 40% using advanced AI methodologies.'
  },
  {
    year: '2022 - 2024',
    role: 'Senior Graphic Designer & Brand Specialist',
    company: 'Nebula Creative Studio',
    description: 'Owned visual execution for packaging design, logo development, and social media campaigns. Managed a team of 3 junior designers and led agency presentations for premium FMCG brands.'
  },
  {
    year: '2020 - 2022',
    role: 'Graphic Designer & Freelancer',
    company: 'Independent Practice / Behance',
    description: 'Designed key art posters, YouTube branding, and custom mockups for digital creators and retail companies. Grew independent client portfolio globally.'
  }
];

export const servicesData: ServiceItem[] = [
  {
    iconName: 'Sparkles',
    title: 'AI Visual Creation',
    description: 'High-end generative visual assets, concept art, and high-fidelity promotional graphics crafted via prompt engineering and expert retouching.',
    features: ['Midjourney & SD generation', 'Photoshop generative composite', 'Prompt design & training', 'Upscaling to 8k resolution']
  },
  {
    iconName: 'Layers',
    title: 'Logo & Branding',
    description: 'End-to-end visual identity architectures including bespoke logo design, comprehensive brand guidelines, corporate typography, and color systems.',
    features: ['Custom logo marks', 'Full corporate guidelines', 'Stationery & packaging design', 'Design asset kits']
  },
  {
    iconName: 'Monitor',
    title: 'UI Design & Mockups',
    description: 'Stunning Web and Mobile interfaces engineered with a focus on modern dark mode aesthetic, glassmorphism elements, and premium design patterns.',
    features: ['High-fidelity Figma wireframes', 'Interactive UI mockups', 'Design system setup', 'Micro-interaction guides']
  },
  {
    iconName: 'Tv',
    title: 'Thumbnail & Social Design',
    description: 'High-conversion YouTube thumbnails, Instagram layouts, and digital ads designed to maximize CTR and capture social media attention.',
    features: ['Thumbnails with neon lighting', 'Modular Instagram grids', 'Social media kits', 'Ad banner design']
  },
  {
    iconName: 'Image',
    title: 'Poster & Key Art Design',
    description: 'Bold Swiss-style grids, event posters, and digital album covers blending vintage halftone textures with sleek neon lighting.',
    features: ['Gig & event posters', 'Digital album covers', 'Tactile texture overlay', 'Geometric Swiss grids']
  }
];

export const clientTestimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Marcus Thorne',
    role: 'Founder & CMO',
    company: 'Aether Cosmetics',
    text: 'Chust.uz completely transformed our brand identity. The Aether Cosmetics line packaging feels premium, premium, and futuristic. Their unique AI-assisted conceptual workflow allowed us to iterate ideas at lightning speed. Simply the best!',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'test-2',
    name: 'Elena Rostova',
    role: 'Creative Producer',
    company: 'Satori Records',
    text: 'We hired Chust.uz to create a series of album cover visualizers. The final artworks look like high-end sci-fi cinema posters. Their understanding of typography, custom styling, and Midjourney seeds is incredible.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'test-3',
    name: 'Devon Lee',
    role: 'Lead Tech Host',
    company: 'Marques Tech Channel',
    text: 'Chust.uz has been design-consulting for our YouTube channel. Our CTR (Click-Through Rate) went up by 18% in three weeks after implementing their neon-light, high-contrast thumbnail layout grid. Highly professional and responsive.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80'
  }
];
