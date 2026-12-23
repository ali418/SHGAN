// Authentic SHGAN bilingual baseline data (derived from Brand Guidelines 2027 & Organizational Profile)
// Used as immediate fallback while the backend API loads or during offline PWA usage.

export const fallbackSiteData = {
  settings: {
    org_name: {
      ar: 'منظمة مجموعة المساعدة الذاتية – شجن',
      en: 'Self Help Group Organization (SHGAN)',
    },
    tagline: {
      ar: 'من البقاء الجماعي إلى القوة الجماعية',
      en: 'From Collective Survival to Collective Power.',
    },
    subtitle: {
      ar: 'نساء ينظّمن من أجل العدالة والكرامة والرعاية والسلام',
      en: 'Women Organizing for Justice, Dignity, Care and Peace.',
    },
    who_we_are: {
      ar: 'شجن منظمة مجتمع مدني نسوية سودانية قاعدية تأسست في ولاية الخرطوم عام 2012 ومسجلة لدى مفوضية العون الإنساني (HAC). تعمل مع النساء والفتيات المهمشات من أجل العدالة الاقتصادية والفاعلية الجماعية والكرامة والحماية والرعاية والقيادة والسلام التحويلي. يقع مقرها التشغيلي الرئيسي في الدمازين بإقليم النيل الأزرق، مع حضور جغرافي في الخرطوم والقضارف والنيل الأزرق.',
      en: 'Self Help Group Organization (SHGAN) is a Sudanese women-led, grassroots feminist civil society organization established in Khartoum State in 2012 and registered with the Humanitarian Aid Commission (HAC). It works alongside marginalized women and girls to advance economic justice, collective agency, dignity, protection, care, leadership and transformative peace. Its principal operational hub is Ed Damazin, Blue Nile Region, with a geographical presence in Khartoum State, Gedaref State and Blue Nile Region.',
    },
    vision: {
      ar: 'سودان عادل وسلمي وكريم، تعيش فيه النساء والفتيات دون عنف أو تمييز، ويتحكمن في حياتهن ومواردهن ويشاركن على قدم المساواة في تشكيل مستقبل مجتمعاتهن.',
      en: 'A just, peaceful and dignified Sudan where women and girls live free from violence and discrimination, exercise control over their lives and resources, and have equal power to shape their communities and futures.',
    },
    mission: {
      ar: 'تعزيز القوة الجماعية والفاعلية والقيادة والصمود لدى النساء والفتيات المهمشات من خلال التنظيم القاعدي والعدالة الاقتصادية النسوية وتطوير التعاونيات ونماذج التمويل البديل والحماية والرعاية الجماعية والعمل الإنساني وبناء السلام.',
      en: 'To strengthen the collective power, agency, leadership and resilience of marginalized women and girls through grassroots organizing, feminist economic justice, cooperative development, alternative funding models, protection, collective care, humanitarian action and peacebuilding.',
    },
    hq_address: {
      ar: 'حي النصر شرق، بالقرب من كبري سنجة، الدمازين، إقليم النيل الأزرق، السودان',
      en: 'Al-Nasr East, near Senga Bridge, Ed Damazin, Blue Nile Region, Sudan',
    },
    contact_email: {
      ar: 'selfhelp.shagn@gmail.com',
      en: 'selfhelp.shagn@gmail.com',
    },
    contact_phones: {
      ar: '+249120598512 | +265766423485 | +249125392400',
      en: '+249120598512 | +265766423485 | +249125392400',
    },
    facebook_url: {
      ar: 'https://facebook.com/profile.php?id=61558757356032',
      en: 'https://facebook.com/profile.php?id=61558757356032',
    },
  },
  mediaByKey: {
    hero_main: {
      slot_key: 'hero_main',
      section: 'hero',
      title_ar: 'صورة الغلاف الرئيسية — ورشة القيادة النسوية',
      title_en: 'Main Hero Field Photo — Women Leadership Workshop',
      placeholder_hint_ar: 'مساحة مخصصة لصورة رئيسية للنساء القائدات أو تجمع تعاوني (16:10)',
      placeholder_hint_en: 'Reserved frame for main hero photo of women leaders or cooperative gathering (16:10)',
      aspect_ratio: '16:10',
      image_url: '/media/hero-leadership-workshop.jpg',
    },
    about_story: {
      slot_key: 'about_story',
      section: 'about',
      title_ar: 'التنظيم القاعدي ومجموعات المساعدة الذاتية',
      title_en: 'Grassroots Organizing & Self-Help Groups',
      placeholder_hint_ar: 'مساحة مخصصة لصورة توثق مسيرة شجن وتكريم إرث التأسيس (4:3)',
      placeholder_hint_en: 'Reserved frame documenting SHGAN’s grassroots journey & founding legacy (4:3)',
      aspect_ratio: '4:3',
      image_url: '/media/about-grassroots-gathering.jpg',
    },
    gallery_1: {
      slot_key: 'gallery_1',
      section: 'gallery',
      title_ar: 'التعاونيات النسوية والادخار الجماعي',
      title_en: 'Women-Led Cooperatives & Collective Savings',
      placeholder_hint_ar: 'إطار صورة 1 — أنشطة التعاونيات والإنتاج الجماعي',
      placeholder_hint_en: 'Photo Frame 1 — Cooperative production & savings meetings',
      aspect_ratio: '4:3',
      image_url: '/media/program-economic-justice.jpg',
    },
    gallery_2: {
      slot_key: 'gallery_2',
      section: 'gallery',
      title_ar: 'التعبئة المجتمعية والنفير الميداني',
      title_en: 'Community Mobilization & Grassroots Nafeer',
      placeholder_hint_ar: 'إطار صورة 2 — المزارعات السودانيات وتقاليد النفير',
      placeholder_hint_en: 'Photo Frame 2 — Women farmers & Nafeer solidarity',
      aspect_ratio: '4:3',
      image_url: '/media/gallery-community-rakuba.jpg',
    },
    gallery_3: {
      slot_key: 'gallery_3',
      section: 'gallery',
      title_ar: 'مساحات الفتيات والشابات',
      title_en: 'Girls & Young Women Spaces',
      placeholder_hint_ar: 'إطار صورة 3 — القيادة الشابة والتعلم المشترك والرياضة والثقافة',
      placeholder_hint_en: 'Photo Frame 3 — Young women leadership, culture & peer solidarity',
      aspect_ratio: '4:3',
      image_url: '/media/gallery-girls-young-women.jpg',
    },
    gallery_4: {
      slot_key: 'gallery_4',
      section: 'gallery',
      title_ar: 'الرعاية الجماعية وبناء السلام',
      title_en: 'Collective Care & Peacebuilding',
      placeholder_hint_ar: 'إطار صورة 4 — الحوار المجتمعي والتعافي الجماعي',
      placeholder_hint_en: 'Photo Frame 4 — Community dialogue & collective healing',
      aspect_ratio: '4:3',
      image_url: '/media/program-economies-of-care.jpg',
    },
  },
  mediaSlots: [],
  programs: [
    {
      id: 'p1',
      slug: 'feminist-economic-justice',
      title_ar: 'العدالة الاقتصادية النسوية والاقتصاد التضامني',
      title_en: 'Feminist Economic Justice & Solidarity Economy',
      summary_ar:
        'دعم الادخار الجماعي وتطوير التعاونيات والوصول للأصول الإنتاجية ومحو الأمية المالية والحوكمة الديمقراطية للموارد والتسويق الجماعي.',
      summary_en:
        'Supporting collective savings, cooperative development, access to productive assets, financial literacy, democratic resource governance and collective marketing.',
      accent_color: '#70405F',
      icon_name: 'coins',
      image_url: '/media/program-economic-justice.jpg',
      image_caption_ar: 'مساحة مخصصة لصورة من أنشطة التعاونيات النسوية',
      image_caption_en: 'Reserved frame for women-led cooperative activities',
    },
    {
      id: 'p2',
      slug: 'economies-of-care',
      title_ar: 'اقتصاديات الرعاية والتعافي الجماعي',
      title_en: 'Economies of Care & Collective Healing',
      summary_ar:
        'الاعتراف بالعمل غير مدفوع الأجر وتعزيز الرعاية الجماعية والدعم النفسي الاجتماعي والإسعاف النفسي الأولي ودعم الأقران.',
      summary_en:
        'Promoting recognition of unpaid work, collective care, psychosocial support, Psychological First Aid, peer support and care-sensitive participation.',
      accent_color: '#B66B4F',
      icon_name: 'heart',
      image_url: '/media/program-economies-of-care.jpg',
      image_caption_ar: 'مساحة مخصصة لصورة من جلسات الرعاية والتعافي الجماعي',
      image_caption_en: 'Reserved frame for collective care & healing sessions',
    },
    {
      id: 'p3',
      slug: 'food-sovereignty-climate-justice',
      title_ar: 'السيادة الغذائية والعدالة المناخية',
      title_en: 'Food Sovereignty & Climate Justice',
      summary_ar:
        'الزراعة بقيادة النساء، والوصول إلى البذور والأرض، والحدائق المنزلية، والتعلم الزراعي، والإنتاج الجماعي المستلهم من تقاليد النفير.',
      summary_en:
        'Women-led farming, access to seeds and land, household gardens, agricultural learning and collective production drawing on Sudanese traditions of Nafeer.',
      accent_color: '#687C50',
      icon_name: 'sprout',
      image_url: '/media/field-food-distribution.jpg',
      image_caption_ar: 'مساحة مخصصة لصورة من المزارع النسوية ومبادرة يلا نزرع',
      image_caption_en: 'Reserved frame for women-led farming & Nafeer activities',
    },
    {
      id: 'p4',
      slug: 'protection-bodily-autonomy',
      title_ar: 'الحماية والاستقلالية الجسدية',
      title_en: 'Protection & Bodily Autonomy',
      summary_ar:
        'الوقاية المجتمعية من العنف ضد النساء والفتيات، والتوعية بالحقوق، ومساعدات الكرامة، والتوعية بالصحة الإنجابية والمشاركة الآمنة.',
      summary_en:
        'Community-based prevention of violence against women and girls, rights awareness, dignity assistance, reproductive health awareness and safe participation.',
      accent_color: '#70405F',
      icon_name: 'shield',
      image_url: '/media/program-protection-autonomy.jpg',
      image_caption_ar: 'مساحة مخصصة لصورة من ورش التوعية الحقوقية والحماية',
      image_caption_en: 'Reserved frame for rights awareness & community protection',
    },
    {
      id: 'p5',
      slug: 'humanitarian-response-early-recovery',
      title_ar: 'الاستجابة الإنسانية والتعافي المبكر',
      title_en: 'Humanitarian Response & Early Recovery',
      summary_ar:
        'تقييم الاحتياجات، والمساعدات الغذائية الطارئة، ودعم الإجلاء، وحقائب الكرامة، والدعم النفسي، والتعبئة المجتمعية.',
      summary_en:
        'Grassroots needs assessment, emergency food assistance, evacuation support, dignity kits, psychosocial assistance and community mobilization.',
      accent_color: '#164473',
      icon_name: 'hand-heart',
      image_url: '/media/program-humanitarian-response.jpg',
      image_caption_ar: 'مساحة مخصصة لصورة من أنشطة الاستجابة الإنسانية والتعافي',
      image_caption_en: 'Reserved frame for humanitarian response & early recovery',
    },
    {
      id: 'p6',
      slug: 'feminist-leadership-transformative-peace',
      title_ar: 'القيادة النسوية والسلام التحويلي',
      title_en: 'Feminist Leadership & Transformative Peace',
      summary_ar:
        'القيادة النسائية، والحوار المجتمعي، والتعايش السلمي، والتماسك الاجتماعي، والمناصرة الجماعية ومشاركة الشابات.',
      summary_en:
        'Women’s leadership, community dialogue, peaceful coexistence, social cohesion, collective advocacy and young women’s participation.',
      accent_color: '#164473',
      icon_name: 'peace',
      image_url: '/media/program-leadership-peace.jpg',
      image_caption_ar: 'مساحة مخصصة لصورة من منتديات القيادة النسوية والسلام',
      image_caption_en: 'Reserved frame for feminist leadership & peace dialogues',
    },
  ],
  initiatives: [
    {
      id: 'i1',
      slug: 'yalla-nazra',
      title_ar: 'يلا نزرع | التعافي الزراعي',
      title_en: "Yalla Nazra' | Agricultural Recovery",
      subtitle_ar: 'مبادرة زراعية قاعدية مستلهمة من النفير',
      subtitle_en: 'Grassroots agricultural initiative rooted in Nafeer',
      description_ar:
        'تدعم المبادرة النساء المزارعات عبر توفير البذور والموارد الإنتاجية والتعلم المشترك، وتربط الإنتاج الغذائي بالفاعلية الاقتصادية الجماعية والصمود.',
      description_en:
        'A grassroots agricultural initiative rooted in Nafeer and community solidarity supporting women farmers through seeds, productive resources and shared learning.',
      status_badge_ar: 'مبادرة ميدانية نشطة',
      status_badge_en: 'Active Field Initiative',
      accent_color: '#687C50',
      image_url: '/media/field-food-distribution.jpg',
    },
    {
      id: 'i2',
      slug: 'lammah',
      title_ar: 'لَمّة (LAMMAH) | التمويل التضامني البديل',
      title_en: 'LAMMAH | Alternative & Solidarity Financing',
      subtitle_ar: 'صندوق تطوير التعاونيات النسوية — قيد التطوير التشاركي',
      subtitle_en: 'Emerging Women’s Cooperative Development Fund',
      description_ar:
        'مبادرة ناشئة للتمويل التضامني طُوّرت مع عضوات التعاونيات في النيل الأزرق لاستكشاف الدعم غير القائم على الديون وتخصيص الموارد الديمقراطي وإعادة الاستثمار التضامني.',
      description_en:
        'An emerging Women’s Cooperative Development Fund developed with cooperative members in Blue Nile exploring non-debt-based support, democratic resource allocation, care-sensitive financing and solidarity reinvestment.',
      status_badge_ar: 'قيد التطوير والتحقق التشاركي',
      status_badge_en: 'In Development / Participatory Validation',
      accent_color: '#D5AC57',
      image_url: '/media/hero-leadership-workshop.jpg',
    },
    {
      id: 'i3',
      slug: 'cooperative-recovery',
      title_ar: 'تأسيس وتعافي التعاونيات',
      title_en: 'Cooperative Establishment & Recovery',
      subtitle_ar: 'بالشراكة مع شبكة صيحة (SIHA Network)',
      subtitle_en: 'In collaboration with SIHA Network',
      description_ar:
        'تقييم مؤسسي للتعاونيات، وحوكمة ديمقراطية، وإرشاد للتسجيل القانوني، وتخطيط اقتصادي وتشبيك ورفاه جماعي للنساء في الخرطوم والنيل الأزرق.',
      description_en:
        'Supporting cooperative institutional assessment, democratic governance, legal registration guidance, leadership, economic planning, networking and collective wellbeing.',
      status_badge_ar: 'برنامج تعافي مؤسسي',
      status_badge_en: 'Institutional Recovery',
      accent_color: '#70405F',
      image_url: '/media/gallery-dignity-assistance.jpg',
    },
    {
      id: 'i4',
      slug: 'economies-of-care-initiative',
      title_ar: 'مبادرة اقتصاديات الرعاية',
      title_en: 'Economies of Care Initiative',
      subtitle_ar: 'بالتعاون مع أندريا ونبتة وبدعم مؤسسات المجتمع المفتوح',
      subtitle_en: 'With Andariya & Nabta, supported by Open Society Foundations',
      description_ar:
        'استكشاف مؤسسات اقتصادية حساسة للرعاية، والملكية الجماعية، والمقاربات الاقتصادية الجبرية التي تضع كرامة النساء في الصدارة.',
      description_en:
        'Exploring care-sensitive economic institutions, collective ownership and reparative economic approaches placing women’s wellbeing at the center.',
      status_badge_ar: 'ابتكار نسوي',
      status_badge_en: 'Feminist Innovation',
      accent_color: '#B66B4F',
      image_url: '/media/gallery-community-rakuba.jpg',
    },
  ],
  regionalStats: [
    {
      id: 'r1',
      region_key: 'blue_nile',
      region_ar: 'إقليم النيل الأزرق',
      region_en: 'Blue Nile Region',
      self_help_groups: 30,
      girls_groups: 8,
      cooperatives: 12,
      total_structures: 50,
      locations_ar: 'الدمازين، الروصيرص، باو، قيسان',
      locations_en: 'Ed Damazin, Al-Rosires, Bau, Geissan',
      notes_ar:
        'المقر التشغيلي الرئيسي للمنظمة؛ يضم حوالي 612 عضوية في التعاونيات و750 امرأة وفتاة في المجموعات القاعدية الأخرى.',
      notes_en:
        'Principal operational hub; includes approx. 612 cooperative memberships and approx. 750 women and girls in other grassroots groups.',
      is_hq: true,
    },
    {
      id: 'r2',
      region_key: 'khartoum',
      region_ar: 'ولاية الخرطوم',
      region_en: 'Khartoum State',
      self_help_groups: 8,
      girls_groups: 3,
      cooperatives: 12,
      total_structures: 23,
      locations_ar: 'أمبدة، كرري، شرق النيل، أم درمان، جبل أولياء',
      locations_en: 'Ombada, Karari, East Nile, Omdurman, Jabal Awliya',
      notes_ar:
        'القاعدة التاريخية لشجن ومركز عمل تعافي التعاونيات (3 تعاونيات مسجلة و9 قيد التأسيس بإجمالي 914 عضوة مُبلغ عنها).',
      notes_en:
        'Historical base of SHGAN and renewed cooperative recovery work (3 registered and 9 under establishment, reporting 914 members).',
      is_hq: false,
    },
    {
      id: 'r3',
      region_key: 'gedaref',
      region_ar: 'ولاية القضارف',
      region_en: 'Gedaref State',
      self_help_groups: 16,
      girls_groups: 1,
      cooperatives: null,
      total_structures: 17,
      locations_ar: 'خمسة أحياء في ولاية القضارف',
      locations_en: 'Five neighbourhoods across Gedaref State',
      notes_ar:
        'أعادت شجن بناء حضورها هنا بعد اندلاع الحرب لدعم التنظيم الجماعي وسبل العيش والتضامن (جارٍ التحقق المحدّث).',
      notes_en:
        'SHGAN rebuilt its presence here following the outbreak of war, focusing on collective organizing and livelihoods (renewed verification ongoing).',
      is_hq: false,
    },
  ],
  posts: [
    {
      id: 'post1',
      category: 'news',
      title_ar: 'توسيع شبكات التعافي التعاوني للنساء بين النيل الأزرق والخرطوم',
      title_en: 'Expanding Women-Led Cooperative Recovery Across Blue Nile and Khartoum',
      excerpt_ar:
        'تواصل شجن ربط المؤسسات القاعدية النسوية عبر ثلاث ولايات لتعزيز الملكية الجماعية والتمويل التضامني.',
      excerpt_en:
        'SHGAN continues connecting grassroots women-led institutions across three states to strengthen collective ownership and solidarity financing.',
      image_url: '/media/program-humanitarian-response.jpg',
      published_at: '2026-12-15T00:00:00Z',
    },
    {
      id: 'post2',
      category: 'story',
      title_ar: 'مبادرة «يلا نزرع»: النفير السوداني كمسار للسيادة الغذائية',
      title_en: "Yalla Nazra': Sudanese Nafeer Traditions Powering Food Sovereignty",
      excerpt_ar:
        'كيف تحوّل النساء المزارعات البذور والتعلم المشترك إلى قوة اقتصادية جماعية في إقليم النيل الأزرق.',
      excerpt_en:
        'How rural women farmers turn seeds, collective labor, and shared agroecological learning into lasting economic agency in Blue Nile.',
      image_url: '/media/gallery-community-rakuba.jpg',
      published_at: '2026-12-10T00:00:00Z',
    },
    {
      id: 'post3',
      category: 'announcement',
      title_ar: 'مشاورات تشاركية حول مبادرة «لَمّة» للتمويل التضامني البديل',
      title_en: 'Participatory Consultations on LAMMAH Alternative Solidarity Financing',
      excerpt_ar:
        'تطوير نموذج تمويل غير قائم على الديون بقيادة عضوات التعاونيات النسوية في النيل الأزرق.',
      excerpt_en:
        'Co-designing a non-debt-based, care-sensitive cooperative financing model led by women cooperative members in Blue Nile.',
      image_url: '/media/gallery-dignity-assistance.jpg',
      published_at: '2026-12-01T00:00:00Z',
    },
  ],
  partners: [
    { id: 'pt1', name_ar: 'شبكة صيحة (SIHA Network)', name_en: 'SIHA Network', category: 'implementation' },
    { id: 'pt2', name_ar: 'المساعدات الشعبية النرويجية (NPA)', name_en: "Norwegian People's Aid (NPA)", category: 'funding' },
    { id: 'pt3', name_ar: 'مؤسسات المجتمع المفتوح (أندريا)', name_en: 'Open Society Foundations (Andariya)', category: 'funding' },
    { id: 'pt4', name_ar: 'نبتة للتمويل النسوي', name_en: 'Nabta for Feminist Resourcing', category: 'funding' },
    { id: 'pt5', name_ar: 'صندوق المساواة (Equality Fund)', name_en: 'Equality Fund', category: 'funding' },
    { id: 'pt6', name_ar: 'ماما كاش (Mama Cash)', name_en: 'Mama Cash', category: 'funding' },
    { id: 'pt7', name_ar: 'باكس عبر آفاق (PAX)', name_en: 'PAX (via Afaaq)', category: 'implementation' },
    { id: 'pt8', name_ar: 'كافا (CAFA)', name_en: 'CAFA', category: 'implementation' },
    { id: 'pt9', name_ar: 'صندوق بروكسيميت (Proximate Fund)', name_en: 'Proximate Fund', category: 'funding' },
    { id: 'pt10', name_ar: 'مؤسسة هايديهوف (Heidehof)', name_en: 'Heidehof Foundation', category: 'funding' },
    { id: 'pt11', name_ar: 'السفارة النرويجية (HER Power)', name_en: 'Norwegian Embassy (HER Power)', category: 'funding' },
    { id: 'pt12', name_ar: 'المجتمعات المحلية والشتات السوداني', name_en: 'Local Communities & Sudanese Diaspora', category: 'solidarity' },
  ],
};

fallbackSiteData.mediaSlots = Object.values(fallbackSiteData.mediaByKey);
