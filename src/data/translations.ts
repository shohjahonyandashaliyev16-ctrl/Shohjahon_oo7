export interface TranslationDictionary {
  preloader: {
    init: string;
    subtitle: string;
    ready: string;
  };
  nav: {
    home: string;
    about: string;
    showcase: string;
    ai_projects: string;
    services: string;
    contact: string;
    hire_us: string;
    start_project: string;
  };
  hero: {
    availability: string;
    subtitle: string;
    title_agency: string;
    tagline: string;
    explore_work: string;
    collaborate: string;
    scroll: string;
  };
  about: {
    heading_pre: string;
    heading: string;
    bio_p1: string;
    bio_p2: string;
    perspective_title: string;
    perspective_text: string;
    matrix_title: string;
    matrix_tabs: {
      design: string;
      ai: string;
      motion: string;
    };
    chronicles_title: string;
    timeline: {
      role1: string;
      desc1: string;
      role2: string;
      desc2: string;
      role3: string;
      desc3: string;
    };
    stack_title: string;
  };
  services: {
    heading_pre: string;
    heading: string;
    s1_title: string;
    s1_desc: string;
    s1_feat: string[];
    s2_title: string;
    s2_desc: string;
    s2_feat: string[];
    s3_title: string;
    s3_desc: string;
    s3_feat: string[];
    s4_title: string;
    s4_desc: string;
    s4_feat: string[];
    s5_title: string;
    s5_desc: string;
    s5_feat: string[];
  };
  portfolio: {
    heading_pre: string;
    heading: string;
    filter_all: string;
    filter_ai: string;
    filter_branding: string;
    filter_posters: string;
    filter_mockups: string;
    filter_social: string;
    filter_thumbnails: string;
    view_project: string;
    compare_note: string;
    client: string;
    year: string;
    tools: string;
    blueprint: string;
    pipeline: string;
    case_study: string;
    upload_btn: string;
    upload_success: string;
    upload_error: string;
    uploading: string;
    add_new_poster: string;
    click_to_upload: string;
  };
  ai_art: {
    heading_pre: string;
    heading: string;
    desc: string;
    prompt_blueprint: string;
    click_copy: string;
    copied: string;
    view_details: string;
  };
  testimonials: {
    heading_pre: string;
    heading: string;
    t1_text: string;
    t2_text: string;
    t3_text: string;
  };
  contact: {
    heading_pre: string;
    heading: string;
    subtitle: string;
    field_name: string;
    field_email: string;
    field_project: string;
    field_message: string;
    select_branding: string;
    select_ai: string;
    select_web: string;
    select_other: string;
    btn_submit: string;
    btn_sending: string;
    msg_success: string;
    msg_error: string;
    touch_title: string;
    touch_desc: string;
    socials_title: string;
  };
  footer: {
    copyright: string;
    rights: string;
    branding: string;
  };
  project_details: {
    not_found: string;
    not_found_desc: string;
    back_home: string;
    loading: string;
    go_back: string;
    client: string;
    year: string;
    about: string;
    workflow: string;
    step: string;
    tools_used: string;
    ai_tech: string;
    design_colors: string;
    typography: string;
    copy_prompt: string;
    copied: string;
    slider_title: string;
    slider_desc: string;
    gallery_title: string;
    before_label: string;
    after_label: string;
  };
}

export const translations: Record<'uz' | 'en' | 'ru', TranslationDictionary> = {
  uz: {
    preloader: {
      init: "TIZIM",
      subtitle: "Kreativ Portfolio",
      ready: "TIZIM TAYYOR... "
    },
    nav: {
      home: "Bosh sahifa",
      about: "Biz haqimizda",
      showcase: "Portfolio",
      ai_projects: "Kreativ AI",
      services: "Xizmatlar",
      contact: "Aloqa",
      hire_us: "Bizni yollang",
      start_project: "Loyihani boshlash"
    },
    hero: {
      availability: "Frilans va loyihalar uchun ochiq",
      subtitle: "Grafik dizayner va AI kreativ rassomi",
      title_agency: "Agentlik Vaybi",
      tagline: "Mukofotlarga loyiq vizual tajribalarni yaratish uchun an'anaviy grafik muhandislik, puxta brend tuzilmalari va eng so'nggi generativ sun'iy intellektni birlashtiramiz.",
      explore_work: "Ishlarni ko'rish",
      collaborate: "Hamkorlik qilamiz",
      scroll: "Pastga tushish"
    },
    about: {
      heading_pre: "Kreativ Dvigatel",
      heading: "BIOGRAFIYA VA FALSAFA",
      bio_p1: "Salom, biz Chust.uz. Biz geometrik brend maketi, yuqori darajadagi veb-muhandislik va algoritmik sun'iy intellekt chorrahasida ishlaymiz. An'anaviy grafik dizaynni ilg'or generativ AI bilan bog'laydigan ijodiy dizayn laboratoriyasi sifatida faoliyat yuritamiz.",
      bio_p2: "Biz ishonamizki, AI inson ijodkorligining o'rnini bosuvchi emas, balki yuqori aniqlikdagi kuchaytirgichdir. Prompt arxitekturasi, maxsus modellar (ControlNet, LoRAs) va qo'lda raqamli kompozitsiyani o'zlashtirish orqali biz murakkab brend g'oyalarini kino darajasidagi vizual reallikka aylantiramiz.",
      perspective_title: "IJODIY QARASH",
      perspective_text: "\"Mukammal maketlar tasavvurni asoslaydi; generativ tartibsizlik sehrni tug'diradi. Buyuk dizayner har ikkalasi birlashishi uchun mukammal muhit yaratadi.\"",
      matrix_title: "Imkoniyatlar matritsasi",
      matrix_tabs: {
        design: "Vizual dizayn",
        ai: "AI tizimlari",
        motion: "Motion va 3D"
      },
      chronicles_title: "Kasbiy Solnomalar",
      timeline: {
        role1: "Yetakchi kreativ AI direktori va brend dizayneri",
        desc1: "Fortune 500 mijozlari uchun maxsus AI yaratish quvurlarini boshqardi. Vizual dizayn sprintlarini boshqardi, brend identifikatsiyasi tizimlarini loyihalashtirdi va ilg'or AI metodologiyalaridan foydalangan holda vizual ishlab chiqarish vaqtini 40% ga qisqartirdi.",
        role2: "Katta grafik dizayner va brend mutaxassisi",
        desc2: "Qadoqlash dizayni, logotip ishlab chiqish va ijtimoiy media kampaniyalari uchun vizual ijroni o'z zimmasiga oldi. 3 ta kichik dizaynerlar guruhini boshqardi va premium FMCG brendlari uchun agentlik taqdimotlarini o'tkazdi.",
        role3: "Grafik dizayner va frilanser",
        desc3: "Raqamli ijodkorlar va chakana savdo kompaniyalari uchun posterlar, YouTube brendingi va maxsus maketlarni yaratdi. Mustaqil mijozlar portfelini global miqyosda kengaytirdi."
      },
      stack_title: "GENERATIV TIZIM STACKI"
    },
    services: {
      heading_pre: "Xizmatlar portfeli",
      heading: "KASBIY XIZMATLAR",
      s1_title: "AI vizual yaratish",
      s1_desc: "Prompt muhandisligi va professional retush orqali yaratilgan yuqori darajadagi generativ vizual aktivlar, konseptual san'at va yuqori aniqlikdagi reklama grafiklari.",
      s1_feat: ["Midjourney va SD generatsiyasi", "Photoshop generativ kompozitsiyasi", "Prompt loyihalash va o'qitish", "8k ruxsatgacha kattalashtirish"],
      s2_title: "Logotip va brending",
      s2_desc: "Brendning to'liq vizual identifikatsiya arxitekturasi, jumladan maxsus logotip dizayni, keng qamrovli brend yo'riqnomalari, korporativ tipografiya va ranglar tizimi.",
      s2_feat: ["Maxsus logotip belgilari", "To'liq korporativ qo'llanmalar", "Ish yuritish asboblari va qadoqlash dizayni", "Dizayn aktivlari to'plamlari"],
      s3_title: "UI dizayni va maketlar",
      s3_desc: "Zamonaviy qorong'u rejim estetikasi, glassmorfizm elementlari va yuqori darajadagi dizayn shablonlariga yo'naltirilgan veb va mobil interfeyslar.",
      s3_feat: ["Yuqori aniqlikdagi Figma simli karkaslari", "Interaktiv UI maketlari", "Dizayn tizimini sozlash", "Mikro-aloqa qo'llanmalari"],
      s4_title: "Thumbnail va ijtimoiy dizayn",
      s4_desc: "Ijtimoiy tarmoqlar e'tiborini jalb qilish va CTRni maksimal darajada oshirish uchun mo'ljallangan YouTube thumbnailari, Instagram sahifalari va raqamli reklamalar.",
      s4_feat: ["Neon chiroqli thumbnaillar", "Modulli Instagram panjaralari", "Ijtimoiy tarmoq to'plamlari", "Reklama bannerlari dizayni"],
      s5_title: "Poster va key-art dizayni",
      s5_desc: "Vintage yarim tonli teksturalarni silliq neon yoritish bilan birlashtirgan Shveytsariya uslubidagi qat'iy panjaralar, tadbirlar posterlari va albom muqovalari.",
      s5_feat: ["Konsert va tadbirlar posterlari", "Raqamli albom muqovalari", "Taktil tekstura qoplamasi", "Geometrik Shveytsariya panjaralari"]
    },
    portfolio: {
      heading_pre: "Ijodiy arxivlar",
      heading: "PORTFOLIO SHOWCASE",
      filter_all: "Barcha ishlar",
      filter_ai: "AI san'ati",
      filter_branding: "Brending",
      filter_posters: "Posterlar",
      filter_mockups: "Maketlar",
      filter_social: "Ijtimoiy tarmoq",
      filter_thumbnails: "Thumbnaillar",
      view_project: "Loyihani ko'rish",
      compare_note: "Rasm va retushni solishtirish uchun tutqichni torting",
      client: "Mijoz:",
      year: "Yil:",
      tools: "Ishlatilgan asboblar:",
      blueprint: "Prompt chizmasi",
      pipeline: "IJODIY QUVUR ISH JARAYONI",
      case_study: "To'liq keys-stadi",
      upload_btn: "Rasm/Video yuklash",
      upload_success: "Media muvaffaqiyatli yuklandi!",
      upload_error: "Yuklashda xatolik yuz berdi",
      uploading: "Yuklanmoqda...",
      add_new_poster: "Yangi poster qo'shish",
      click_to_upload: "Rasm yoki video yuklash uchun bosing"
    },
    ai_art: {
      heading_pre: "Generativ Prompt Laboratoriyasi",
      heading: "KREATIV AI SAN'ATI",
      desc: "Midjourney, Stable Diffusion va ilg'or neyron filtrlar yordamida yaratilgan konseptual AI ishlarining to'plami.",
      prompt_blueprint: "Prompt Blueprint",
      click_copy: "Nusxalash uchun bosing",
      copied: "Nusxalandi!",
      view_details: "Batafsil ko'rish"
    },
    testimonials: {
      heading_pre: "Yaxshi so'zlar",
      heading: "MIJOZLAR FIKRLARI",
      t1_text: "Chust.uz bizning brendimizni butunlay o'zgartirdi. Aether Cosmetics qadoqlari juda ajoyib va kelajakona tuyuladi. Ularning sun'iy intellektga asoslangan konseptual ish jarayoni g'oyalarni yashin tezligida sinab ko'rish imkonini berdi. Shunchaki ajoyib!",
      t2_text: "Biz albom muqovalarini tayyorlash uchun Chust.uz bilan ishladik. Yakuniy ishlar fantastik kino afishalariga o'xshaydi. Ularning tipografiya, vizual uslublar va Midjourney bilan ishlash qobiliyati tahsinga loyiq.",
      t3_text: "Chust.uz bizning YouTube kanalimiz uchun dizayn bo'yicha maslahatlar berib keladi. Ularning neon chiroqli va yuqori kontrastli thumbnail sxemasini joriy qilganimizdan so'ng, CTRimiz uch hafta ichida 18% ga oshdi. Yuqori darajadagi professionallar."
    },
    contact: {
      heading_pre: "Aloqada bo'ling",
      heading: "HAMKORLIK QILAMIZ",
      subtitle: "G'oyalaringizni yuqori aniqlikdagi reallikka aylantirishga tayyormisiz? Bizga yozing va keling, birgalikda ajoyib narsalarni yarataylik.",
      field_name: "Ismingiz",
      field_email: "Elektron pochta manzilingiz",
      field_project: "Loyiha turi",
      field_message: "Loyiha tafsilotlari",
      select_branding: "Brending va logotip",
      select_ai: "AI vizual yaratish",
      select_web: "Veb / UI dizayni",
      select_other: "Boshqa dizayn loyihasi",
      btn_submit: "Xabarni yuborish",
      btn_sending: "Yuborilmoqda...",
      msg_success: "Xabar muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz.",
      msg_error: "Xabarni yuborishda xatolik yuz berdi. Iltimos, qaytadan urunib ko'ring.",
      touch_title: "Aloqa ma'lumotlari",
      touch_desc: "Biz bilan bevosita bog'laning yoki ijtimoiy tarmoqlarimiz orqali kuzatib boring.",
      socials_title: "Bizni kuzating"
    },
    footer: {
      copyright: "Barcha huquqlar himoyalangan.",
      rights: "Chust.uz tomonidan sevgi bilan yaratilgan.",
      branding: "Creative Vibe Agency"
    },
    project_details: {
      not_found: "Loyiha topilmadi",
      not_found_desc: "Siz so'ragan loyiha mavjud emas yoki o'chirib tashlangan.",
      back_home: "Bosh sahifaga qaytish",
      loading: "Tizim yuklanmoqda...",
      go_back: "Orqaga qaytish",
      client: "Mijoz",
      year: "Yil",
      about: "Loyiha Haqida",
      workflow: "Ish Bosqichlari (Workflow)",
      step: "Qadam",
      tools_used: "Ishlatilgan Vositalar",
      ai_tech: "AI Texnologiyalar",
      design_colors: "Dizayn Ranglari",
      typography: "Tipografiya / Shriftlar",
      copy_prompt: "Promptni nusxalash",
      copied: "Nusxalandi!",
      slider_title: "Retush jarayoni taqqoslagichi",
      slider_desc: "Midjourney xom rendersidan yakuniy Photoshop ishlov berishgacha bo'lgan jarayon",
      gallery_title: "Loyiha Galereyasi",
      before_label: "Original AI Render",
      after_label: "Photoshop Masterpiece"
    }
  },
  en: {
    preloader: {
      init: "INIT",
      subtitle: "Creative Portfolio",
      ready: "SYSTEM READY... "
    },
    nav: {
      home: "Home",
      about: "About",
      showcase: "Showcase",
      ai_projects: "Creative AI",
      services: "Services",
      contact: "Contact",
      hire_us: "Hire Us",
      start_project: "Start Project"
    },
    hero: {
      availability: "Available for Freelance & Projects",
      subtitle: "Graphic Designer & AI Creative Artist",
      title_agency: "Agency Vibe",
      tagline: "Fusing traditional graphic engineering, meticulous brand structures, and cutting-edge generative AI to craft award-winning visual experiences.",
      explore_work: "Explore Work",
      collaborate: "Let's Collaborate",
      scroll: "Scroll Down"
    },
    about: {
      heading_pre: "The Creative Engine",
      heading: "BIOGRAPHY & PHILOSOPHY",
      bio_p1: "Hello, we are Chust.uz. We operate at the intersection of geometric brand layout, premium web engineering, and algorithmic artificial intelligence. We work as a creative design lab, bridging traditional graphic design with advanced generative AI.",
      bio_p2: "We believe that AI isn't a replacement for human creativity; it's a high-fidelity amplifier. By mastering prompt architecture, custom models (ControlNet, LoRAs), and manual digital compositing, we translate complex brand concepts into cinematic visual realities.",
      perspective_title: "CREATIVE PERSPECTIVE",
      perspective_text: "\"Perfect layouts ground the vision; generative chaos births the magic. A great designer constructs the container for both to merge seamlessly.\"",
      matrix_title: "Capabilities Matrix",
      matrix_tabs: {
        design: "Visual Design",
        ai: "AI Systems",
        motion: "Motion & 3D"
      },
      chronicles_title: "Professional Chronicles",
      timeline: {
        role1: "Lead Creative AI Director & Brand Designer",
        desc1: "Pioneered custom AI generation pipelines for Fortune 500 clients. Directed visual design sprints, designed brand identity systems, and reduced visual production timelines by 40% using advanced AI methodologies.",
        role2: "Senior Graphic Designer & Brand Specialist",
        desc2: "Owned visual execution for packaging design, logo development, and social media campaigns. Managed a team of 3 junior designers and led agency presentations for premium FMCG brands.",
        role3: "Graphic Designer & Freelancer",
        desc3: "Designed key art posters, YouTube branding, and custom mockups for digital creators and retail companies. Grew independent client portfolio globally."
      },
      stack_title: "GENERATIVE SYSTEM STACK"
    },
    services: {
      heading_pre: "Services Portfolio",
      heading: "PROFESSIONAL SERVICES",
      s1_title: "AI Visual Creation",
      s1_desc: "High-end generative visual assets, concept art, and high-fidelity promotional graphics crafted via prompt engineering and expert retouching.",
      s1_feat: ["Midjourney & SD generation", "Photoshop generative composite", "Prompt design & training", "Upscaling to 8k resolution"],
      s2_title: "Logo & Branding",
      s2_desc: "End-to-end visual identity architectures including bespoke logo design, comprehensive brand guidelines, corporate typography, and color systems.",
      s2_feat: ["Custom logo marks", "Full corporate guidelines", "Stationery & packaging design", "Design asset kits"],
      s3_title: "UI Design & Mockups",
      s3_desc: "Stunning Web and Mobile interfaces engineered with a focus on modern dark mode aesthetic, glassmorphism elements, and premium design patterns.",
      s3_feat: ["High-fidelity Figma wireframes", "Interactive UI mockups", "Design system setup", "Micro-interaction guides"],
      s4_title: "Thumbnail & Social Design",
      s4_desc: "High-conversion YouTube thumbnails, Instagram layouts, and digital ads designed to maximize CTR and capture social media attention.",
      s4_feat: ["Thumbnails with neon lighting", "Modular Instagram grids", "Social media kits", "Ad banner design"],
      s5_title: "Poster & Key Art Design",
      s5_desc: "Bold Swiss-style grids, event posters, and digital album covers blending vintage halftone textures with sleek neon lighting.",
      s5_feat: ["Gig & event posters", "Digital album covers", "Tactile texture overlay", "Geometric Swiss grids"]
    },
    portfolio: {
      heading_pre: "Creative Archives",
      heading: "PORTFOLIO SHOWCASE",
      filter_all: "All Works",
      filter_ai: "AI Art",
      filter_branding: "Branding",
      filter_posters: "Posters",
      filter_mockups: "Mockups",
      filter_social: "Social Media",
      filter_thumbnails: "Thumbnails",
      view_project: "View Project",
      compare_note: "Drag the handle to compare raw output vs final retouched design",
      client: "Client:",
      year: "Year:",
      tools: "Tools Engaged:",
      blueprint: "Prompt Blueprint",
      pipeline: "CREATIVE PIPELINE WORKFLOW",
      case_study: "Full Case Study",
      upload_btn: "Upload Image/Video",
      upload_success: "Media uploaded successfully!",
      upload_error: "Error uploading media",
      uploading: "Uploading...",
      add_new_poster: "Add New Poster",
      click_to_upload: "Click to upload image or video"
    },
    ai_art: {
      heading_pre: "Generative Prompt Lab",
      heading: "CREATIVE AI ARTWORKS",
      desc: "A compilation of conceptual AI works generated using Midjourney, Stable Diffusion, and advanced neural filters.",
      prompt_blueprint: "Prompt Blueprint",
      click_copy: "Click to copy prompt",
      copied: "Copied!",
      view_details: "View Details"
    },
    testimonials: {
      heading_pre: "Kind Words",
      heading: "CLIENT TESTIMONIALS",
      t1_text: "Chust.uz completely transformed our brand identity. The Aether Cosmetics line packaging feels premium, premium, and futuristic. Their unique AI-assisted conceptual workflow allowed us to iterate ideas at lightning speed. Simply the best!",
      t2_text: "We hired Chust.uz to create a series of album cover visualizers. The final artworks look like high-end sci-fi cinema posters. Their understanding of typography, custom styling, and Midjourney seeds is incredible.",
      t3_text: "Chust.uz has been design-consulting for our YouTube channel. Our CTR (Click-Through Rate) went up by 18% in three weeks after implementing their neon-light, high-contrast thumbnail layout grid. Highly professional and responsive."
    },
    contact: {
      heading_pre: "Get In Touch",
      heading: "LET'S COLLABORATE",
      subtitle: "Ready to turn your concepts into high-fidelity visual realities? Write to us and let's craft something premium together.",
      field_name: "Your Name",
      field_email: "Your Email Address",
      field_project: "Project Category",
      field_message: "Project Description",
      select_branding: "Branding & Identity",
      select_ai: "AI Visual Creation",
      select_web: "Web / UI Design",
      select_other: "Other Design Work",
      btn_submit: "Send Message",
      btn_sending: "Sending...",
      msg_success: "Message sent successfully! We will get back to you shortly.",
      msg_error: "An error occurred while sending your message. Please try again.",
      touch_title: "Contact Info",
      touch_desc: "Feel free to reach out to us directly or follow us on our social platforms.",
      socials_title: "Follow Us"
    },
    footer: {
      copyright: "All rights reserved.",
      rights: "Made with passion by Chust.uz.",
      branding: "Creative Vibe Agency"
    },
    project_details: {
      not_found: "Project Not Found",
      not_found_desc: "The project you requested does not exist or has been deleted.",
      back_home: "Return to Home",
      loading: "Loading system...",
      go_back: "Go Back",
      client: "Client",
      year: "Year",
      about: "About Project",
      workflow: "Workflow Steps",
      step: "Step",
      tools_used: "Tools Engaged",
      ai_tech: "AI Technologies",
      design_colors: "Design Colors",
      typography: "Typography / Fonts",
      copy_prompt: "Copy Prompt",
      copied: "Copied!",
      slider_title: "Retouch Comparison Slider",
      slider_desc: "The process from raw Midjourney render to final Photoshop editing",
      gallery_title: "Project Gallery",
      before_label: "Original AI Render",
      after_label: "Photoshop Masterpiece"
    }
  },
  ru: {
    preloader: {
      init: "ИНИТ",
      subtitle: "Креативное Портфолио",
      ready: "СИСТЕМА ГОТОВА... "
    },
    nav: {
      home: "Главная",
      about: "О нас",
      showcase: "Портфолио",
      ai_projects: "Креативный ИИ",
      services: "Услуги",
      contact: "Контакты",
      hire_us: "Нанять нас",
      start_project: "Начать проект"
    },
    hero: {
      availability: "Доступен для фриланса и проектов",
      subtitle: "Графический дизайнер и ИИ-художник",
      title_agency: "Атмосфера агентства",
      tagline: "Объединение традиционного графического инжиниринга, тщательных структур бренда и передового генеративного ИИ для создания отмеченных наградами визуальных эффектов.",
      explore_work: "Смотреть работы",
      collaborate: "Давайте сотрудничать",
      scroll: "Прокрутите вниз"
    },
    about: {
      heading_pre: "Креативный Двигатель",
      heading: "БИОГРАФИЯ И ФИЛОСОФИЯ",
      bio_p1: "Привет, мы Chust.uz. Мы работаем на стыке геометрической верстки брендов, премиального веб-инжиниринга и алгоритмического искусственного интеллекта. Мы функционируем как креативная лаборатория дизайна, соединяя традиционный графический дизайн с передовым генеративным ИИ.",
      bio_p2: "Мы верим, что ИИ не заменяет человеческое творчество, а является высокоточным усилителем. Освоив архитектуру промптов, кастомные модели (ControlNet, LoRAs) и ручное цифровое комбинирование, мы переводим сложные концепции брендов в кинематографические визуальные реальности.",
      perspective_title: "ТВОРЧЕСКИЙ ВЗГЛЯД",
      perspective_text: "\"Идеальная верстка заземляет видение; генеративный хаос рождает магию. Отличный дизайнер создает пространство, где оба элемента сливаются воедино.\"",
      matrix_title: "Матрица компетенций",
      matrix_tabs: {
        design: "Визуальный дизайн",
        ai: "Системы ИИ",
        motion: "Анимация и 3D"
      },
      chronicles_title: "Профессиональные Хроники",
      timeline: {
        role1: "Ведущий директор по креативному ИИ и брендингу",
        desc1: "Внедрил индивидуальные конвейеры генерации ИИ для клиентов из списка Fortune 500. Руководил спринтами визуального дизайна, создавал системы айдентики брендов и сократил сроки визуального производства на 40% с использованием передовых методологий ИИ.",
        role2: "Старший графический дизайнер и специалист по бренду",
        desc2: "Отвечал за визуальное воплощение дизайна упаковки, разработку логотипов и кампании в социальных сетях. Руководил командой из 3 младших дизайнеров и проводил презентации агентства для премиальных брендов FMCG.",
        role3: "Графический дизайнер и фрилансер",
        desc3: "Разрабатывал постеры, брендинг каналов YouTube и индивидуальные макеты для создателей цифрового контента и розничных компаний. Расширил портфель независимых клиентов по всему миру."
      },
      stack_title: "СТЕК ГЕНЕРАТИВНЫХ СИСТЕМ"
    },
    services: {
      heading_pre: "Портфолио услуг",
      heading: "ПРОФЕССИОНАЛЬНЫЕ УСЛУГИ",
      s1_title: "Визуальное творчество ИИ",
      s1_desc: "Генеративные визуальные ресурсы премиум-класса, концепт-арт и высококачественная рекламная графика, созданные с помощью промпт-инжиниринга и экспертной ретуши.",
      s1_feat: ["Генерация Midjourney и SD", "Генеративный коллаж в Photoshop", "Разработка и обучение промптам", "Увеличение разрешения до 8k"],
      s2_title: "Логотипы и брендинг",
      s2_desc: "Комплексная архитектура визуальной идентичности, включая разработку логотипов, подробные руководства по стилю, корпоративную типографику и цветовые схемы.",
      s2_feat: ["Уникальные логотипы", "Корпоративные брендбуки", "Дизайн канцелярии и упаковки", "Комплекты визуальных материалов"],
      s3_title: "Дизайн интерфейсов и макеты",
      s3_desc: "Эффектные веб- и мобильные интерфейсы, созданные с акцентом на современную эстетику темного режима, элементы стеклянного морфизма и премиальные паттерны.",
      s3_feat: ["Высокоточные прототипы в Figma", "Интерактивные макеты интерфейсов", "Настройка дизайн-систем", "Руководства по микро-взаимодействиям"],
      s4_title: "Превью и дизайн для соцсетей",
      s4_desc: "Высококонверсионные превью для YouTube (значки), оформление аккаунтов Instagram и цифровая реклама для максимизации CTR и привлечения внимания.",
      s4_feat: ["Значки с неоновой подсветкой", "Модульные сетки Instagram", "Комплекты для соцсетей", "Дизайн рекламных баннеров"],
      s5_title: "Постеры и ключевой арт-дизайн",
      s5_desc: "Строгие сетки в швейцарском стиле, постеры для мероприятий и цифровые обложки альбомов, сочетающие винтажные полутоновые текстуры с неоновым свечением.",
      s5_feat: ["Постеры концертов и событий", "Цифровые обложки альбомов", "Наложение тактильных текстур", "Геометрические швейцарские сетки"]
    },
    portfolio: {
      heading_pre: "Творческие архивы",
      heading: "ПОРТФОЛИО РАБОТ",
      filter_all: "Все работы",
      filter_ai: "ИИ-арт",
      filter_branding: "Брендинг",
      filter_posters: "Постеры",
      filter_mockups: "Макеты",
      filter_social: "Соцсети",
      filter_thumbnails: "Превью",
      view_project: "Посмотреть проект",
      compare_note: "Перетаскивайте ползунок для сравнения исходного рендера и ретуши",
      client: "Клиент:",
      year: "Год:",
      tools: "Инструменты:",
      blueprint: "Схема промпта",
      pipeline: "ЭТАПЫ КРЕАТИВНОГО ПРОЦЕССА",
      case_study: "Подробный кейс",
      upload_btn: "Загрузить фото/видео",
      upload_success: "Медиа успешно загружено!",
      upload_error: "Ошибка при загрузке медиа",
      uploading: "Загрузка...",
      add_new_poster: "Добавить новый постер",
      click_to_upload: "Нажмите, чтобы загрузить фото или видео"
    },
    ai_art: {
      heading_pre: "Лаборатория Генеративных Промптов",
      heading: "КРЕАТИВНЫЙ ИИ-АРТ",
      desc: "Коллекция концептуальных работ ИИ, созданных с использованием Midjourney, Stable Diffusion и продвинутых нейрофильтров.",
      prompt_blueprint: "Схема промпта",
      click_copy: "Нажмите для копирования промпта",
      copied: "Скопировано!",
      view_details: "Подробнее"
    },
    testimonials: {
      heading_pre: "Добрые слова",
      heading: "ОТЗЫВЫ КЛИЕНТОВ",
      t1_text: "Chust.uz полностью изменил идентичность нашего бренда. Дизайн упаковки Aether Cosmetics выглядит невероятно стильно и футуристично. Их уникальный процесс разработки на базе ИИ позволил нам тестировать идеи со скоростью света. Просто лучшие!",
      t2_text: "Мы наняли Chust.uz для создания обложек альбомов. Итоговые работы выглядят как кинопостеры к высокобюджетным фильмам. Их понимание типографики, уникального визуального стиля и работы с Midjourney потрясает.",
      t3_text: "Chust.uz консультирует наш YouTube-канал по вопросам дизайна. Наш CTR (показатель кликабельности) вырос на 18% за три недели после перехода на их сетку превью с неоновой подсветкой и высоким контрастом. Высокие профессионалы."
    },
    contact: {
      heading_pre: "Связаться с нами",
      heading: "ДАВАЙТЕ СОТРУДНИЧАТЬ",
      subtitle: "Готовы превратить ваши идеи в высококачественную визуальную реальность? Напишите нам, и давайте создадим что-то выдающееся вместе.",
      field_name: "Ваше имя",
      field_email: "Ваш адрес эл. почты",
      field_project: "Категория проекта",
      field_message: "Описание проекта",
      select_branding: "Брендинг и айдентика",
      select_ai: "Создание графики с ИИ",
      select_web: "Веб-дизайн / UI",
      select_other: "Другой дизайн-проект",
      btn_submit: "Отправить сообщение",
      btn_sending: "Отправка...",
      msg_success: "Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.",
      msg_error: "Произошла ошибка при отправке сообщения. Пожалуйста, попробуйте еще раз.",
      touch_title: "Контакты",
      touch_desc: "Вы можете связаться с нами напрямую или следить за нами в социальных сетях.",
      socials_title: "Мы в соцсетях"
    },
    footer: {
      copyright: "Все права защищены.",
      rights: "Сделано с любовью командой Chust.uz.",
      branding: "Creative Vibe Agency"
    },
    project_details: {
      not_found: "Проект не найден",
      not_found_desc: "Запрошенный проект не существует или был удален.",
      back_home: "Вернуться на главную",
      loading: "Загрузка системы...",
      go_back: "Вернуться назад",
      client: "Клиент",
      year: "Год",
      about: "О проекте",
      workflow: "Этапы работы (Workflow)",
      step: "Шаг",
      tools_used: "Использованные инструменты",
      ai_tech: "Технологии ИИ",
      design_colors: "Цвета дизайна",
      typography: "Типографика / Шрифты",
      copy_prompt: "Копировать промпт",
      copied: "Скопировано!",
      slider_title: "Слайдер сравнения ретуши",
      slider_desc: "Процесс от сырого рендера Midjourney до финальной обработки в Photoshop",
      gallery_title: "Галерея проекта",
      before_label: "Исходный рендер ИИ",
      after_label: "Шедевр Photoshop"
    }
  }
};
