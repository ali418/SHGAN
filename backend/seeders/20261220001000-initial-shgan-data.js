'use strict';

const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const uuid = () => crypto.randomUUID();

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@shgan.org';
    const adminPassword = process.env.ADMIN_PASSWORD || 'SHGAN@2027Admin!';
    const adminName = process.env.ADMIN_NAME || 'SHGAN Administrator';
    const passwordHash = await bcrypt.hash(adminPassword, 10);

    await queryInterface.bulkInsert('users', [
      {
        id: uuid(),
        name: adminName,
        email: adminEmail,
        password_hash: passwordHash,
        role: 'admin',
        is_active: true,
        created_at: now,
        updated_at: now,
      },
    ]);

    await queryInterface.bulkInsert('site_settings', [
      {
        id: uuid(),
        key: 'org_name',
        group_name: 'identity',
        value_ar: 'منظمة مجموعة المساعدة الذاتية – شجن',
        value_en: 'Self Help Group Organization (SHGAN)',
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        key: 'tagline',
        group_name: 'identity',
        value_ar: 'من البقاء الجماعي إلى القوة الجماعية',
        value_en: 'From Collective Survival to Collective Power.',
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        key: 'subtitle',
        group_name: 'identity',
        value_ar: 'نساء ينظّمن من أجل العدالة والكرامة والرعاية والسلام',
        value_en: 'Women Organizing for Justice, Dignity, Care and Peace.',
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        key: 'who_we_are',
        group_name: 'identity',
        value_ar:
          'شجن منظمة مجتمع مدني نسوية سودانية قاعدية تأسست في ولاية الخرطوم عام 2012 ومسجلة لدى مفوضية العون الإنساني (HAC). تعمل مع النساء والفتيات المهمشات من أجل العدالة الاقتصادية والفاعلية الجماعية والكرامة والحماية والرعاية والقيادة والسلام التحويلي. يقع مقرها التشغيلي الرئيسي في الدمازين بإقليم النيل الأزرق، مع حضور جغرافي في الخرطوم والقضارف والنيل الأزرق.',
        value_en:
          'Self Help Group Organization (SHGAN) is a Sudanese women-led, grassroots feminist civil society organization established in Khartoum State in 2012 and registered with the Humanitarian Aid Commission (HAC). It works alongside marginalized women and girls to advance economic justice, collective agency, dignity, protection, care, leadership and transformative peace. Its principal operational hub is Ed Damazin, Blue Nile Region, with a geographical presence in Khartoum State, Gedaref State and Blue Nile Region.',
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        key: 'vision',
        group_name: 'identity',
        value_ar:
          'سودان عادل وسلمي وكريم، تعيش فيه النساء والفتيات دون عنف أو تمييز، ويتحكمن في حياتهن ومواردهن ويشاركن على قدم المساواة في تشكيل مستقبل مجتمعاتهن.',
        value_en:
          'A just, peaceful and dignified Sudan where women and girls live free from violence and discrimination, exercise control over their lives and resources, and have equal power to shape their communities and futures.',
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        key: 'mission',
        group_name: 'identity',
        value_ar:
          'تعزيز القوة الجماعية والفاعلية والقيادة والصمود لدى النساء والفتيات المهمشات من خلال التنظيم القاعدي والعدالة الاقتصادية النسوية وتطوير التعاونيات ونماذج التمويل البديل والحماية والرعاية الجماعية والعمل الإنساني وبناء السلام.',
        value_en:
          'To strengthen the collective power, agency, leadership and resilience of marginalized women and girls through grassroots organizing, feminist economic justice, cooperative development, alternative funding models, protection, collective care, humanitarian action and peacebuilding.',
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        key: 'hq_address',
        group_name: 'contact',
        value_ar: 'حي النصر شرق، بالقرب من كبري سنجة، الدمازين، إقليم النيل الأزرق، السودان',
        value_en: 'Al-Nasr East, near Senga Bridge, Ed Damazin, Blue Nile Region, Sudan',
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        key: 'contact_email',
        group_name: 'contact',
        value_ar: 'selfhelp.shagn@gmail.com',
        value_en: 'selfhelp.shagn@gmail.com',
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        key: 'contact_phones',
        group_name: 'contact',
        value_ar: '+249120598512 | +265766423485 | +249125392400',
        value_en: '+249120598512 | +265766423485 | +249125392400',
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        key: 'facebook_url',
        group_name: 'contact',
        value_ar: 'https://facebook.com/profile.php?id=61558757356032',
        value_en: 'https://facebook.com/profile.php?id=61558757356032',
        created_at: now,
        updated_at: now,
      },
    ]);

    await queryInterface.bulkInsert('programs', [
      {
        id: uuid(),
        slug: 'feminist-economic-justice',
        title_ar: 'العدالة الاقتصادية النسوية والاقتصاد التضامني',
        title_en: 'Feminist Economic Justice & Solidarity Economy',
        summary_ar:
          'دعم الادخار الجماعي وتطوير التعاونيات والوصول للأصول الإنتاجية ومحو الأمية المالية والحوكمة الديمقراطية للموارد والتسويق الجماعي.',
        summary_en:
          'Supporting collective savings, cooperative development, access to productive assets, financial literacy, democratic resource governance and collective marketing.',
        description_ar:
          'تستكشف شجن نماذج التمويل البديل لتعزيز سيطرة النساء الجماعية على الموارد، مع اعتماد مقاربات جبرية تعترف بتفاوت نقاط البداية الناتج عن النزوح والعمل غير مدفوع الأجر.',
        description_en:
          'SHGAN explores alternative funding models to strengthen women’s collective control over resources, applying reparative approaches that recognize unequal starting points shaped by dispossession, displacement and unpaid care.',
        accent_color: '#70405F',
        icon_name: 'coins',
        image_url: '/media/program-economic-justice.jpg',
        image_caption_ar: 'مساحة مخصصة لصورة من أنشطة التعاونيات النسوية',
        image_caption_en: 'Reserved frame for women-led cooperative activities',
        display_order: 1,
        is_published: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        slug: 'economies-of-care',
        title_ar: 'اقتصاديات الرعاية والتعافي الجماعي',
        title_en: 'Economies of Care & Collective Healing',
        summary_ar:
          'الاعتراف بالعمل غير مدفوع الأجر وتعزيز الرعاية الجماعية والدعم النفسي الاجتماعي والإسعاف النفسي الأولي ودعم الأقران.',
        summary_en:
          'Promoting recognition of unpaid work, collective care, psychosocial support, Psychological First Aid, peer support and care-sensitive participation.',
        description_ar:
          'تضع شجن الرعاية في قلب الحياة الاقتصادية، وتعمل على بناء مساحات آمنة للتعافي الجماعي والمشاركة الحساسة لاحتياجات الرعاية.',
        description_en:
          'Care is central to economic life. SHGAN builds safe spaces for collective healing, peer solidarity and care-sensitive participation across all grassroots institutions.',
        accent_color: '#B66B4F',
        icon_name: 'heart',
        image_url: '/media/program-economies-of-care.jpg',
        image_caption_ar: 'مساحة مخصصة لصورة من جلسات الرعاية والتعافي الجماعي',
        image_caption_en: 'Reserved frame for collective care & healing sessions',
        display_order: 2,
        is_published: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        slug: 'food-sovereignty-climate-justice',
        title_ar: 'السيادة الغذائية والعدالة المناخية',
        title_en: 'Food Sovereignty & Climate Justice',
        summary_ar:
          'الزراعة بقيادة النساء، والوصول إلى البذور والأرض، والحدائق المنزلية، والتعلم الزراعي، والإنتاج الجماعي المستلهم من تقاليد النفير.',
        summary_en:
          'Women-led farming, access to seeds and land, household gardens, agricultural learning and collective production drawing on Sudanese traditions of Nafeer.',
        description_ar:
          'يدعم البرنامج الأمن الغذائي وسبل العيش المستدامة للنساء المزارعات في الريف والمجتمعات المتأثرة بالنزاع والتغير المناخي.',
        description_en:
          'Strengthening food security and sustainable livelihoods for rural women farmers and displaced communities through agroecological solidarity.',
        accent_color: '#687C50',
        icon_name: 'sprout',
        image_url: '/media/field-food-distribution.jpg',
        image_caption_ar: 'مساحة مخصصة لصورة من المزارع النسوية ومبادرة يلا نزرع',
        image_caption_en: 'Reserved frame for women-led farming & Nafeer activities',
        display_order: 3,
        is_published: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        slug: 'protection-bodily-autonomy',
        title_ar: 'الحماية والاستقلالية الجسدية',
        title_en: 'Protection & Bodily Autonomy',
        summary_ar:
          'الوقاية المجتمعية من العنف ضد النساء والفتيات، والتوعية بالحقوق، ومساعدات الكرامة، والتوعية بالصحة الإنجابية والمشاركة الآمنة.',
        summary_en:
          'Community-based prevention of violence against women and girls, rights awareness, dignity assistance, reproductive health awareness and safe participation.',
        description_ar:
          'تُدمج مبادئ الحماية والمشاركة الآمنة عبر جميع برامج شجن (ملاحظة: شجن ليست جهة متخصصة في الإدارة السريرية الفردية للحالات).',
        description_en:
          'Protection and safe participation are integrated across all programmes. SHGAN is not a specialist clinical or individual survivor case-management provider.',
        accent_color: '#70405F',
        icon_name: 'shield',
        image_url: '/media/program-protection-autonomy.jpg',
        image_caption_ar: 'مساحة مخصصة لصورة من ورش التوعية الحقوقية والحماية',
        image_caption_en: 'Reserved frame for rights awareness & community protection',
        display_order: 4,
        is_published: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        slug: 'humanitarian-response-early-recovery',
        title_ar: 'الاستجابة الإنسانية والتعافي المبكر',
        title_en: 'Humanitarian Response & Early Recovery',
        summary_ar:
          'تقييم الاحتياجات، والمساعدات الغذائية الطارئة، ودعم الإجلاء، وحقائب الكرامة، والدعم النفسي، والتعبئة المجتمعية.',
        summary_en:
          'Grassroots needs assessment, emergency food assistance, evacuation support, dignity kits, psychosocial assistance and community mobilization.',
        description_ar:
          'تربط الشبكات القاعدية بين الإغاثة العاجلة والتعافي طويل الأمد بما يحفظ كرامة النساء وقيادتهن في القرار الإنساني.',
        description_en:
          'Grassroots networks link immediate life-saving relief to longer-term recovery, advancing women-led localization in humanitarian action.',
        accent_color: '#164473',
        icon_name: 'hand-heart',
        image_url: '/media/program-humanitarian-response.jpg',
        image_caption_ar: 'مساحة مخصصة لصورة من أنشطة الاستجابة الإنسانية والتعافي',
        image_caption_en: 'Reserved frame for humanitarian response & early recovery',
        display_order: 5,
        is_published: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        slug: 'feminist-leadership-transformative-peace',
        title_ar: 'القيادة النسوية والسلام التحويلي',
        title_en: 'Feminist Leadership & Transformative Peace',
        summary_ar:
          'القيادة النسائية، والحوار المجتمعي، والتعايش السلمي، والتماسك الاجتماعي، والمناصرة الجماعية ومشاركة الشابات.',
        summary_en:
          'Women’s leadership, community dialogue, peaceful coexistence, social cohesion, collective advocacy and young women’s participation.',
        description_ar:
          'يربط البرنامج بين العدالة الاقتصادية وأجندة المرأة والسلام والأمن لترسيخ سلام مستدام وعادل.',
        description_en:
          'Connecting grassroots economic justice to the Women, Peace and Security agenda to foster inclusive, community-owned peace.',
        accent_color: '#164473',
        icon_name: 'peace',
        image_url: '/media/program-leadership-peace.jpg',
        image_caption_ar: 'مساحة مخصصة لصورة من منتديات القيادة النسوية والسلام',
        image_caption_en: 'Reserved frame for feminist leadership & peace dialogues',
        display_order: 6,
        is_published: true,
        created_at: now,
        updated_at: now,
      },
    ]);

    await queryInterface.bulkInsert('initiatives', [
      {
        id: uuid(),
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
        display_order: 1,
        is_published: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        slug: 'lammah',
        title_ar: 'لَمّة (LAMMAH) | التمويل التضامني البديل',
        title_en: 'LAMMAH | Alternative & Solidarity Financing',
        subtitle_ar: 'صندوق تطوير التعاونيات النسوية — قيد التطوير التشاركي',
        subtitle_en: 'Emerging Women’s Cooperative Development Fund',
        description_ar:
          'مبادرة ناشئة للتمويل التضامني طُوّرت مع عضوات التعاونيات في النيل الأزرق لاستكشاف الدعم غير القائم على الديون وتخصيص الموارد الديمقراطي وإعادة الاستثمار التضامني. لا تزال المبادرة قيد التطوير والتحقق التشاركي.',
        description_en:
          'An emerging Women’s Cooperative Development Fund developed with cooperative members in Blue Nile exploring non-debt-based support, democratic resource allocation, care-sensitive financing and solidarity reinvestment. Currently under participatory development and validation.',
        status_badge_ar: 'قيد التطوير والتحقق التشاركي',
        status_badge_en: 'In Development / Participatory Validation',
        accent_color: '#D5AC57',
        image_url: '/media/hero-leadership-workshop.jpg',
        display_order: 2,
        is_published: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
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
        display_order: 3,
        is_published: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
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
        display_order: 4,
        is_published: true,
        created_at: now,
        updated_at: now,
      },
    ]);

    await queryInterface.bulkInsert('media_slots', [
      {
        id: uuid(),
        slot_key: 'hero_main',
        section: 'hero',
        title_ar: 'صورة الغلاف الرئيسية',
        title_en: 'Main Hero Field Photo',
        placeholder_hint_ar: 'مساحة مخصصة لصورة رئيسية للنساء القائدات أو تجمع تعاوني (نسبة 16:10)',
        placeholder_hint_en: 'Reserved frame for main hero photo of women leaders or cooperative gathering (16:10)',
        aspect_ratio: '16:10',
        image_url: '/media/hero-leadership-workshop.jpg',
        alt_ar: 'نساء قائدات من شبكة شجن في السودان',
        alt_en: 'Women leaders from SHGAN grassroots network in Sudan',
        consent_verified: false,
        safeguarding_note: 'Verify informed consent & strip GPS EXIF metadata before publishing.',
        display_order: 1,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        slot_key: 'about_story',
        section: 'about',
        title_ar: 'صورة قصة التأسيس والهوية',
        title_en: 'Founding Story & Identity Photo',
        placeholder_hint_ar: 'مساحة مخصصة لصورة توثق مسيرة شجن وتكريم إرث التأسيس (نسبة 4:3)',
        placeholder_hint_en: 'Reserved frame documenting SHGAN’s grassroots journey & founding legacy (4:3)',
        aspect_ratio: '4:3',
        image_url: '/media/about-grassroots-gathering.jpg',
        alt_ar: 'تجمع لمجموعات المساعدة الذاتية النسوية',
        alt_en: 'Gathering of women self-help groups',
        consent_verified: false,
        safeguarding_note: 'Ensure dignified representation without pity framing.',
        display_order: 2,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        slot_key: 'gallery_1',
        section: 'gallery',
        title_ar: 'التعاونيات النسوية والادخار الجماعي',
        title_en: 'Women-Led Cooperatives & Collective Savings',
        placeholder_hint_ar: 'إطار صورة 1 — أنشطة التعاونيات والإنتاج الجماعي',
        placeholder_hint_en: 'Photo Frame 1 — Cooperative production & savings meetings',
        aspect_ratio: '4:3',
        image_url: '/media/program-economic-justice.jpg',
        alt_ar: 'عضوات التعاونيات النسوية',
        alt_en: 'Women cooperative members',
        consent_verified: false,
        safeguarding_note: null,
        display_order: 3,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        slot_key: 'gallery_2',
        section: 'gallery',
        title_ar: 'مبادرة يلا نزرع والسيادة الغذائية',
        title_en: "Yalla Nazra' & Food Sovereignty",
        placeholder_hint_ar: 'إطار صورة 2 — المزارعات السودانيات وتقاليد النفير',
        placeholder_hint_en: 'Photo Frame 2 — Women farmers & Nafeer solidarity',
        aspect_ratio: '4:3',
        image_url: '/media/gallery-community-rakuba.jpg',
        alt_ar: 'مزارعات ضمن مبادرة يلا نزرع',
        alt_en: 'Women farmers in Yalla Nazra initiative',
        consent_verified: false,
        safeguarding_note: null,
        display_order: 4,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        slot_key: 'gallery_3',
        section: 'gallery',
        title_ar: 'مساحات الفتيات والشابات',
        title_en: 'Girls & Young Women Spaces',
        placeholder_hint_ar: 'إطار صورة 3 — القيادة الشابة والتعلم المشترك والرياضة والثقافة',
        placeholder_hint_en: 'Photo Frame 3 — Young women leadership, culture & peer solidarity',
        aspect_ratio: '4:3',
        image_url: '/media/gallery-girls-young-women.jpg',
        alt_ar: 'مجموعات الفتيات والشابات في شجن',
        alt_en: 'Girls and young women groups at SHGAN',
        consent_verified: false,
        safeguarding_note: 'Apply age-appropriate child & youth safeguarding consent.',
        display_order: 5,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        slot_key: 'gallery_4',
        section: 'gallery',
        title_ar: 'الرعاية الجماعية وبناء السلام',
        title_en: 'Collective Care & Peacebuilding',
        placeholder_hint_ar: 'إطار صورة 4 — الحوار المجتمعي والتعافي الجماعي في النيل الأزرق والخرطوم والقضارف',
        placeholder_hint_en: 'Photo Frame 4 — Community dialogue & collective healing across Sudan',
        aspect_ratio: '4:3',
        image_url: '/media/program-economies-of-care.jpg',
        alt_ar: 'جلسات الحوار المجتمعي وبناء السلام',
        alt_en: 'Community dialogue and peacebuilding sessions',
        consent_verified: false,
        safeguarding_note: null,
        display_order: 6,
        created_at: now,
        updated_at: now,
      },
    ]);

    await queryInterface.bulkInsert('regional_stats', [
      {
        id: uuid(),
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
        display_order: 1,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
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
        display_order: 2,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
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
          'أعادت شجن بناء حضورها هنا بعد اندلاع الحرب لدعم التنظيم الجماعي وسبل العيش والتضامن (جارٍ التحقق المحدّث من العضوية).',
        notes_en:
          'SHGAN rebuilt its presence here following the outbreak of war, focusing on collective organizing and livelihoods (renewed verification ongoing).',
        is_hq: false,
        display_order: 3,
        created_at: now,
        updated_at: now,
      },
    ]);

    const partnerList = [
      ['شبكة صيحة (SIHA Network)', 'SIHA Network', 'implementation'],
      ['المساعدات الشعبية النرويجية (NPA)', "Norwegian People's Aid (NPA)", 'funding'],
      ['مؤسسات المجتمع المفتوح عبر أندريا', 'Open Society Foundations (via Andariya)', 'funding'],
      ['نبتة للتمويل النسوي', 'Nabta for Feminist Resourcing', 'funding'],
      ['صندوق المساواة (Equality Fund)', 'Equality Fund (via Black Feminist Action for Sudan)', 'funding'],
      ['ماما كاش (Mama Cash)', 'Mama Cash', 'funding'],
      ['باكس عبر آفاق (PAX / Afaaq)', 'PAX (via Afaaq)', 'implementation'],
      ['كافا (CAFA)', 'CAFA', 'implementation'],
      ['صندوق بروكسيميت (Proximate Fund)', 'Proximate Fund', 'funding'],
      ['مؤسسة هايديهوف (Heidehof Foundation)', 'Heidehof Foundation', 'funding'],
      ['السفارة النرويجية بالخرطوم (HER Power)', 'Norwegian Embassy in Khartoum (HER Power via SIHA)', 'funding'],
      ['المجتمعات المحلية والشتات السوداني', 'Local Communities & Sudanese Diaspora', 'solidarity'],
    ];

    await queryInterface.bulkInsert(
      'partners',
      partnerList.map(([name_ar, name_en, category], idx) => ({
        id: uuid(),
        name_ar,
        name_en,
        category,
        logo_url: null,
        website_url: null,
        display_order: idx + 1,
        is_published: true,
        created_at: now,
        updated_at: now,
      }))
    );

    await queryInterface.bulkInsert('posts', [
      {
        id: uuid(),
        slug: 'expanding-cooperative-recovery-khartoum-blue-nile',
        category: 'news',
        title_ar: 'توسيع شبكات التعافي التعاوني للنساء بين النيل الأزرق والخرطوم',
        title_en: 'Expanding Women-Led Cooperative Recovery Across Blue Nile and Khartoum',
        excerpt_ar:
          'تواصل شجن ربط المؤسسات القاعدية النسوية عبر ثلاث ولايات لتعزيز الملكية الجماعية والتمويل التضامني.',
        excerpt_en:
          'SHGAN continues connecting grassroots women-led institutions across three states to strengthen collective ownership and solidarity financing.',
        content_ar:
          'تعمل منظمة مجموعة المساعدة الذاتية (شجن) على توحيد الجهود بين 90 بنية قاعدية تشمل مجموعات المساعدة الذاتية والتعاونيات ومجموعات الفتيات والشابات في النيل الأزرق والخرطوم والقضارف، لربط الاستجابة الإنسانية العاجلة بالتعافي الاقتصادي طويل الأمد.',
        content_en:
          'Self Help Group Organization (SHGAN) is linking 90 grassroots structures — self-help groups, women-led cooperatives, and girls’ groups — across Blue Nile, Khartoum, and Gedaref, connecting immediate humanitarian solidarity with long-term economic justice.',
        image_url: '/media/program-humanitarian-response.jpg',
        image_caption_ar: 'مساحة مخصصة لصورة الخبر',
        image_caption_en: 'Reserved photo frame for this update',
        consent_verified: false,
        published_at: now,
        is_published: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        slug: 'yalla-nazra-food-sovereignty-season',
        category: 'story',
        title_ar: 'مبادرة «يلا نزرع»: النفير السوداني كمسار للسيادة الغذائية',
        title_en: "Yalla Nazra': Sudanese Nafeer Traditions Powering Food Sovereignty",
        excerpt_ar:
          'كيف تحوّل النساء المزارعات البذور والتعلم المشترك إلى قوة اقتصادية جماعية في إقليم النيل الأزرق.',
        excerpt_en:
          'How rural women farmers turn seeds, collective labor, and shared agroecological learning into lasting economic agency in Blue Nile.',
        content_ar:
          'تستلهم مبادرة يلا نزرع تقاليد النفير السودانية الأصيلة لدعم النساء المزارعات والأسر النازحة في استعادة الإنتاج الغذائي وتعزيز العدالة المناخية بقيادة محلية.',
        content_en:
          'Rooted in Sudanese Nafeer solidarity, Yalla Nazra’ equips women farmers and displaced households with seeds, productive inputs, and peer learning to advance community-led food sovereignty.',
        image_url: '/media/gallery-community-rakuba.jpg',
        image_caption_ar: 'مساحة مخصصة لصورة القصة الميدانية',
        image_caption_en: 'Reserved photo frame for this field story',
        consent_verified: false,
        published_at: now,
        is_published: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: uuid(),
        slug: 'lammah-participatory-solidarity-financing',
        category: 'announcement',
        title_ar: 'مشاورات تشاركية حول مبادرة «لَمّة» للتمويل التضامني البديل',
        title_en: 'Participatory Consultations on LAMMAH Alternative Solidarity Financing',
        excerpt_ar:
          'تطوير نموذج تمويل غير قائم على الديون بقيادة عضوات التعاونيات النسوية في النيل الأزرق.',
        excerpt_en:
          'Co-designing a non-debt-based, care-sensitive cooperative financing model led by women cooperative members in Blue Nile.',
        content_ar:
          'تخضع مبادرة لَمّة حالياً للتصميم والتحقق التشاركي مع عضوات التعاونيات، بهدف إرساء آليات ديمقراطية لتخصيص الموارد وإعادة الاستثمار التضامني خارج نماذج الديون التقليدية.',
        content_en:
          'LAMMAH is currently undergoing participatory validation with cooperative members to establish democratic resource allocation and solidarity reinvestment beyond traditional debt models.',
        image_url: '/media/gallery-dignity-assistance.jpg',
        image_caption_ar: 'مساحة مخصصة لصورة الإعلان',
        image_caption_en: 'Reserved photo frame for this announcement',
        consent_verified: false,
        published_at: now,
        is_published: true,
        created_at: now,
        updated_at: now,
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('posts', null, {});
    await queryInterface.bulkDelete('partners', null, {});
    await queryInterface.bulkDelete('regional_stats', null, {});
    await queryInterface.bulkDelete('media_slots', null, {});
    await queryInterface.bulkDelete('initiatives', null, {});
    await queryInterface.bulkDelete('programs', null, {});
    await queryInterface.bulkDelete('site_settings', null, {});
    await queryInterface.bulkDelete('users', null, {});
  },
};
