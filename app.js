document.addEventListener('DOMContentLoaded', () => {
  initFrontpageIntro();
  initLanguageSwitcher();
  initSettingsWidget();
  initSpaRouter();
  initNavbarGliders();
  initAudienceEdgeSlideToggle();
  initMobileNavigation();
  initCaseClubCarousel();
  initFaqAccordion();
  initMorphingContactWidget();
  initWhatIsCaseModal();
  initEmailCopyUtility();
  initSlowLoadScroll();
  initDynamicYear();
  initJoinModal();
  initCertificateModal();
  initPreviousBoardsAccordion();
  initBoardSheetSync();
  initCaseNightBuilder();
});

/* ==========================================================================
   0. Board Google Sheet & Contact Form Configuration (Easy Board Setup)
   ========================================================================== */
const BOARD_DATA_CONFIG = {
  // Google Sheet ID for kommende arrangementer (rad 3 = kolonnetitler, rad 4+ = data)
  sheetId: '12t2ddXc-M6-jvl3EbNcqNWyoEbb_PACEEBVoiyDmnEU',
  // Google Drive Folder ID for medlemmenes ressursbibliotek
  driveFolderId: '1OvqpM-XbckSVKZWx40mMsvpSVVOuenm0',
  eventsGid: '0',
  eventsRange: 'A3:Z',
  eventsHeaderRows: 1,
  settingsTab: 'Innstillinger',
  cacheKey: 'uiacc_board_sheet_cache_v2',
  cacheTtlMs: 5 * 60 * 1000
};

const CONTACT_FORM_CONFIG = {
  // Sender direkte til uiacaseclub@gmail.com uten e-postprogram (første innsending krever én engangsbekreftelse i innboksen)
  endpoint: 'https://formsubmit.co/ajax/uiacaseclub@gmail.com',
  fallbackEmail: 'uiacaseclub@gmail.com'
};

function trapFocus(container, e) {
  if (!container || e.key !== 'Tab') return;
  const focusables = Array.from(
    container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
  ).filter(el => el.offsetParent !== null && !el.classList.contains('visually-hidden'));
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

/* ==========================================================================
   1. Bilingual Language Switcher (EN / NO) with Glider & Persistence
   ========================================================================== */
const I18N = {
  en: {
    skip_to_content: "Skip to main content",

    // Navigation
    nav_home: "Home",
    nav_case_club: "UiA Case Club",
    nav_case_teams: "UiA Case Teams",
    nav_partners: "For Companies",
    nav_about: "About",
    nav_board: "Board",
    nav_members: "Members",
    btn_join_nav: "Join Us",
    btn_join_mobile: "Join UiA Case Club",

    // Frontpage Hero
    hero_title_1: "Real Strategy.",
    hero_title_2: "Real Impact.",
    hero_desc: "UiA's student organization for case solving, strategy, and corporate connection, open to all study programs.",
    btn_join_hero: "Join Us",
    btn_partner_hero: "For Companies",
    hero_reassurance: "No prior experience or attendance required, drop in whenever it suits you.",
    hero_meta_1: "200+ Members",
    hero_meta_2: "20+ Study Programs",
    hero_meta_3: "All Study Years",
    hero_meta_4: "Campus Kristiansand",

    // Section 01
    heading_01: "From theory to the boardroom.",
    subheading_01: "Solve real business challenges in teams and pitch directly to industry leaders.",
    c1_title: "Workshops",
    c1_text: "Master structured problem solving and slide craft. No prior experience needed.",
    c2_title: "Case Nights",
    c2_text: "Tackle real challenges from firms like PwC, EY, and BDO alongside their advisors.",
    c3_title: "Competitions",
    c3_text: "Compete for a spot on UiA delegations at national and Nordic championships.",
    sec1_banner_caption: "UiA students on the Nordic Case Challenge stage with sharp analysis and delivery.",
    btn_more_about_case_club: "What is a Case Club?",
    carousel_swipe_hint: "Swipe or use arrows to explore",

    // Section 01 Deep Dive Modal
    modal_case_title: "What is a Case Club?",
    modal_case_lead: "An international student tradition bridging academic theory and strategic practice.",
    modal_case_sec1_title: "The Case Method",
    modal_case_sec1_desc: "Step into the role of an advisor or executive, analyze a real commercial dilemma, and deliver a data-backed recommendation.",
    modal_case_sec2_title: "How We Train",
    modal_case_sec2_desc: "We work in teams across workshops and corporate nights using MECE frameworks, quick quantitative checks, and clear storytelling.",
    modal_case_sec3_title: "Academic & Social Value",
    modal_case_learn_title: "Skills & Career",
    modal_case_learn_desc: "Practice case interviews, executive slide design, and confident pitching, directly relevant for consulting and corporate roles.",
    modal_case_social_title: "UiA Network",
    modal_case_social_desc: "Meet peers from every faculty at casual pizza nights, corporate case sessions, and national trips.",
    modal_case_sec4_title: "Open to All Students",
    modal_case_sec4_desc: "No prior experience is required, whether you are in your first-year bachelor or finishing a master.",
    modal_case_btn_join: "Join Case Club",
    modal_case_btn_close: "Close",

    // Section 02 Pathways (Streamlined)
    heading_02: "For students and industry leaders.",
    subheading_02: "Choose your perspective, build skills as a student, or spot talent as a partner.",
    tab_students: "For Students",
    tab_companies: "For Companies",
    st_title_1: "Open to All",
    st_text_1: "An interdisciplinary hub across Business, IT, Engineering, and Law, no prerequisites required.",
    st_banner_caption: "Hands-on team problem solving, case drills, and an active student community.",
    st_title_2: "Stronger CV & Case Craft",
    st_text_2: "Train for case interviews, sharp slide decks, and confident delivery under pressure.",
    btn_join_form: "Join Us",
    st_callout_title: "Ready to try a case?",
    st_callout_text: "Sign up in under a minute and receive invites to our next session.",
    co_title_1: "Host a Case Night",
    co_text_1: "Present a real challenge and receive fresh, data-driven ideas from interdisciplinary student teams.",
    co_banner_caption: "Engaged students tackling real commercial bottlenecks for corporate partners.",
    co_title_2: "Spot Talent Live",
    co_text_2: "Observe analysis, teamwork, and presentation skills in action, before formal interview rounds.",
    co_callout_title: "Partner with UiA Case Club",
    co_callout_text: "We handle venue, marketing, and sign-ups, you bring the case.",
    co_btn_explore_partners: "Explore For Companies",
    co_btn_book_night: "Book a Case Night",
    btn_copy_email: "Copy Email",

    // Dual Student Structure (UiA Case Club & UiA Case Teams)
    struct_eyebrow: "Launching This Spring",
    struct_title: "The Structure of UiA Case Club",
    struct_subtitle: "This spring we are taking the club to the next level. Alongside our open events for all students, we are launching UiA Case Teams for those who want to compete.",
    struct_club_pill: "Open to all students",
    struct_club_title: "UiA Case Club",
    struct_club_desc: "UiA Case Club is open to every student at UiA. Get a low-threshold arena focused on community, learning, and hands-on experience.",
    struct_club_li1: "Monthly case nights",
    struct_club_li2: "Social member evenings",
    struct_club_li3: "Summer & Christmas socials",
    struct_club_li4: "Workshops and networking",
    struct_club_btn_join: "Join Case Club",
    struct_club_btn_more: "Read more about UiA Case Club",
    struct_teams_pill: "Starting this spring",
    struct_teams_title: "UiA Case Teams",
    struct_teams_desc: "UiA Case Teams consists of 3 dedicated teams of 4 bachelor students each, selected through a targeted recruitment process.",
    struct_teams_li1: "Specialized training track",
    struct_teams_li2: "Close coaching and case training year-round",
    struct_teams_li3: "National and international competitions",
    struct_teams_btn_more: "Read more about UiA Case Teams",

    // Full-Page Deep Dives (#case-club & #case-teams)
    subpage_back_home: "Back to home",
    club_page_switch_teams: "Also explore: UiA Case Teams",
    club_page_title: "UiA Case Club",
    club_page_desc: "UiA's open, low-threshold student organization for case solving, networking, and hands-on learning, open to every study program at the University of Agder.",
    club_stat1_num: "200+",
    club_stat1_lbl: "Members",
    club_stat2_num: "20+",
    club_stat2_lbl: "Study programs",
    club_stat3_num: "All Years",
    club_stat3_lbl: "No prerequisites",
    club_sec1_heading: "What you get as a member",
    club_sec1_sub: "Practical training, industry exposure, and a welcoming social community at Campus Kristiansand.",
    club_f1_title: "Monthly case nights",
    club_f1_desc: "Solve real commercial challenges in teams, receive direct feedback, and wrap up with dinner and mingling.",
    club_f2_title: "Workshops & case craft",
    club_f2_desc: "Build core skills in MECE structuring, quick quantitative logic, slide design, and confident stage delivery.",
    club_f3_title: "Social community",
    club_f3_desc: "Member socials, summer & Christmas gatherings, and new connections across faculties and study years.",
    club_banner_caption: "Low-threshold learning and community, join regardless of background or study program.",
    club_s1_title: "No prerequisites required",
    club_s1_desc: "Whether you are in your first year of a bachelor degree or finishing a master's, UiA Case Club is designed for learning from scratch at your own pace.",
    club_s2_title: "Pathway to UiA Case Teams",
    club_s2_desc: "For students aiming to push further into competitive case solving, we are launching UiA Case Teams this spring as our dedicated competition track.",
    club_cta_title: "Ready to join?",
    club_cta_desc: "Sign up in under a minute, receive invites to our next session.",
    club_cta_teams: "Explore UiA Case Teams",

    teams_page_switch_club: "Also explore: UiA Case Club",
    teams_page_title: "UiA Case Teams",
    teams_page_desc: "Our new dedicated track for UiA bachelor students seeking specialized training, close coaching, and national and international case competitions.",
    teams_stat1_num: "3",
    teams_stat1_lbl: "Dedicated teams",
    teams_stat2_num: "4",
    teams_stat2_lbl: "Bachelor students per team",
    teams_stat3_num: "Spring",
    teams_stat3_lbl: "Program launch",
    teams_sec1_heading: "How the program works",
    teams_sec1_sub: "A structured track built for students ready to take case solving to competition level.",
    teams_f1_title: "Specialized training track",
    teams_f1_desc: "Focused sessions in strategy, financial logic, slide architecture, and competition-level pitching.",
    teams_f2_title: "Close coaching year-round",
    teams_f2_desc: "Fixed teams train together throughout the year with regular sparring and feedback on real case tasks.",
    teams_f3_title: "National & international competitions",
    teams_f3_desc: "Represent the University of Agder in prestigious case competitions across Norway and abroad.",
    teams_banner_caption: "Dedicated competition teams training together and representing UiA.",
    teams_s1_title: "Targeted recruitment process",
    teams_s1_desc: "We look for motivated bachelor students who combine curiosity, teamwork, and analytical drive. Attending regular club sessions is a plus, not a requirement.",
    teams_s2_title: "More details coming soon",
    teams_s2_desc: "Application deadlines, selection format, and the full schedule will be published here ahead of the spring launch.",
    teams_cta_title: "Interested in UiA Case Teams?",
    teams_cta_desc: "Join UiA Case Club today to train with us and be first to hear when team applications open this spring.",
    teams_cta_contact: "Ask a question",

    // Partners Page (#partners)
    partners_eyebrow: "For Corporate Partners",
    partners_hero_title: "Meet tomorrow's advisors and leaders",
    partners_hero_desc: "Engage interdisciplinary UiA students with real business challenges. We handle venues, sign-ups, and logistics, you bring the case.",
    partners_stat1_num: "200+",
    partners_stat1_lbl: "Members",
    partners_stat2_num: "20+",
    partners_stat2_lbl: "Study programs",
    partners_stat3_num: "2–3 hrs",
    partners_stat3_lbl: "Focused case night",
    partners_trust_label: "Past case nights & collaborations",
    partners_ch1_kicker: "01 · Value",
    partners_why_heading: "Why partner with UiA Case Club?",
    partners_why_sub: "Three reasons consulting firms, finance teams, and industry leaders host sessions with us.",
    partners_w1_title: "See talent in action",
    partners_w1_desc: "Evaluate analytical rigor, teamwork, and pitching live, far sharper than a CV alone.",
    partners_w2_title: "Fresh perspectives",
    partners_w2_desc: "Get data-driven ideas from mixed teams across Business, IT, Engineering, and Law.",
    partners_w3_title: "Turnkey execution",
    partners_w3_desc: "Our board handles campus auditoriums, promotion, registration, and evening timing.",
    partners_banner_caption: "Packed case evening at Campus Kristiansand, teamwork, jury pitches, and networking.",
    partners_ch2_kicker: "02 · Formats",
    partners_formats_heading: "Collaboration formats",
    partners_formats_sub: "Tailor the format to your goals, from informal recruiting to full competitions.",
    partners_badge_popular: "Most popular",
    partners_f1_title: "Case Night (2–3 hrs)",
    partners_f1_desc: "Present a real business dilemma, student teams solve and pitch to your jury, followed by dinner and mingling.",
    partners_f2_title: "Skill Workshop",
    partners_f2_desc: "Teach the frameworks, modeling habits, or industry insights your team relies on every day.",
    partners_f3_title: "Championship & Partner",
    partners_f3_desc: "Sponsor UiA Case Championship with a flagship case or support our Nordic competition delegations.",
    partners_ch3_kicker: "03 · Process",
    partners_steps_heading: "How it works",
    partners_steps_sub: "Three simple steps from first message to a full room on campus.",
    partners_s1_title: "15-min intro call",
    partners_s1_desc: "We align on target audience, preferred dates, and case theme.",
    partners_s2_title: "We handle setup",
    partners_s2_desc: "We promote across 200+ students and manage all campus logistics.",
    partners_s3_title: "Evening at UiA",
    partners_s3_desc: "Meet motivated candidates, watch sharp pitches, and build lasting ties.",
    partners_cta_title: "Ready to host a case night at UiA?",
    partners_cta_text: "Reach out for a quick chat, we reply fast and tailor the evening to your team.",
    partners_btn_book: "Book a Case Night",
    partners_btn_pdf: "Download Partner PDF",
    builder_eyebrow: "Tailor your session",
    builder_heading: "Configure your corporate event",
    builder_subheading: "Pick your preferred format and semester, we prepare a tailored draft directly in the contact form.",
    builder_lbl_format: "Format",
    builder_opt_casenight: "Case Night (2–3 hrs)",
    builder_opt_workshop: "Skill Workshop",
    builder_opt_champ: "Championship & Partner",
    builder_lbl_semester: "Timing",
    builder_opt_autumn: "Autumn Semester",
    builder_opt_spring: "Spring Semester",
    builder_opt_flex: "Flexible Date",
    builder_lbl_size: "Group Size",
    builder_size_small: "20–40 students",
    builder_size_mid: "40–80 students",
    builder_size_large: "80+ students",
    builder_lbl_addons: "Included / Options",
    builder_addon_food: "Food & networking",
    builder_addon_jury: "Jury & case materials",
    builder_addon_recruit: "Recruiting / Stand",
    builder_preview_label: "Draft preview",
    builder_btn_apply: "Open contact form with draft",

    // Upcoming Events
    upcoming_heading: "Upcoming Events",
    upcoming_subheading: "Next case nights, workshops, and championships at Campus Kristiansand.",
    upcoming_note: "More dates are posted continuously on Instagram (@uiacaseclub) and in the member portal.",
    upcoming_badge_featured: "Highlight",
    upcoming_btn_register: "Register",
    upcoming_btn_interest: "Ask / Sign Up",
    upcoming_btn_calendar: "Add to Calendar",
    upcoming_empty: "New dates for this semester are being finalized, follow us on Instagram or reach out!",

    // Section 03 Schedule
    heading_03: "What a semester looks like",
    subheading_03: "From intro workshops to corporate case nights and championships at Campus Kristiansand.",
    sch_b1: "Session 01",
    sch_t1: "Kickoff & Case Intro",
    sch_d1: "Low-threshold start with a practical mini-case in teams.",
    sch_b2: "Session 02",
    sch_t2: "Frameworks & Slide Craft",
    sch_d2: "MECE structuring, quick estimations, and clear slides.",
    sch_b3: "Case Night",
    sch_t3: "Corporate Case Night",
    sch_d3: "Live company case, jury pitch, and networking dinner.",
    sch_b4: "Championship",
    sch_t4: "UiA Case Championship",
    sch_d4: "Annual tournament and qualifiers for national competitions.",

    // Section 04 Social
    heading_04: "Follow us on campus",
    subheading_04: "Upcoming case nights, workshops, and highlights from championships.",
    ig_desc: "Reminders, session snapshots, and live championship updates.",
    btn_follow_ig: "Follow on Instagram",
    in_desc: "Corporate nights, competition results, and partnership news.",
    btn_connect_in: "Connect on LinkedIn",

    // Section 05 FAQ
    heading_06: "Frequently Asked Questions",
    subheading_06: "Quick answers about membership, workshops, and company partnerships.",
    faq_q1: "Do I need prior experience to join?",
    faq_a1: "No. We cover everything from scratch during our introductory sessions.",
    faq_q2: "Which fields of study can join?",
    faq_a2: "All programs at UiA! Business, IT, Engineering, Law, and Social Sciences complement each other.",
    faq_q3: "Who can join UiA Case Club?",
    faq_a3: "All registered students at the University of Agder across any study year.",
    faq_q_cost: "Does it cost anything to be a member?",
    faq_a_cost: "No, it costs nothing to be a member or participate in our events for students at UiA.",
    faq_q4: "How do companies arrange a Case Night?",
    faq_a4_prefix: "Email us at",
    faq_a4_suffix: "or use the Contact button in the bottom right, we will coordinate dates and format.",

    // Footer
    footer_address: "University of Agder • Campus Kristiansand • Universitetsveien 25, 4630 Kristiansand, Norway",
    footer_join: "Join Us",
    footer_contact: "Contact",
    footer_privacy: "Privacy & Terms",
    footer_compliance_link: "Legal & Privacy Notice",
    footer_rights: "All rights reserved. Student-driven non-profit organization.",

    // Contact Widget
    contact_btn_label: "Contact Us",
    contact_modal_title: "Contact UiA Case Club",
    contact_modal_lead: "Questions or interested in hosting a case night? Send an email directly to our board.",
    contact_email_label: "Direct Email:",
    btn_copy_short: "Copy",
    label_name: "Your Name",
    contact_ph_name: "E.g. Nora Hansen",
    label_email: "Your Email",
    contact_ph_email: "E.g. nora@company.com",
    label_topic: "Subject / Topic",
    contact_ph_topic: "Write a subject or pick below...",
    opt_1: "Company Case Night / Collaboration",
    opt_2: "Student Question",
    opt_3: "Company Sponsorship",
    opt_4: "General Inquiry",
    label_msg: "Message",
    contact_ph_msg: "How can we help?",
    btn_send_email: "Send Email",
    contact_sent_title: "Message sent!",
    contact_sent_desc: "Thank you for reaching out! Our board has received your message and will reply to your email shortly.",
    contact_btn_another: "Send another message",

    // About Page
    about_hero_title: "Empowering future problem solvers",
    about_hero_desc: "UiA Case Club brings students at the University of Agder together to practice real strategy, analysis, and executive pitching with industry partners.",
    about_stat1_num: "200+",
    about_stat1_lbl: "Members",
    about_stat2_num: "20+",
    about_stat2_lbl: "Study programs",
    about_stat3_num: "5",
    about_stat3_lbl: "International competitions",
    about_sec1_heading: "Our story & purpose",
    about_sec1_title: "Why UiA Case Club?",
    about_sec1_text1: "Founded at Campus Kristiansand to bring the international case tradition to UiA. Where lectures teach theory, we practice solving ambiguous problems under pressure, just like in business.",
    about_mission_title: "Vision & Community",
    about_sec1_text2: "We are a student-driven organization preparing members for national competitions while connecting regional talent with top employers.",
    about_photo1_cap: "School of Business and Law at the University of Agder",
    about_photo2_cap: "Team UiA and coach on the national stage",
    about_sec2_title: "The 4-step case method",
    about_sec2_sub: "The same problem-solving workflow used by leading consultancies and strategy teams.",
    about_step1_title: "1. Diagnose",
    about_step1_desc: "Break problems down with MECE and issue trees to pinpoint root causes.",
    about_step2_title: "2. Quantify",
    about_step2_desc: "Model unit economics and market impact so every advice rests on solid numbers.",
    about_step3_title: "3. Structure",
    about_step3_desc: "Build clean slides using the pyramid principle with clear upfront takeaways.",
    about_step4_title: "4. Pitch live",
    about_step4_desc: "Present recommendations to executives and defend your analysis in Q&A.",
    about_sec3_title: "Who can join?",
    about_sec3_text: "All UiA students across every discipline and year, no prior experience required.",

    // Board Page
    board_hero_title: "The Board",
    board_hero_desc: "Meet the student team running workshops, corporate case nights, and national competition qualifiers.",
    board_roles_heading: "The Board (2026/2027)",
    board_roles_subheading: "Student leaders advancing UiA Case Club at the University of Agder.",
    board_role_1: "President",
    board_role_2: "Vice President",
    board_role_3: "Head of Finance",
    board_role_4: "Head of Events",
    board_role_5: "Head of Marketing",
    board_role_6: "Head of Marketing",
    board_role_styremedlem: "Board Member",
    board_btn_email: "Email",
    prev_boards_heading: "Previous Boards",
    prev_boards_subheading: "Honoring the student leaders who built and expanded UiA Case Club.",
    board_2526_title: "Board 2025 / 2026",
    board_2526_subtitle: "10 Members • 2nd Generation",
    board_2425_title: "Board 2024 / 2025",
    board_2425_subtitle: "Founders & 1st Generation",
    role_leder: "President",
    role_nestleder: "Vice President",
    role_arrangement: "Head of Events",
    role_okonomi: "Head of Finance",
    role_marked: "Head of Marketing",
    role_sosial: "Head of Social",
    role_styremedlem: "Board Member",

    // For Members Page
    members_hero_title: "Member Portal",
    members_hero_desc: "Workshops, frameworks, competitions, and official membership certificates for UiA students.",
    cert_title: "Need a certificate of membership for your CV?",
    cert_desc: "Members can request an official Certificate of Membership for their CV and LinkedIn. Email us your full name and study program.",
    cert_btn_email: "Request Certificate",
    cert_btn_copy: "Copy uiacaseclub@gmail.com",
    cert_modal_title: "Request Certificate of Membership",
    cert_modal_lead: "Fill in your details below to send your request directly to the board and receive an official Certificate of Membership for your CV and LinkedIn.",
    cert_label_name: "Full name",
    cert_ph_name: "e.g. Nora Hansen",
    cert_label_email: "Your email",
    cert_ph_email: "e.g. student@uia.no",
    cert_label_study: "Study program & year",
    cert_ph_study: "e.g. Economics & Administration, 2nd year",
    cert_label_studentid: "Student ID",
    cert_ph_studentid: "e.g. 123456",
    cert_label_message: "Intro message",
    cert_default_message: "Hi UiA Case Club Board,\n\nI would like to request an official Certificate of Membership for my membership in UiA Case Club.",
    cert_btn_submit: "Send request",
    cert_success_title: "Request sent!",
    cert_success_lead: "We received your request and will send your Certificate of Membership to your email as soon as it is ready.",
    members_sec_heading: "Member benefits & resources",
    members_sec_subheading: "What you unlock as an active member of UiA Case Club.",
    members_banner_caption: "Interdisciplinary teams training on real cases at Campus Kristiansand.",
    members_c1_title: "Workshops",
    members_c1_desc: "Hands-on training in structured problem solving, math checks, and pitching on campus.",
    members_c2_title: "Frameworks & Slide Kits",
    members_c2_desc: "Curated slide templates, consulting frameworks, and sample decks from past cases.",
    members_c3_title: "Competitions & Travel",
    members_c3_desc: "Represent the University of Agder at national and Nordic case championships.",
    members_coming_text: "Digital resource library with practice cases and alumni network rolling out soon.",
    members_lib_eyebrow: "Google Drive • Live Sync",
    members_lib_title: "Member Resource Library",
    members_lib_desc: "Browse slide templates, MECE guides, estimation drills, and past practice cases synced straight from the board's Google Drive folder.",
    members_lib_live_badge: "Synced with Google Drive",
    members_lib_open_drive: "Open folder in Google Drive",
    members_lib_cat1: "Slide Templates & Keynote",
    members_lib_cat2: "MECE & Frameworks",
    members_lib_cat3: "Past Practice Cases",
    members_lib_ready_note: "The board is connecting the shared Google Drive folder so files appear live here. Need practice material right away?",
    members_lib_btn_request: "Request resource access",
    err404_title: "Page Not Found",
    err404_desc: "The link you followed may be outdated or moved. Let's get you back on track with UiA Case Club.",
    err404_home: "Back to Home",

    // Privacy & Compliance Page
    priv_last_updated: "Last updated: December 2026",
    priv_hero_title: "Legal & Privacy Notice",
    priv_hero_desc: "UiA Case Club is committed to protecting user privacy and complying with applicable Norwegian and EU/EEA law, including the GDPR, the Norwegian Personal Data Act, the Electronic Communications Act (Ekomloven § 3-15), the ePrivacy Directive, the EU AI Act (Regulation (EU) 2024/1689), the Norwegian Copyright Act (Åndsverkloven), and universal design requirements.",
    priv_s1_title: "1. Data Controller & Contact",
    priv_s1_badge: "GDPR Art. 13",
    priv_s1_text1: "UiA Case Club is an independent, student-driven non-profit association affiliated with the University of Agder (separate from the university's central administration). The association, represented by its elected board, is the data controller for personal data processed via this website.",
    priv_s1_text2: "As a student-run non-profit association, UiA Case Club is not legally required to appoint a formal Data Protection Officer under GDPR Article 37. All privacy, access, or erasure inquiries are handled directly by the board via email.",
    priv_s1_callout_title: "Official Privacy Contact Point:",
    priv_s1_callout_addr: "UiA Case Club • Campus Kristiansand, Universitetsveien 25, 4630 Kristiansand (P.O. Box 422, 4604 Kristiansand, Norway)",
    priv_s1_callout_email_label: "Email:",
    priv_s2_title: "2. Personal Data, Purposes & Legal Basis",
    priv_s2_badge: "GDPR Art. 6 & 13",
    priv_s2_text: "We apply strict data minimization and only collect personal data necessary for association operations, communication, and member services:",
    priv_s2_li1_label: "Membership Registration (Google Forms):",
    priv_s2_li1_text: "Full name, email address, study program and year, phone number, and optional student ID. Purpose: administer membership, share event invitations, and maintain membership records. Legal basis: membership request/contract (GDPR Art. 6(1)(b)) and consent (Art. 6(1)(a)).",
    priv_s2_li2_label: "Contact Form & Corporate Inquiries (FormSubmit):",
    priv_s2_li2_text: "Name, email address, topic, and message (including drafts from the case-night builder). Purpose: answer inquiries and coordinate partnerships. Legal basis: legitimate interest in responding (Art. 6(1)(f)) and pre-contractual steps (Art. 6(1)(b)).",
    priv_s2_li3_label: "Certificate of Membership Requests (FormSubmit):",
    priv_s2_li3_text: "Full name, email address, study program and year, optional student ID, and intro message. Purpose: verify membership and issue a personal certificate for CV/LinkedIn. Legal basis: fulfillment of your request (Art. 6(1)(b)).",
    priv_s2_li4_label: "Board Portraits & Event Photography:",
    priv_s2_li4_text: "Name, board role, portraits, and situational event photos. Legal basis: consent (Art. 6(1)(a)) or legitimate interest (Art. 6(1)(f)), together with Norwegian Copyright Act § 104.",
    priv_s2_li5_label: "Technical Delivery (GitHub Pages):",
    priv_s2_li5_text: "When visiting the site, technical connection logs (IP address, timestamp, requested URL, and browser user agent) are processed for security, DDoS protection, and HTTPS delivery. Legal basis: legitimate interest in secure operation (Art. 6(1)(f)).",
    priv_s2_vol_title: "Voluntary Provision & No Automated Profiling:",
    priv_s2_vol_text: "Providing personal data is voluntary and not a statutory requirement. However, without required contact fields we cannot register membership, reply to inquiries, or issue certificates. We do not perform automated decision-making or profiling (GDPR Art. 22).",
    priv_s3_title: "3. Retention & Information Security",
    priv_s3_badge: "GDPR Art. 5 & 32",
    priv_s3_text: "Personal data is retained no longer than necessary for the purposes for which it was collected:",
    priv_s3_li1_label: "Membership Records:",
    priv_s3_li1_text: "Stored while you remain an active student member of UiA Case Club. Lists are reviewed periodically and deleted upon withdrawal, graduation, or request.",
    priv_s3_li2_label: "Contact & Partnership Inquiries:",
    priv_s3_li2_text: "Deleted once resolved or no longer relevant to active collaboration (typically within 12 months of last contact).",
    priv_s3_li3_label: "Certificate Requests:",
    priv_s3_li3_text: "Deleted after issuance and reasonable verification follow-up (typically within 12 months).",
    priv_s3_li4_label: "Technical Access Logs:",
    priv_s3_li4_text: "Short-term operational retention by GitHub Pages in accordance with GitHub's security policies.",
    priv_s3_sec_title: "Technical and Organizational Security Measures:",
    priv_s3_sec_text: "The site is served over encrypted HTTPS/TLS using a static architecture with no web-server user database. Embedded frames enforce strict privacy attributes (including referrerpolicy=\"no-referrer\" and sandbox restrictions), and access to board email and member records is restricted to authorized board members protected by two-factor authentication.",
    priv_s4_title: "4. Data Processors, Third Parties & Non-EEA Transfers",
    priv_s4_badge: "GDPR Ch. V",
    priv_s4_text: "We never sell, rent, or share personal data with advertisers or unauthorized third parties. To operate the website and forms, we rely on the following service providers (where processing involves transfers outside the EEA, transfers rely on approved safeguards such as the EU–US Data Privacy Framework or EU Standard Contractual Clauses):",
    priv_s4_li1_label: "GitHub Pages (GitHub, Inc. / Microsoft, USA):",
    priv_s4_li1_text: "Static web hosting and HTTPS/CDN delivery of website assets.",
    priv_s4_li2_label: "Google LLC / Google Ireland Ltd. (Forms, Sheets, Drive, Fonts, Gmail):",
    priv_s4_li2_text: "Membership form, public events spreadsheet, member resource drive, web fonts, and board email inbox (uiacaseclub@gmail.com).",
    priv_s4_li3_label: "FormSubmit (formsubmit.co):",
    priv_s4_li3_text: "Technical form relay delivering contact form submissions and certificate requests to the board's email inbox.",
    priv_s4_li4_label: "Elfsight (elfsightcdn.com):",
    priv_s4_li4_text: "Renders the public Instagram feed (@uiacaseclub) on the homepage; processes technical request metadata (IP address and browser details) when loading.",
    priv_s5_title: "5. Cookies, Local Storage & Third-Party Embeds",
    priv_s5_badge: "Ekomloven § 3-15",
    priv_s5_text: "Under the Norwegian Electronic Communications Act (Ekomloven § 3-15, effective January 1, 2025) and the ePrivacy Directive, rules apply equally to HTTP cookies and browser localStorage. Here is an exact breakdown of what happens on this website:",
    priv_s5_li1_label: "First-Party Cookies & Analytics:",
    priv_s5_li1_text: "UiA Case Club sets zero first-party HTTP cookies and uses no analytics trackers, advertising cookies, or tracking pixels (no Google Analytics, Meta Pixel, etc.). GitHub Pages does not set cookies on static pages either.",
    priv_s5_li2_label: "Strictly Necessary localStorage (Consent-Exempt):",
    priv_s5_li2_text: "We store only four technical keys locally with no personal data: uiacc_lang_v2 (language), uiacc_theme (light/dark mode), uiacc_text_size (text size), and uiacc_board_sheet_cache_v2 (a 5-minute read cache for public event listings). These are strictly necessary for user-selected preferences and core functionality, and are exempt from consent requirements under Ekomloven § 3-15.",
    priv_s5_li3_label: "Third-Party Embeds & External Resources:",
    priv_s5_li3_text: "The Elfsight Instagram feed on the homepage may set a short-lived technical view cookie (elfsight_viewed_recently, approx. 15s) and local cache to prevent duplicate view counts. The embedded Google Drive folder on the Members view loads with referrerpolicy=\"no-referrer\" and connects to drive.google.com, where Google may read or set technical cookies if third-party cookies are enabled in your browser. Google Fonts and Google Sheets fetch fonts and public schedules without tracking cookies, though technical connection data (IP address) is transmitted.",
    priv_s5_li4_label: "How to Manage Storage:",
    priv_s5_li4_text: "You can block third-party cookies or clear site data (localStorage) at any time via your browser settings.",
    priv_s5_callout_label: "Tracking Status:",
    priv_s5_callout_text: "Zero first-party cookies • Zero analytics or ad tracking • Strictly necessary localStorage and documented third-party embeds only.",
    priv_s6_title: "6. Your Rights & Supervisory Authorities",
    priv_s6_badge: "GDPR Art. 15–22",
    priv_s6_text: "Under the GDPR you have comprehensive rights regarding your personal data. Requests sent to uiacaseclub@gmail.com are answered without undue delay and within 30 days (GDPR Art. 12(3)):",
    priv_s6_li1_label: "Access, Rectification & Erasure (Art. 15–17):",
    priv_s6_li1_text: "You may request a copy of your stored data, correction of inaccuracies, or immediate deletion ('right to be forgotten').",
    priv_s6_li2_label: "Restriction, Objection & Portability (Art. 18, 20 & 21):",
    priv_s6_li2_text: "You may request restriction of processing, object to processing based on legitimate interests, or receive your data in a structured, machine-readable format.",
    priv_s6_li3_label: "Withdrawing Consent (Art. 7(3)):",
    priv_s6_li3_text: "Any consent given (such as for photo publication or optional communications) can be withdrawn at any time without affecting prior lawful processing.",
    priv_s6_li4_label: "Supervisory Authorities (Art. 77):",
    priv_s6_li4_text: "If you believe we violate data protection laws, you may lodge a complaint with Datatilsynet (Norwegian Data Protection Authority, P.O. Box 458 Sentrum, 0105 Oslo, datatilsynet.no). Nkom (nkom.no) also supervises Ekomloven § 3-15.",
    priv_s7_title: "7. AI Transparency & Development Disclosure",
    priv_s7_badge: "EU AI Act Art. 50",
    priv_s7_text: "In alignment with the transparency principles of the EU Artificial Intelligence Act (Regulation (EU) 2024/1689, Article 50), we openly disclose that this website's technical source code, structural layout, and selected initial digital elements were crafted with the assistance of generative artificial intelligence ('Vibe coding').",
    priv_s7_text2: "The website does not run interactive AI chatbots, AI-driven visitor profiling, or automated AI processing of personal data.",
    priv_s7_callout_label: "Human Oversight & Editorial Responsibility:",
    priv_s7_callout_text: "All content, board information, member programs, and educational resources are reviewed, approved, and maintained under human editorial responsibility by the elected board of UiA Case Club.",
    priv_s8_title: "8. Copyright, Image Rights, Accessibility & Terms",
    priv_s8_badge: "Copyright & WCAG",
    priv_s8_li1_label: "Copyright & Trademarks (Åndsverkloven):",
    priv_s8_li1_text: "Original texts, templates, and graphics produced by UiA Case Club are protected under the Norwegian Copyright Act (Åndsverkloven). Names and logos of the University of Agder and partner companies remain the property of their respective owners.",
    priv_s8_li2_label: "Photographs & Right to One's Own Image (Åndsverkloven § 104):",
    priv_s8_li2_text: "Portraits and event photos are published with consent or as lawful situational photography from open student events. If you appear in an image and wish it removed, email uiacaseclub@gmail.com and we will remove it promptly.",
    priv_s8_li3_label: "Universal Design & Accessibility (WCAG 2.1 AA):",
    priv_s8_li3_text: "This website is built with accessibility in mind, including keyboard navigation, high-contrast light/dark modes, adjustable text size, semantic HTML, and reduced-motion support. Please contact uiacaseclub@gmail.com if you encounter any barriers.",
    priv_s8_li4_label: "Terms of Use & External Links:",
    priv_s8_li4_text: "Membership and event participation are free and non-binding for UiA students; schedules are subject to change. This site links to external platforms (Instagram, LinkedIn, Google), and UiA Case Club is not responsible for third-party content or privacy practices.",

    // Join Us Modal
    join_modal_title: "Join UiA Case Club",
    join_modal_lead: "Open to all UiA students. Complete the fields below to join.",
    join_label_name: "Full Name",
    join_ph_name: "E.g. Sara Johansen",
    join_label_email: "E-mail (where you want to receive info)",
    join_ph_email: "E.g. student@uia.no",
    join_label_study: "Study Program & Year",
    join_ph_study: "E.g. Business Administration, 2nd year",
    join_label_studentid: "Student ID Number",
    join_ph_studentid: "E.g. 123456",
    join_optional_tag: "(Optional)",
    join_label_phone: "Phone Number",
    join_ph_phone: "E.g. +47 912 34 567",
    join_privacy_hint: "Your information is handled confidentially in accordance with our Privacy Policy.",
    join_btn_submit: "Submit Registration",
    join_btn_submitting: "Submitting...",
    join_success_title: "Welcome to the Team!",
    join_success_lead: "Your registration is saved. We look forward to seeing you at our next session!",
    join_success_badge: "Campus Kristiansand • Active Workshops",
    join_btn_done: "Done",
    toast_delivery_success: "✓ Registration submitted! Welcome to UiA Case Club"
  },

  no: {
    skip_to_content: "Hopp til hovedinnhold",

    // Navigation
    nav_home: "Hjem",
    nav_case_club: "UiA Case Club",
    nav_case_teams: "UiA Case Teams",
    nav_partners: "Næringsliv",
    nav_about: "Om oss",
    nav_board: "Styret",
    nav_members: "Medlemmer",
    btn_join_nav: "Bli med",
    btn_join_mobile: "Bli med i UiA Case Club",

    // Frontpage Hero
    hero_title_1: "Ekte strategi.",
    hero_title_2: "Ekte erfaring.",
    hero_desc: "UiAs studentforening for caseløsning, strategi og næringslivskontakt, på tvers av alle studier.",
    btn_join_hero: "Bli medlem",
    btn_partner_hero: "For næringslivet",
    hero_reassurance: "Ingen forkunnskaper eller oppmøteplikt, kom når det passer.",
    hero_meta_1: "200+ medlemmer",
    hero_meta_2: "20+ studieretninger",
    hero_meta_3: "Åpent for alle trinn",
    hero_meta_4: "Campus Kristiansand",

    // Section 01
    heading_01: "Fra teori til styrerom.",
    subheading_01: "Løs reelle problemstillinger i team og presenter for ledere fra næringslivet.",
    c1_title: "Workshops",
    c1_text: "Lær strukturert problemløsning og presentasjonsteknikk. Ingen forkunnskaper kreves.",
    c2_title: "Casekvelder",
    c2_text: "Bryt ned ekte utfordringer fra selskaper som PwC, EY og BDO, direkte med deres rådgivere.",
    c3_title: "Konkurranser",
    c3_text: "Konkurrer om plass på UiAs delegasjoner til nasjonale og nordiske casemesterskap.",
    sec1_banner_caption: "UiA-studenter på Nordic Case Challenge med skarp analyse og sterk formidling.",
    btn_more_about_case_club: "Hva er en Case Club?",
    carousel_swipe_hint: "Sveip eller bruk pilene for å utforske",

    // Section 01 Deep Dive Modal
    modal_case_title: "Hva er en Case Club?",
    modal_case_lead: "En internasjonal studenttradisjon som bygger bro mellom teori og strategisk praksis.",
    modal_case_sec1_title: "Casemetoden",
    modal_case_sec1_desc: "Du trer inn i rollen som rådgiver eller leder, analyserer en reell forretningsutfordring og legger frem en anbefaling støttet av data.",
    modal_case_sec2_title: "Slik trener vi",
    modal_case_sec2_desc: "Vi jobber i team på workshops og bedriftskvelder med MECE-rammeverk, raske regnestykker og tydelig historiefortelling.",
    modal_case_sec3_title: "Faglig og sosialt utbytte",
    modal_case_learn_title: "Ferdigheter & Karriere",
    modal_case_learn_desc: "Tren på caseintervjuer, slide-design og trygg formidling, høyaktuelt for både konsulenthus og næringsliv.",
    modal_case_social_title: "Nettverk på UiA",
    modal_case_social_desc: "Møt studenter fra alle fakulteter på uformelle pizzasamlinger, bedriftskvelder og turer.",
    modal_case_sec4_title: "Åpent for alle studenter",
    modal_case_sec4_desc: "Medlemskapet krever ingen forkunnskaper, enten du går 1. år bachelor eller siste år master.",
    modal_case_btn_join: "Bli med i Case Club",
    modal_case_btn_close: "Lukk",

    // Section 02 Pathways (Streamlined)
    heading_02: "For studenter og næringsliv.",
    subheading_02: "Velg ditt perspektiv, bygg ferdigheter som student, eller møt talenter som partner.",
    tab_students: "For studenter",
    tab_companies: "For næringslivet",
    st_title_1: "Åpent for alle",
    st_text_1: "Tverrfaglig miljø på tvers av økonomi, IT, ingeniør og juss, uten opptakskrav.",
    st_banner_caption: "Praktisk problemløsning i team, casetrening og sosialt fellesskap.",
    st_title_2: "Sterkere CV & caseteknikk",
    st_text_2: "Tren på caseintervju, sylskarpe slides og trygg formidling under press.",
    btn_join_form: "Bli medlem",
    st_callout_title: "Klar til å prøve case?",
    st_callout_text: "Registrer deg på under ett minutt og få invitasjon til neste samling.",
    co_title_1: "Arranger casekveld",
    co_text_1: "Presenter en reell utfordring og motta datadrevne ideer fra tverrfaglige studentteam.",
    co_banner_caption: "Engasjerte studenter som løser reelle problemstillinger for næringslivet.",
    co_title_2: "Se talenter i aksjon",
    co_text_2: "Vurder analyse, samarbeid og formidlingsevne i praksis, før formelle intervjurunder.",
    co_callout_title: "Samarbeid med UiA Case Club",
    co_callout_text: "Vi tar oss av lokaler, markedsføring og påmelding, dere stiller med casen.",
    co_btn_explore_partners: "Se alt for næringslivet",
    co_btn_book_night: "Book casekveld",
    btn_copy_email: "Kopier e-post",

    // Dual Student Structure (UiA Case Club & UiA Case Teams)
    struct_eyebrow: "Nyhet til våren",
    struct_title: "Strukturen i UiA Case Club",
    struct_subtitle: "Til våren tar vi klubben til neste nivå. Ved siden av våre åpne arrangementer for alle studenter, lanserer vi UiA Case Teams for deg som vil satse ekstra.",
    struct_club_pill: "Åpent for alle studenter",
    struct_club_title: "UiA Case Club",
    struct_club_desc: "UiA Case Club er åpen for alle studenter ved UiA. Her får du et lavterskeltilbud med fokus på fellesskap, læring og praktisk erfaring.",
    struct_club_li1: "Månedlige casekvelder",
    struct_club_li2: "Sosiale medlemskvelder",
    struct_club_li3: "Sommer- og juleavslutninger",
    struct_club_li4: "Workshops og nettverksbygging",
    struct_club_btn_join: "Bli med i Case Club",
    struct_club_btn_more: "Les mer om UiA Case Club",
    struct_teams_pill: "Starter til våren",
    struct_teams_title: "UiA Case Teams",
    struct_teams_desc: "UiA Case Teams består av 3 faste lag med 4 bachelorstudenter på hvert lag, som tas ut gjennom en målrettet rekrutteringsprosess.",
    struct_teams_li1: "Spesialisert opplæringsløp",
    struct_teams_li2: "Tett oppfølging og casetrening gjennom året",
    struct_teams_li3: "Deltakelse i nasjonale og internasjonale konkurranser",
    struct_teams_btn_more: "Les mer om UiA Case Teams",

    // Full-Page Deep Dives (#case-club & #case-teams)
    subpage_back_home: "Tilbake til forsiden",
    club_page_switch_teams: "Se også: UiA Case Teams",
    club_page_title: "UiA Case Club",
    club_page_desc: "UiAs åpne lavterskelforening for caseløsning, nettverk og praktisk læring, åpen for alle studieretninger ved Universitetet i Agder.",
    club_stat1_num: "200+",
    club_stat1_lbl: "Medlemmer",
    club_stat2_num: "20+",
    club_stat2_lbl: "Studieretninger",
    club_stat3_num: "Alle trinn",
    club_stat3_lbl: "Ingen forkunnskaper",
    club_sec1_heading: "Hva du får som medlem",
    club_sec1_sub: "Faglig påfyll, praktisk trening og et sterkt sosialt miljø på Campus Kristiansand.",
    club_f1_title: "Månedlige casekvelder",
    club_f1_desc: "Løs ekte utfordringer fra næringslivet i team, få direkte tilbakemelding og avslutt kvelden med mat og mingling.",
    club_f2_title: "Workshops & caseteknikk",
    club_f2_desc: "Bygg ferdigheter innen MECE-strukturering, raske beregninger, slide-design og trygg formidling på scenen.",
    club_f3_title: "Sosialt fellesskap",
    club_f3_desc: "Medlemskvelder, sommer- og juleavslutninger og nye bekjentskaper på tvers av studier og årstrinn.",
    club_banner_caption: "Lavterskel læring og fellesskap, bli med uansett bakgrunn eller studieretning.",
    club_s1_title: "Ingen forkunnskaper kreves",
    club_s1_desc: "Enten du går første året på bachelor eller avslutter masteren, er UiA Case Club bygget for at du kan lære fra bunnen av i ditt eget tempo.",
    club_s2_title: "Veien videre til UiA Case Teams",
    club_s2_desc: "For deg som ønsker å ta caseløsning et steg videre mot konkurranser, lanserer vi UiA Case Teams til våren som klubbens satsingsprogram.",
    club_cta_title: "Klar til å bli med?",
    club_cta_desc: "Registrer deg på under ett minutt, få invitasjon til neste samling.",
    club_cta_teams: "Utforsk UiA Case Teams",

    teams_page_switch_club: "Se også: UiA Case Club",
    teams_page_title: "UiA Case Teams",
    teams_page_desc: "Vårt nye satsingsprogram for bachelorstudenter ved UiA som ønsker spesialisert trening, tett coaching og deltakelse i nasjonale og internasjonale casekonkurranser.",
    teams_stat1_num: "3",
    teams_stat1_lbl: "Faste lag",
    teams_stat2_num: "4",
    teams_stat2_lbl: "Bachelorstudenter per lag",
    teams_stat3_num: "Våren",
    teams_stat3_lbl: "Oppstart",
    teams_sec1_heading: "Slik fungerer programmet",
    teams_sec1_sub: "Et strukturert opplegg bygget for deg som vil ta caseløsning til konkurransenivå.",
    teams_f1_title: "Spesialisert opplæringsløp",
    teams_f1_desc: "Målrettede økter innen strategi, finansiell logikk, slide-arkitektur og formidling tilpasset konkurranser.",
    teams_f2_title: "Tett oppfølging gjennom året",
    teams_f2_desc: "Faste lag trener sammen gjennom året med jevnlig sparring og coaching på konkrete caseoppgaver.",
    teams_f3_title: "Nasjonale & internasjonale konkurranser",
    teams_f3_desc: "Representer Universitetet i Agder på prestisjetunge casekonkurranser i Norge og internasjonalt.",
    teams_banner_caption: "Faste konkurranselag som trener sammen og representerer UiA.",
    teams_s1_title: "Målrettet rekrutteringsprosess",
    teams_s1_desc: "Vi ser etter motiverte bachelorstudenter som kombinerer nysgjerrighet, lagånd og analytisk drivkraft. Erfaring fra klubbens vanlige samlinger er et pluss, men ikke et krav.",
    teams_s2_title: "Mer informasjon kommer snart",
    teams_s2_desc: "Detaljert søknadsfrist, uttaksformat og programplan publiseres her før oppstart til våren. Denne siden fylles fortløpende med mer informasjon.",
    teams_cta_title: "Interessert i UiA Case Teams?",
    teams_cta_desc: "Bli med i UiA Case Club nå for å trene med oss og få første beskjed når søknaden åpner til våren.",
    teams_cta_contact: "Still et spørsmål",

    // Partners Page (#partners)
    partners_eyebrow: "For næringsliv & partnere",
    partners_hero_title: "Møt morgendagens rådgivere og ledere",
    partners_hero_desc: "Engasjer tverrfaglige UiA-studenter i reelle forretningsutfordringer. Vi ordner lokaler, påmelding og gjennomføring, dere stiller med casen.",
    partners_stat1_num: "200+",
    partners_stat1_lbl: "Medlemmer",
    partners_stat2_num: "20+",
    partners_stat2_lbl: "Studieretninger",
    partners_stat3_num: "2–3 t",
    partners_stat3_lbl: "Effektiv casekveld",
    partners_trust_label: "Tidligere casekvelder og samarbeid",
    partners_ch1_kicker: "01 · Verdien",
    partners_why_heading: "Hvorfor samarbeide med UiA Case Club?",
    partners_why_sub: "Tre grunner til at rådgivningsselskaper, finansmiljøer og industribedrifter velger casekveld hos oss.",
    partners_w1_title: "Se talenter i praksis",
    partners_w1_desc: "Observer analyse, lagspill og presentasjon live, langt bedre enn en CV alene.",
    partners_w2_title: "Friske perspektiver",
    partners_w2_desc: "Få datadrevne ideer fra tverrfaglige team innen økonomi, IT, ingeniør og juss.",
    partners_w3_title: "Nøkkelferdig opplegg",
    partners_w3_desc: "Styret fikser auditorium, markedsføring, påmelding og tidsplan på Campus Kristiansand.",
    partners_banner_caption: "Fullsatt casekveld på Campus Kristiansand, problemløsning, jury-pitch og nettverksbygging.",
    partners_ch2_kicker: "02 · Opplegget",
    partners_formats_heading: "Samarbeidsformater",
    partners_formats_sub: "Tilpass kvelden etter deres mål, fra uformell rekruttering til faglige konkurranser.",
    partners_badge_popular: "Mest populær",
    partners_f1_title: "Casekveld (2–3 t)",
    partners_f1_desc: "Dere presenterer en reell utfordring, studentene løser i team og pitcher for deres jury, avsluttet med mat og mingling.",
    partners_f2_title: "Faglig Workshop",
    partners_f2_desc: "Lær bort verktøy, metodikk eller bransjeinnsikt dere bruker i hverdagen gjennom en praktisk kveld.",
    partners_f3_title: "Konkurranse & Partner",
    partners_f3_desc: "Bli casegiver til UiA Case Mesterskap eller støtt UiAs delegasjoner i nordiske konkurranser.",
    partners_ch3_kicker: "03 · Prosessen",
    partners_steps_heading: "Slik kommer dere i gang",
    partners_steps_sub: "Tre enkle steg fra første e-post til gjennomført kveld på campus.",
    partners_s1_title: "Kort prat (15 min)",
    partners_s1_desc: "Vi avklarer ønsket dato, tema og målgruppe.",
    partners_s2_title: "Vi pakker kvelden",
    partners_s2_desc: "Vi markedsfører mot 200+ studenter og ordner all logistikk på UiA.",
    partners_s3_title: "Casekveld på campus",
    partners_s3_desc: "Dere møter motiverte studenter, ser skarpe pitcher og bygger relasjoner.",
    partners_cta_title: "Klar for en casekveld på UiA?",
    partners_cta_text: "Ta uforpliktende kontakt, vi svarer raskt og skreddersyr et opplegg som passer dere.",
    partners_btn_book: "Book en casekveld",
    partners_btn_pdf: "Last ned partner-PDF",
    builder_eyebrow: "Skreddersy opplegget",
    builder_heading: "Sett sammen deres casekveld",
    builder_subheading: "Velg ønsket format og tidspunkt, vi klargjør et ferdig utkast rett inn i kontaktskjemaet.",
    builder_lbl_format: "Format",
    builder_opt_casenight: "Casekveld (2–3 t)",
    builder_opt_workshop: "Faglig Workshop",
    builder_opt_champ: "Mesterskap & Partner",
    builder_lbl_semester: "Tidspunkt",
    builder_opt_autumn: "Høstsemesteret",
    builder_opt_spring: "Vårsemesteret",
    builder_opt_flex: "Fleksibel dato",
    builder_lbl_size: "Studentantall",
    builder_size_small: "20–40 studenter",
    builder_size_mid: "40–80 studenter",
    builder_size_large: "80+ studenter",
    builder_lbl_addons: "Inkludert / Tillegg",
    builder_addon_food: "Servering & mingling",
    builder_addon_jury: "Jury & casemateriale",
    builder_addon_recruit: "Rekruttering / Stands",
    builder_preview_label: "Forhåndsvisning av forespørsel",
    builder_btn_apply: "Åpne med dette forslaget",

    // Upcoming Events
    upcoming_heading: "Kommende arrangementer",
    upcoming_subheading: "Neste casekvelder, workshops og mesterskap på Campus Kristiansand.",
    upcoming_note: "Flere datoer publiseres fortløpende på Instagram (@uiacaseclub) og i medlemsportalen.",
    upcoming_badge_featured: "Høydepunkt",
    upcoming_btn_register: "Meld deg på",
    upcoming_btn_interest: "Spør / Meld interesse",
    upcoming_btn_calendar: "Legg til i kalender",
    upcoming_empty: "Nye datoer for semesteret er rett rundt hjørnet, følg med eller ta kontakt!",

    // Section 03 Schedule
    heading_03: "Slik ser et semester ut",
    subheading_03: "Fra introkurs til bedriftskvelder og mesterskap på Campus Kristiansand.",
    sch_b1: "Samling 01",
    sch_t1: "Kickoff & Intro til Case",
    sch_d1: "Lavterskel oppstart med praktisk mini-case i team.",
    sch_b2: "Samling 02",
    sch_t2: "Metode & Presentasjonsdesign",
    sch_d2: "Strukturering med MECE, tallestimering og tydelige slides.",
    sch_b3: "Bedriftskveld",
    sch_t3: "Casekveld med Næringslivet",
    sch_d3: "Reell bedriftscase, jury-pitch og felles middag.",
    sch_b4: "Mesterskap",
    sch_t4: "UiA Case Championship",
    sch_d4: "Årlig mesterskap og uttak til nasjonale konkurranser.",

    // Section 04 Social
    heading_04: "Følg oss på campus",
    subheading_04: "Se kommende casekvelder, workshops og høydepunkter fra mesterskap.",
    ig_desc: "Påminnelser, glimt fra samlinger og oppdateringer i sanntid.",
    btn_follow_ig: "Følg på Instagram",
    in_desc: "Bedriftskvelder, konkurranseresultater og samarbeidsnyheter.",
    btn_connect_in: "Koble til på LinkedIn",

    // Section 05 FAQ
    heading_06: "Ofte stilte spørsmål",
    subheading_06: "Korte svar om medlemskap, workshops og bedriftskvelder.",
    faq_q1: "Trenger jeg forkunnskaper for å bli med?",
    faq_a1: "Nei. Vi går gjennom alt fra bunnen av på introduksjonssamlingene våre.",
    faq_q2: "Hvilke studieretninger kan delta?",
    faq_a2: "Alle studier ved UiA! Økonomi, IT, ingeniør, juss og samfunnsfag utfyller hverandre i caseløsning.",
    faq_q3: "Hvem kan bli medlem i UiA Case Club?",
    faq_a3: "Alle registrerte studenter ved Universitetet i Agder, uansett årstrinn.",
    faq_q_cost: "Koster det noe å være medlem?",
    faq_a_cost: "Nei, det koster ingenting å være medlem eller delta på arrangementene våre for studenter ved UiA.",
    faq_q4: "Hvordan kan bedrifter arrangere en casekveld?",
    faq_a4_prefix: "Send en e-post til",
    faq_a4_suffix: "eller bruk Kontakt-knappen nederst til høyre, vi avtaler dato og opplegg.",

    // Footer
    footer_address: "Universitetet i Agder • Campus Kristiansand • Universitetsveien 25, 4630 Kristiansand",
    footer_join: "Bli med",
    footer_contact: "Kontakt",
    footer_privacy: "Personvern & Vilkår",
    footer_compliance_link: "Juridisk & Personvernerklæring",
    footer_rights: "Alle rettigheter reservert. Studentdrevet ideell organisasjon.",

    // Contact Widget
    contact_btn_label: "Kontakt oss",
    contact_modal_title: "Kontakt UiA Case Club",
    contact_modal_lead: "Spørsmål eller ønske om casekveld? Send en e-post direkte til styret.",
    contact_email_label: "Direkte e-post:",
    btn_copy_short: "Kopier",
    label_name: "Ditt navn",
    contact_ph_name: "F.eks. Nora Hansen",
    label_email: "Din e-post",
    contact_ph_email: "F.eks. nora@bedrift.no",
    label_topic: "Emne / Tema",
    contact_ph_topic: "Skriv eget emne eller velg under...",
    opt_1: "Bedriftskveld / Samarbeid",
    opt_2: "Spørsmål fra student",
    opt_3: "Sponsorat fra bedrift",
    opt_4: "Generell henvendelse",
    label_msg: "Melding",
    contact_ph_msg: "Hva kan vi hjelpe med?",
    btn_send_email: "Send e-post",
    contact_sent_title: "Melding sendt!",
    contact_sent_desc: "Takk for henvendelsen! Styret har mottatt meldingen din og svarer til oppgitt e-post så raskt som mulig.",
    contact_btn_another: "Send ny melding",

    // About Page
    about_hero_title: "Forme fremtidens problemløsere",
    about_hero_desc: "UiA Case Club samler engasjerte studenter ved Universitetet i Agder for å trene på reell strategi, analyse og presentasjon i tett samspill med næringslivet.",
    about_stat1_num: "200+",
    about_stat1_lbl: "Medlemmer",
    about_stat2_num: "20+",
    about_stat2_lbl: "Studieretninger",
    about_stat3_num: "5",
    about_stat3_lbl: "Internasjonale konkurranser",
    about_sec1_heading: "Vår historie & formål",
    about_sec1_title: "Hvorfor UiA Case Club?",
    about_sec1_text1: "Startet på Campus Kristiansand for å bringe internasjonal caseløsning til UiA. Der pensum gir teori, trener vi på ustrukturerte utfordringer under tidspress, slik næringslivet faktisk fungerer.",
    about_mission_title: "Visjon & miljø",
    about_sec1_text2: "Vi er en studentdrevet forening som ruster studenter til nasjonale konkurranser og kobler regionens beste talenter med ledende arbeidsgivere.",
    about_photo1_cap: "Handelshøyskolen ved Universitetet i Agder",
    about_photo2_cap: "Team UiA og coach på den nasjonale scenen",
    about_sec2_title: "Casemetoden i 4 steg",
    about_sec2_sub: "Samme arbeidsmetode som brukes i ledende rådgivningsselskaper og strategimiljøer.",
    about_step1_title: "1. Diagnostiser",
    about_step1_desc: "Bryt ned problemet med MECE og problemtrær for å finne rotårsaken.",
    about_step2_title: "2. Kvantifiser",
    about_step2_desc: "Regn på lønnsomhet og markedspotensial så hvert råd står støtt i tall.",
    about_step3_title: "3. Strukturer",
    about_step3_desc: "Bygg tydelige slides etter pyramideprinsippet der konklusjonen kommer først.",
    about_step4_title: "4. Pitch for jury",
    about_step4_desc: "Presenter løsningen live og forsvar analysen i møte med toppledere.",
    about_sec3_title: "Hvem kan bli med?",
    about_sec3_text: "Alle UiA-studenter på tvers av studier og trinn, ingen forkunnskaper kreves.",

    // Board Page
    board_hero_title: "Styret",
    board_hero_desc: "Studentteamet bak UiA Case Club, som drifter workshops, bedriftskvelder og nasjonale uttak.",
    board_roles_heading: "Styret (2026/2027)",
    board_roles_subheading: "Studentledere som driver casemiljøet fremover ved Universitetet i Agder.",
    board_role_1: "Leder",
    board_role_2: "Nestleder",
    board_role_3: "Økonomiansvarlig",
    board_role_4: "Arrangementsansvarlig",
    board_role_5: "Markedsføringsansvarlig",
    board_role_6: "Markedsføringsansvarlig",
    board_role_styremedlem: "Styremedlem",
    board_btn_email: "E-post",
    prev_boards_heading: "Tidligere styrer",
    prev_boards_subheading: "Vi hedrer studentlederne som grunnla, bygget og utviklet UiA Case Club gjennom årene.",
    board_2526_title: "Styret 2025 / 2026",
    board_2526_subtitle: "10 Medlemmer • 2. Generasjons Styre",
    board_2425_title: "Styret 2024 / 2025",
    board_2425_subtitle: "Grunnleggere & 1. Generasjons Styre",
    role_leder: "Leder",
    role_nestleder: "Nestleder",
    role_arrangement: "Arrangementansvarlig",
    role_okonomi: "Økonomiansvarlig",
    role_marked: "Markedsføringsansvarlig",
    role_sosial: "Sosialansvarlig",
    role_styremedlem: "Styremedlem",

    // For Members Page
    members_hero_title: "Medlemsportal",
    members_hero_desc: "Workshops, rammeverk, konkurranser og offisielt medlemsbevis for UiA-studenter.",
    cert_title: "Trenger du medlemsbevis til CV-en?",
    cert_desc: "Medlemmer kan få utstedt offisielt medlemsbevis til bruk på CV og LinkedIn. Send oss navn og studieprogram på e-post.",
    cert_btn_email: "Be om medlemsbevis",
    cert_btn_copy: "Kopier uiacaseclub@gmail.com",
    cert_modal_title: "Be om medlemsbevis",
    cert_modal_lead: "Fyll inn opplysningene dine under, så sender vi forespørselen direkte til styret og utsteder offisielt medlemsbevis til CV og LinkedIn.",
    cert_label_name: "Fullt navn",
    cert_ph_name: "F.eks. Nora Hansen",
    cert_label_email: "Din e-post",
    cert_ph_email: "F.eks. student@uia.no",
    cert_label_study: "Studieprogram og årstrinn",
    cert_ph_study: "F.eks. Økonomi og administrasjon, 2. år",
    cert_label_studentid: "Studentnummer",
    cert_ph_studentid: "F.eks. 123456",
    cert_label_message: "Innledning / Melding",
    cert_default_message: "Hei styret i UiA Case Club,\n\nJeg ønsker å be om et offisielt medlemsbevis for mitt medlemskap i UiA Case Club.",
    cert_btn_submit: "Send forespørsel",
    cert_success_title: "Forespørsel sendt!",
    cert_success_lead: "Vi har mottatt forespørselen din og sender medlemsbeviset til e-posten din så snart det er klart.",
    members_sec_heading: "Medlemsfordeler & ressurser",
    members_sec_subheading: "Dette får du tilgang til som aktivt medlem i UiA Case Club.",
    members_banner_caption: "Tverrfaglige team i gang med casetrening på Campus Kristiansand.",
    members_c1_title: "Workshops",
    members_c1_desc: "Praktisk trening i problemløsning, tallanalyse og presentasjon på campus.",
    members_c2_title: "Rammeverk & Slide-maler",
    members_c2_desc: "Ferdige slide-maler, konsulentrammeverk og eksempler fra tidligere caser.",
    members_c3_title: "Konkurranser & Reiser",
    members_c3_desc: "Sjansen til å representere UiA i nasjonale og nordiske casemesterskap.",
    members_coming_text: "Digital ressursbank med øvingsoppgaver og alumni-nettverk rulles ut fortløpende.",
    members_lib_eyebrow: "Google Disk • Live synkronisering",
    members_lib_title: "Ressursbibliotek for medlemmer",
    members_lib_desc: "Her finner du slide-maler, MECE-guider, finansielle estimeringsverktøy og tidligere øvingscaser rett fra styrets Google Disk-mappe.",
    members_lib_live_badge: "Synkronisert med Google Disk",
    members_lib_open_drive: "Åpne mappe i Google Disk",
    members_lib_cat1: "Slide-maler & Keynote",
    members_lib_cat2: "MECE & Rammeverk",
    members_lib_cat3: "Tidligere Case-oppgaver",
    members_lib_ready_note: "Styret kobler straks på den felles Google Disk-mappen slik at alle filer vises live her. Trenger du øvingsmateriell allerede i dag?",
    members_lib_btn_request: "Be om tilgang til ressurser",
    err404_title: "Siden ble ikke funnet",
    err404_desc: "Lenken du fulgte kan være utdatert eller flyttet. Kom deg raskt tilbake på sporet med UiA Case Club.",
    err404_home: "Tilbake til forsiden",

    // Privacy & Compliance Page
    priv_last_updated: "Sist oppdatert: Desember 2026",
    priv_hero_title: "Juridisk & Personvernerklæring",
    priv_hero_desc: "UiA Case Club forplikter seg til å beskytte brukernes personvern og etterleve gjeldende norsk og europeisk regelverk, herunder personvernforordningen (GDPR), personopplysningsloven, ekomloven § 3-15, ePrivacy-direktivet, EU AI Act (forordning (EU) 2024/1689), åndsverkloven og likestillings- og diskrimineringsloven.",
    priv_s1_title: "1. Behandlingsansvarlig & Kontakt",
    priv_s1_badge: "GDPR art. 13",
    priv_s1_text1: "UiA Case Club er en uavhengig, studentdrevet ideell forening tilknyttet Universitetet i Agder (ikke en del av universitetets sentrale forvaltning). Foreningen ved styret er behandlingsansvarlig for personopplysninger som samles inn og behandles via denne nettsiden.",
    priv_s1_text2: "Som ideell studentforening er UiA Case Club ikke lovpålagt å utpeke eget personvernombud etter GDPR artikkel 37. Alle spørsmål om personvern, innsyn eller sletting behandles direkte av styret via e-post.",
    priv_s1_callout_title: "Offisielt kontaktpunkt for personvern:",
    priv_s1_callout_addr: "UiA Case Club • Campus Kristiansand, Universitetsveien 25, 4630 Kristiansand (Postboks 422, 4604 Kristiansand)",
    priv_s1_callout_email_label: "E-post:",
    priv_s2_title: "2. Personopplysninger, Formål & Rettslig Grunnlag",
    priv_s2_badge: "GDPR art. 6 & 13",
    priv_s2_text: "Vi praktiserer streng dataminimering og samler kun inn personopplysninger som er nødvendige for foreningens drift, kommunikasjon og medlemstilbud:",
    priv_s2_li1_label: "Medlemsregistrering (Google Forms):",
    priv_s2_li1_text: "Fullt navn, e-postadresse, studieprogram og årstrinn, telefonnummer og valgfritt studentnummer. Formål: registrere medlemskap, sende invitasjoner til samlinger og casekvelder, og føre samlet medlemsoversikt. Grunnlag: oppfyllelse av medlemskapsforespørsel/avtale (GDPR art. 6 nr. 1 bokstav b) og samtykke (bokstav a).",
    priv_s2_li2_label: "Kontaktskjema & bedriftssamarbeid (FormSubmit):",
    priv_s2_li2_text: "Navn, e-postadresse, emne og melding (inkludert eventuelle utkast fra casekveld-planleggeren). Formål: besvare henvendelser og koordinere samarbeid. Grunnlag: berettiget interesse i å besvare henvendelser (art. 6 nr. 1 bokstav f) og tiltak før avtale (bokstav b).",
    priv_s2_li3_label: "Forespørsel om medlemsbevis / diplom (FormSubmit):",
    priv_s2_li3_text: "Fullt navn, e-postadresse, studieprogram og årstrinn, valgfritt studentnummer og innledning. Formål: verifisere aktivt medlemskap og utstede personlig bekreftelse til CV/LinkedIn. Grunnlag: oppfyllelse av forespørsel (art. 6 nr. 1 bokstav b).",
    priv_s2_li4_label: "Styreportretter & arrangementsbilder:",
    priv_s2_li4_text: "Navn, styreverv, portrettbilder og situasjonsbilder fra samlinger og mesterskap. Grunnlag: samtykke (art. 6 nr. 1 bokstav a) eller berettiget interesse (bokstav f), samt åndsverkloven § 104.",
    priv_s2_li5_label: "Teknisk leveranse (GitHub Pages):",
    priv_s2_li5_text: "Ved besøk behandles tekniske tilkoblingsdata (IP-adresse, tidspunkt, forespurt URL og nettlesertype) i serverlogger for sikkerhet, DDoS-vern og HTTPS-leveranse. Grunnlag: berettiget interesse i sikker drift (art. 6 nr. 1 bokstav f).",
    priv_s2_vol_title: "Frivillighet & ingen automatisert profilering:",
    priv_s2_vol_text: "Det er frivillig å oppgi personopplysninger, og det foreligger ingen lovpålagt plikt til å dele dem med oss. Uten obligatoriske kontaktopplysninger kan vi imidlertid ikke registrere medlemskap, besvare henvendelser eller utstede medlemsbevis. Vi benytter ingen automatiserte avgjørelser eller profilering (GDPR art. 22).",
    priv_s3_title: "3. Lagringstid & Informasjonssikkerhet",
    priv_s3_badge: "GDPR art. 5 & 32",
    priv_s3_text: "Personopplysninger lagres ikke lenger enn det som er nødvendig for formålet de ble samlet inn for:",
    priv_s3_li1_label: "Medlemsregister:",
    priv_s3_li1_text: "Oppbevares så lenge du er aktiv studentmedlem i UiA Case Club. Medlemslistene gjennomgås jevnlig, og opplysninger slettes ved utmelding, fullførte studier eller på forespørsel.",
    priv_s3_li2_label: "Kontakt- & samarbeidshenvendelser:",
    priv_s3_li2_text: "Slettes når saken er ferdigbehandlet eller ikke lenger aktuell for pågående samarbeid (normalt innen 12 måneder etter siste kontakt).",
    priv_s3_li3_label: "Forespørsler om medlemsbevis:",
    priv_s3_li3_text: "Slettes etter at medlemsbevis er utstedt og eventuell oppfølging er avsluttet (normalt innen 12 måneder).",
    priv_s3_li4_label: "Tekniske driftslogger:",
    priv_s3_li4_text: "Kortvarig operasjonell lagring hos GitHub Pages i henhold til deres sikkerhetsrutiner.",
    priv_s3_sec_title: "Tekniske og organisatoriske sikkerhetstiltak:",
    priv_s3_sec_text: "Nettsiden leveres over kryptert HTTPS/TLS og har en statisk arkitektur uten egen webserver-database med brukerkontoer. Innebygde tredjepartsrammer benytter strenge personverninnstillinger (bl.a. referrerpolicy=\"no-referrer\" og sandbox-begrensninger), og tilgang til foreningens e-post og medlemsregister er begrenset til autoriserte styremedlemmer med tofaktorautentisering.",
    priv_s4_title: "4. Databehandlere, Tredjeparter & Overføring utenfor EØS",
    priv_s4_badge: "GDPR kap. V",
    priv_s4_text: "Vi selger, leier ut eller deler aldri personopplysninger med annonsører eller uvedkommende. For å drifte nettsiden og foreningens skjemaer benytter vi følgende tekniske leverandører (og ved eventuell overføring utenfor EØS benyttes godkjent overføringsgrunnlag som EU–US Data Privacy Framework eller EUs standardkontraktsklausuler, SCC):",
    priv_s4_li1_label: "GitHub Pages (GitHub, Inc. / Microsoft, USA):",
    priv_s4_li1_text: "Statisk hosting og HTTPS/CDN-leveranse av nettsidens filer.",
    priv_s4_li2_label: "Google LLC / Google Ireland Ltd. (Forms, Sheets, Drive, Fonts, Gmail):",
    priv_s4_li2_text: "Medlemsskjema, offentlig arrangementsoversikt, ressursmappe for medlemmer, skrifttyper og styrets e-postmottak (uiacaseclub@gmail.com).",
    priv_s4_li3_label: "FormSubmit (formsubmit.co):",
    priv_s4_li3_text: "Teknisk videresending av henvendelser fra kontaktskjema og forespørsler om medlemsbevis til styrets e-postadresse.",
    priv_s4_li4_label: "Elfsight (elfsightcdn.com):",
    priv_s4_li4_text: "Visning av offentlig Instagram-feed (@uiacaseclub) på forsiden; behandler teknisk forespørselsdata (IP-adresse og nettlesertype) når feeden lastes.",
    priv_s5_title: "5. Informasjonskapsler (Cookies) & Lokal Lagring",
    priv_s5_badge: "Ekomloven § 3-15",
    priv_s5_text: "Etter norsk ekomlov § 3-15 (i kraft 1. januar 2025) og ePrivacy-direktivet gjelder reglene både for tradisjonelle cookies og nettleserens localStorage. Her er en nøyaktig oversikt over hva som faktisk skjer på denne nettsiden:",
    priv_s5_li1_label: "Førsteparts cookies & analyse:",
    priv_s5_li1_text: "UiA Case Club setter ingen egne HTTP-cookies og har ingen analyseverktøy, annonsekapsler eller sporingspiksler (ingen Google Analytics, Meta Pixel e.l.). GitHub Pages setter heller ikke cookies for statiske sider.",
    priv_s5_li2_label: "Strengt nødvendig localStorage (unntatt samtykke):",
    priv_s5_li2_text: "Vi lagrer kun fire tekniske nøkler lokalt uten personopplysninger: uiacc_lang_v2 (valgt språk), uiacc_theme (lys/mørk modus), uiacc_text_size (tekststørrelse) og uiacc_board_sheet_cache_v2 (5 minutters lesebuffer for offentlig arrangementsliste). Dette er strengt nødvendig for dine egne visningsvalg og grunnleggende funksjon, og unntatt samtykkekrav etter ekomloven § 3-15.",
    priv_s5_li3_label: "Tredjeparts-embeds & eksterne ressurser:",
    priv_s5_li3_text: "Instagram-feeden fra Elfsight på forsiden kan sette en kortvarig teknisk visningskapsel (elfsight_viewed_recently, ca. 15 sek) og lokal mellomlagring for å hindre dobbelttelling av visninger. Den innebygde Google Disk-mappen på medlemssiden lastes med referrerpolicy=\"no-referrer\" og kobler mot drive.google.com, der Google kan lese eller sette egne tekniske kapsler dersom nettleseren tillater tredjeparts cookies. Google Fonts og Google Sheets henter skrifttyper og offentlige lister uten sporings-cookies, men mottar teknisk tilkoblingsdata (IP-adresse).",
    priv_s5_li4_label: "Slik styrer du dette:",
    priv_s5_li4_text: "Du kan når som helst blokkere tredjeparts cookies eller slette nettstedsdata (localStorage) via innstillingene i nettleseren din.",
    priv_s5_callout_label: "Sporingsstatus:",
    priv_s5_callout_text: "Ingen egne cookies • Ingen analyse- eller reklamesporing • Kun nødvendig localStorage og dokumenterte tredjeparts-embeds.",
    priv_s6_title: "6. Dine Rettigheter & Klageadgang",
    priv_s6_badge: "GDPR art. 15–22",
    priv_s6_text: "Etter personvernforordningen (GDPR) har du omfattende rettigheter over egne opplysninger. Henvendelser sendes til uiacaseclub@gmail.com og besvares uten ugrunnet opphold, senest innen 30 dager (GDPR art. 12 nr. 3):",
    priv_s6_li1_label: "Innsyn, retting & sletting (art. 15–17):",
    priv_s6_li1_text: "Du kan be om kopi av registrerte opplysninger, korrigering av feil eller umiddelbar sletting («retten til å bli glemt»).",
    priv_s6_li2_label: "Begrensning, protest & dataportabilitet (art. 18, 20 & 21):",
    priv_s6_li2_text: "Du kan kreve begrenset behandling, protestere mot behandling basert på berettiget interesse, eller få utlevert opplysninger i et strukturert, maskinlesbart format.",
    priv_s6_li3_label: "Tilbaketrekking av samtykke (art. 7 nr. 3):",
    priv_s6_li3_text: "Samtykke (for eksempel til medlemsbevis eller publisering av bilde) kan når som helst trekkes tilbake uten at det påvirker lovligheten av behandling før tilbaketrekkingen.",
    priv_s6_li4_label: "Klage til tilsynsmyndighet (art. 77):",
    priv_s6_li4_text: "Mener du vi bryter personvernreglene, kan du klage til Datatilsynet (Postboks 458 Sentrum, 0105 Oslo, datatilsynet.no). For spørsmål om ekomloven § 3-15 fører også Nkom (nkom.no) tilsyn.",
    priv_s7_title: "7. KI-Åpenhet & Utviklingserklæring",
    priv_s7_badge: "EU AI Act art. 50",
    priv_s7_text: "I tråd med åpenhetsprinsippene i EUs forordning om kunstig intelligens (EU AI Act – forordning (EU) 2024/1689, artikkel 50) opplyser vi åpent om at denne nettsidens tekniske kildekode, strukturelle oppbygning og utvalgte innledende digitale elementer er utarbeidet med bistand fra kunstig intelligens («Vibe coding»).",
    priv_s7_text2: "Nettsiden inneholder ingen interaktive KI-chatboter, ingen KI-drevet profilering og ingen automatisert behandling av besøkendes personopplysninger.",
    priv_s7_callout_label: "Menneskelig tilsyn & redaksjonelt ansvar:",
    priv_s7_callout_text: "Alt innhold, styreinformasjon, medlemstilbud og faglige ressurser kvalitetssikres, godkjennes og vedlikeholdes av det valgte styret i UiA Case Club.",
    priv_s8_title: "8. Opphavsrett, Bilder, Tilgjengelighet & Vilkår",
    priv_s8_badge: "Åndsverkloven & WCAG",
    priv_s8_li1_label: "Opphavsrett & varemerker (Åndsverkloven):",
    priv_s8_li1_text: "Originalt innhold, tekster, maler og grafikk produsert av UiA Case Club er beskyttet etter åndsverkloven. Navn og logoer tilhørende Universitetet i Agder og samarbeidende bedrifter tilhører respektive rettighetshavere.",
    priv_s8_li2_label: "Bilder & retten til eget bilde (Åndsverkloven § 104):",
    priv_s8_li2_text: "Portretter og bilder fra samlinger publiseres kun med samtykke eller som lovlige situasjonsbilder fra åpne arrangementer. Ønsker du et bilde av deg selv fjernet, send e-post til uiacaseclub@gmail.com så fjerner vi det raskt.",
    priv_s8_li3_label: "Universell utforming (Likestillings- og diskrimineringsloven §§ 17–18):",
    priv_s8_li3_text: "Nettsiden er utviklet med fokus på tilgjengelighet, inkludert tastaturnavigasjon, høy kontrast i lys og mørk modus, justerbar tekststørrelse, semantisk HTML og støtte for redusert bevegelse. Meld gjerne fra til uiacaseclub@gmail.com hvis du opplever barrierer.",
    priv_s8_li4_label: "Vilkår & eksterne lenker:",
    priv_s8_li4_text: "Medlemskap og deltakelse er gratis og uforpliktende for UiA-studenter; program og datoer publiseres med forbehold om endringer. Nettsiden lenker til eksterne plattformer (Instagram, LinkedIn, Google), og UiA Case Club er ikke ansvarlig for tredjeparters innhold eller personvernpraksis.",

    // Join Us Modal
    join_modal_title: "Bli med i UiA Case Club",
    join_modal_lead: "Åpent for alle studenter ved UiA. Fyll ut feltene under for å bli med.",
    join_label_name: "Fullt navn",
    join_ph_name: "F.eks. Sara Johansen",
    join_label_email: "E-post (den du ønsker å motta informasjon på)",
    join_ph_email: "F.eks. student@uia.no",
    join_label_study: "Studieprogram og årstrinn",
    join_ph_study: "F.eks. Økonomi og administrasjon, 2. år",
    join_label_studentid: "Studentnummer",
    join_ph_studentid: "F.eks. 123456",
    join_optional_tag: "(Valgfritt)",
    join_label_phone: "Telefonnummer",
    join_ph_phone: "F.eks. +47 912 34 567",
    join_privacy_hint: "Informasjonen din behandles konfidensielt i henhold til vår personvernerklæring.",
    join_btn_submit: "Send innmelding",
    join_btn_submitting: "Sender innmelding...",
    join_success_title: "Velkommen til teamet!",
    join_success_lead: "Din påmelding er registrert. Vi gleder oss til å se deg på neste samling!",
    join_success_badge: "Campus Kristiansand • Aktive samlinger",
    join_btn_done: "Ferdig",
    toast_delivery_success: "✓ Påmelding levert! Velkommen til UiA Case Club"
  }
};

let currentLang = localStorage.getItem('uiacc_lang_v2') || 'no';

function initLanguageSwitcher() {
  const btnEn = document.getElementById('lang-btn-en');
  const btnNo = document.getElementById('lang-btn-no');
  const toggleBar = document.querySelector('.lang-toggle-bar');

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('uiacc_lang_v2', lang);
    document.documentElement.lang = lang;

    if (btnEn && btnNo) {
      if (lang === 'en') {
        btnEn.classList.add('active');
        btnEn.setAttribute('aria-pressed', 'true');
        btnNo.classList.remove('active');
        btnNo.setAttribute('aria-pressed', 'false');
        if (toggleBar) toggleBar.classList.remove('is-no');
      } else {
        btnNo.classList.add('active');
        btnNo.setAttribute('aria-pressed', 'true');
        btnEn.classList.remove('active');
        btnEn.setAttribute('aria-pressed', 'false');
        if (toggleBar) toggleBar.classList.add('is-no');
      }
    }

    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    if (window.__syncContactTopicPlaceholder) {
      window.__syncContactTopicPlaceholder();
    }

    if (window.__syncCertificateIntroLanguage) {
      window.__syncCertificateIntroLanguage();
    }

    if (window.__renderUpcomingEvents) {
      window.__renderUpcomingEvents();
    }

    if (window.__updateCaseNightBuilderPreview) {
      window.__updateCaseNightBuilderPreview();
    }

    document.querySelectorAll('.prev-board-item').forEach(item => {
      const toggleText = item.querySelector('.prev-board-toggle-text');
      if (toggleText) {
        const isOpen = item.classList.contains('is-open');
        toggleText.textContent = isOpen 
          ? (lang === 'no' ? 'Skjul' : 'Hide Board')
          : (lang === 'no' ? 'Vis styre' : 'Show Board');
      }
    });

    // Dynamically update document tab title based on active view and language
    updatePageTitle(currentSpaView, lang);

    setTimeout(updateAudienceGlider, 50);
    setTimeout(() => {
      if (window.__updateNavActiveGlider) window.__updateNavActiveGlider(false);
    }, 60);
  }

  // Set initial language from storage
  setLanguage(currentLang);

  if (btnEn) btnEn.addEventListener('click', () => setLanguage('en'));
  if (btnNo) btnNo.addEventListener('click', () => setLanguage('no'));
}

/* ==========================================================================
   2. Single Page Application (SPA) Router & Seamless Transitions
   ========================================================================== */
let currentSpaView = 'home';
let isSpaTransitioning = false;

const PAGE_TITLE_MAP = {
  en: {
    home: "UiA Case Club | Case Solving & Strategy at University of Agder",
    partners: "UiA Case Club | For Companies & Partners",
    "case-club": "UiA Case Club | Open Case Community at UiA",
    "case-teams": "UiA Case Teams | Competitive Case Track at UiA",
    about: "UiA Case Club | About & Case Method",
    board: "UiA Case Club | The Board",
    members: "UiA Case Club | Member Portal",
    privacy: "UiA Case Club | Privacy & Terms"
  },
  no: {
    home: "UiA Case Club | Caseløsning, strategi og caseklubb ved Universitetet i Agder (UiA)",
    partners: "UiA Case Club | For næringsliv & partnere",
    "case-club": "UiA Case Club | Åpen studentforening for caseløsning",
    "case-teams": "UiA Case Teams | Konkurransesatsing ved UiA",
    about: "UiA Case Club | Om oss & casemetoden",
    board: "UiA Case Club | Styret",
    members: "UiA Case Club | Medlemsportal",
    privacy: "UiA Case Club | Personvern & Vilkår"
  }
};

function updatePageTitle(viewKey, lang) {
  const titles = PAGE_TITLE_MAP[lang] || PAGE_TITLE_MAP.no;
  document.title = titles[viewKey] || titles.home;
}

function resolveViewName(rawHash) {
  if (!rawHash) return 'home';
  const clean = rawHash.replace(/^#\/?/, '').toLowerCase().trim();
  if (['home', 'hjem'].includes(clean)) return 'home';
  if (['partners', 'naeringsliv', 'bedrift', 'bedrifter', 'companies'].includes(clean)) return 'partners';
  if (['case-club', 'caseclub', 'uia-case-club'].includes(clean)) return 'case-club';
  if (['case-teams', 'caseteams', 'teams', 'uia-case-teams'].includes(clean)) return 'case-teams';
  if (['about', 'om-oss', 'om', 'omoss'].includes(clean)) return 'about';
  if (['board', 'styret', 'styre'].includes(clean)) return 'board';
  if (['members', 'for-medlemmer', 'medlemmer', 'medlem'].includes(clean)) return 'members';
  if (['privacy', 'personvern', 'vilkar', 'legal', 'compliance'].includes(clean)) return 'privacy';
  // Check if it's an anchor within the home view
  if (['what-we-do', 'schedule', 'audiences', 'faq', 'social', 'hero'].includes(clean)) {
    return { type: 'anchor', id: clean };
  }
  return 'home';
}

function updateNavActiveState(viewKey) {
  document.querySelectorAll('.nav-item, .mobile-item').forEach(link => {
    const target = (link.getAttribute('data-target') || (link.getAttribute('href') || '').replace(/^#\/?/, '')).toLowerCase();
    link.classList.remove('active');
    if (target === viewKey || (viewKey === 'home' && (target === '' || target === 'home'))) {
      link.classList.add('active');
    }
  });

  if (window.__updateNavActiveGlider) {
    window.__updateNavActiveGlider(true);
  }
}

function triggerViewReveals(viewEl) {
  if (!viewEl) return;
  const reveals = viewEl.querySelectorAll('.reveal');
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 80) {
      el.classList.add('is-visible');
    }
  });
  initSlowLoadScroll();
}

function switchToSpaView(targetKey, pushToHistory = true) {
  const resolved = resolveViewName(targetKey);

  // Handle intra-page anchor (e.g., #schedule or #faq)
  if (typeof resolved === 'object' && resolved.type === 'anchor') {
    if (currentSpaView !== 'home') {
      switchToSpaView('home', false);
      setTimeout(() => {
        const anchorEl = document.getElementById(resolved.id);
        if (anchorEl) anchorEl.scrollIntoView({ behavior: 'smooth' });
      }, 220);
    } else {
      const anchorEl = document.getElementById(resolved.id);
      if (anchorEl) anchorEl.scrollIntoView({ behavior: 'smooth' });
    }
    return;
  }

  const viewKey = resolved;
  const currentViewEl = document.getElementById(`view-${currentSpaView}`);
  const nextViewEl = document.getElementById(`view-${viewKey}`);

  if (!nextViewEl) return;

  if (viewKey === currentSpaView && nextViewEl.classList.contains('is-active')) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (isSpaTransitioning) return;
  isSpaTransitioning = true;

  // Immediate visual feedback in navigation
  updateNavActiveState(viewKey);
  updatePageTitle(viewKey, currentLang);

  if (pushToHistory) {
    const nextUrl = viewKey === 'home' ? (window.location.pathname || '#home') : `#${viewKey}`;
    history.pushState({ view: viewKey }, '', nextUrl);
  }

  // Gracefully transition out current view
  if (currentViewEl) {
    currentViewEl.classList.remove('is-active');
    currentViewEl.classList.add('is-exiting');
  }

  // Smooth switch midpoint
  setTimeout(() => {
    if (currentViewEl) {
      currentViewEl.classList.remove('is-exiting');
      currentViewEl.hidden = true;
      currentViewEl.style.display = 'none';
    }

    nextViewEl.hidden = false;
    nextViewEl.style.display = 'block';
    void nextViewEl.offsetWidth; // Force layout reflow
    nextViewEl.classList.add('is-active');

    currentSpaView = viewKey;
    isSpaTransitioning = false;

    // Instant top position so new view starts at top
    window.scrollTo(0, 0);

    // Make elements in view visible
    triggerViewReveals(nextViewEl);

    // Refresh audience glider if switching to home
    if (viewKey === 'home') {
      setTimeout(updateAudienceGlider, 60);
    }
  }, 140);
}

function initSpaRouter() {
  // Global click delegator for SPA links
  document.addEventListener('click', (e) => {
    const targetLink = e.target.closest('a[href^="#"], a[data-target], button[data-target]');
    if (!targetLink) return;

    const href = targetLink.getAttribute('href') || '';
    const dataTarget = targetLink.getAttribute('data-target');

    // Allow in-page skip link to move focus directly to main landmark
    if (targetLink.classList.contains('skip-link')) return;

    // Skip links that double as modal triggers or empty anchors without data-target
    if (targetLink.classList.contains('btn-join-trigger')) return;
    if (href === '#' && !dataTarget) return;

    const targetKey = dataTarget || href.replace(/^#\/?/, '');
    if (!targetKey) return;

    // Smoothly close mobile navigation if open
    const mobileWrapper = document.getElementById('main-nav-wrapper');
    const mobileBackdrop = document.getElementById('mobile-nav-backdrop');
    const mobilePane = document.getElementById('mobile-expanded-pane');
    const mobileBtn = document.getElementById('mobile-nav-btn');
    if (mobileWrapper && mobileWrapper.classList.contains('is-expanded')) {
      mobileWrapper.classList.remove('is-expanded');
      if (mobileBackdrop) mobileBackdrop.classList.remove('is-open');
      if (mobilePane) mobilePane.setAttribute('aria-hidden', 'true');
      if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
    }

    e.preventDefault();
    switchToSpaView(targetKey, true);
  });

  // Browser Back / Forward buttons
  window.addEventListener('popstate', (e) => {
    const viewKey = (e.state && e.state.view) || resolveViewName(window.location.hash);
    switchToSpaView(viewKey, false);
  });

  window.addEventListener('hashchange', () => {
    const viewKey = resolveViewName(window.location.hash);
    if (viewKey !== currentSpaView) {
      switchToSpaView(viewKey, false);
    }
  });

  // Initial load routing
  const initialResolved = resolveViewName(window.location.hash);
  if (typeof initialResolved === 'string' && initialResolved !== 'home') {
    const homeView = document.getElementById('view-home');
    const initialViewEl = document.getElementById(`view-${initialResolved}`);
    if (homeView && initialViewEl) {
      homeView.classList.remove('is-active');
      homeView.hidden = true;
      homeView.style.display = 'none';
      initialViewEl.hidden = false;
      initialViewEl.style.display = 'block';
      initialViewEl.classList.add('is-active');
      currentSpaView = initialResolved;
      updateNavActiveState(initialResolved);
      updatePageTitle(initialResolved, currentLang);
      triggerViewReveals(initialViewEl);
    }
  } else {
    updateNavActiveState('home');
    updatePageTitle('home', currentLang);
    if (typeof initialResolved === 'object' && initialResolved.type === 'anchor') {
      setTimeout(() => {
        const anchorEl = document.getElementById(initialResolved.id);
        if (anchorEl) anchorEl.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  }
}

/* ==========================================================================
   2b. Liquid Active Glider & Mouse-Tracking Hover Capsule
   ========================================================================== */
function initNavbarGliders() {
  const navMenu = document.getElementById('nav-menu');
  const activePill = document.getElementById('nav-active-pill');
  const hoverPill = document.getElementById('nav-hover-pill');
  if (!navMenu || !activePill || !hoverPill) return;

  const navItems = navMenu.querySelectorAll('.nav-item');
  const getInset = (el) => Math.max(5, Math.round(parseFloat(getComputedStyle(el).paddingLeft) || 10) - 1);
  let lastActiveX = 0;
  let hasInitialized = false;

  function updateActiveGlider(animate = true) {
    const activeItem = navMenu.querySelector('.nav-item.active');
    if (!activeItem) {
      activePill.style.opacity = '0';
      return;
    }

    const inset = getInset(activeItem);
    const menuRect = navMenu.getBoundingClientRect();
    const itemRect = activeItem.getBoundingClientRect();
    const targetX = (itemRect.left - menuRect.left) + inset;
    const targetWidth = Math.max(16, itemRect.width - inset * 2);

    if (!hasInitialized || !animate) {
      hasInitialized = true;
      activePill.style.transition = 'none';
      activePill.style.transform = `translateX(${targetX}px)`;
      activePill.style.width = `${targetWidth}px`;
      activePill.style.opacity = '1';
      void activePill.offsetWidth; // flush styles
      activePill.style.transition = '';
      lastActiveX = targetX;
      return;
    }

    lastActiveX = targetX;

    activePill.style.opacity = '1';
    activePill.style.transform = `translateX(${targetX}px)`;
    activePill.style.width = `${targetWidth}px`;
  }

  // Smooth mouse-following underline
  navItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      const inset = getInset(item);
      const menuRect = navMenu.getBoundingClientRect();
      const itemRect = item.getBoundingClientRect();
      const targetX = (itemRect.left - menuRect.left) + inset;
      const targetWidth = Math.max(16, itemRect.width - inset * 2);

      hoverPill.style.transform = `translateX(${targetX}px)`;
      hoverPill.style.width = `${targetWidth}px`;
      hoverPill.style.opacity = item.classList.contains('active') ? '0' : '1';
    });
  });

  navMenu.addEventListener('mouseleave', () => {
    hoverPill.style.opacity = '0';
  });

  // Initial placement after layout is computed
  requestAnimationFrame(() => {
    updateActiveGlider(false);
  });

  window.addEventListener('resize', () => {
    updateActiveGlider(false);
  });

  window.__updateNavActiveGlider = updateActiveGlider;
}

/* ==========================================================================
   3. Pathways Glider & Edge Slide Switcher
   ========================================================================== */
function initAudienceEdgeSlideToggle() {
  const btnStudents = document.getElementById('btn-toggle-students');
  const btnCompanies = document.getElementById('btn-toggle-companies');
  const viewStudents = document.getElementById('view-students');
  const viewCompanies = document.getElementById('view-companies');
  const stage = document.getElementById('audience-content-stage');
  const heroPartnerBtn = document.getElementById('hero-partner-btn');

  if (!btnStudents || !btnCompanies || !viewStudents || !viewCompanies) return;

  let heightTimer = null;

  function animateStageHeight(nextView, applyClasses) {
    if (!stage) {
      applyClasses();
      return;
    }

    if (heightTimer) {
      clearTimeout(heightTimer);
      heightTimer = null;
    }

    stage.style.height = `${stage.getBoundingClientRect().height}px`;
    void stage.offsetHeight;

    applyClasses();

    nextView.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));

    const targetHeight = nextView.scrollHeight;
    stage.style.height = `${targetHeight}px`;

    heightTimer = setTimeout(() => {
      stage.style.height = '';
      heightTimer = null;
    }, 520);
  }

  updateAudienceGlider();
  window.addEventListener('resize', updateAudienceGlider);

  function switchToStudents() {
    if (btnStudents.classList.contains('active')) return;

    animateStageHeight(viewStudents, () => {
      btnStudents.classList.add('active');
      btnStudents.setAttribute('aria-selected', 'true');
      btnCompanies.classList.remove('active');
      btnCompanies.setAttribute('aria-selected', 'false');
      updateAudienceGlider();

      viewCompanies.classList.remove('is-active', 'is-off-left');
      viewCompanies.classList.add('is-off-right');

      viewStudents.classList.remove('is-off-left', 'is-off-right');
      viewStudents.classList.add('is-active');
    });
  }

  function switchToCompanies() {
    if (btnCompanies.classList.contains('active')) return;

    animateStageHeight(viewCompanies, () => {
      btnCompanies.classList.add('active');
      btnCompanies.setAttribute('aria-selected', 'true');
      btnStudents.classList.remove('active');
      btnStudents.setAttribute('aria-selected', 'false');
      updateAudienceGlider();

      viewStudents.classList.remove('is-active', 'is-off-right');
      viewStudents.classList.add('is-off-left');

      viewCompanies.classList.remove('is-off-left', 'is-off-right');
      viewCompanies.classList.add('is-active');
    });
  }

  btnStudents.addEventListener('click', switchToStudents);
  btnCompanies.addEventListener('click', switchToCompanies);

  if (heroPartnerBtn && heroPartnerBtn.getAttribute('href') === '#audiences') {
    heroPartnerBtn.addEventListener('click', () => {
      switchToCompanies();
    });
  }
}

function updateAudienceGlider() {
  const activeBtn = document.querySelector('.toggle-pill-btn.active');
  const glider = document.getElementById('audience-glider');
  const track = document.querySelector('.toggle-pill-track');

  if (!activeBtn || !glider || !track) return;

  const btnRect = activeBtn.getBoundingClientRect();
  const trackRect = track.getBoundingClientRect();

  const leftOffset = btnRect.left - trackRect.left;
  const width = btnRect.width;

  glider.style.width = `${width}px`;
  glider.style.transform = `translateX(${leftOffset - 4}px)`;
}

/* ==========================================================================
   4. Bottom Morphing Liquid Glass Mobile Navbar
   ========================================================================== */
function initMobileNavigation() {
  const wrapper = document.getElementById('main-nav-wrapper');
  const navGlass = document.getElementById('nav-glass');
  const toggleBtn = document.getElementById('mobile-nav-btn');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  const expandedPane = document.getElementById('mobile-expanded-pane');
  const brandLink = navGlass ? navGlass.querySelector('.brand-link') : null;
  const mobileItems = document.querySelectorAll('.mobile-expanded-pane .mobile-item, .mobile-expanded-pane .btn-mobile-cta');

  if (!toggleBtn || !wrapper) return;

  const isMobileViewport = () => window.matchMedia && window.matchMedia('(max-width: 768px)').matches;

  const expand = () => {
    wrapper.classList.add('is-expanded');
    if (backdrop) {
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
    }
    if (expandedPane) expandedPane.setAttribute('aria-hidden', 'false');
    toggleBtn.setAttribute('aria-expanded', 'true');
  };

  const collapse = () => {
    wrapper.classList.remove('is-expanded');
    if (backdrop) {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    if (expandedPane) expandedPane.setAttribute('aria-hidden', 'true');
    toggleBtn.setAttribute('aria-expanded', 'false');
  };

  const toggleMenu = () => {
    if (wrapper.classList.contains('is-expanded')) {
      collapse();
    } else {
      expand();
    }
  };

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  if (brandLink) {
    brandLink.addEventListener('click', () => {
      if (wrapper.classList.contains('is-expanded')) {
        collapse();
      }
    });
  }

  if (navGlass) {
    navGlass.addEventListener('click', (e) => {
      if (!isMobileViewport()) return;
      if (e.target.closest('.brand-link') || e.target.closest('#mobile-nav-btn') || e.target.closest('.mobile-expanded-pane')) {
        return;
      }
      e.stopPropagation();
      toggleMenu();
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', collapse);
  }

  mobileItems.forEach(item => {
    item.addEventListener('click', () => {
      collapse();
    });
  });

  document.addEventListener('click', (e) => {
    if (wrapper.classList.contains('is-expanded') && !wrapper.contains(e.target)) {
      collapse();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && wrapper.classList.contains('is-expanded')) {
      collapse();
    }
  });
}

/* ==========================================================================
   5. FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  const faqCards = document.querySelectorAll('.faq-card');

  faqCards.forEach(card => {
    const trigger = card.querySelector('.faq-trigger');
    const body = card.querySelector('.faq-body');

    if (!trigger || !body) return;

    trigger.addEventListener('click', () => {
      const isActive = card.classList.contains('active');

      faqCards.forEach(otherCard => {
        if (otherCard !== card && otherCard.classList.contains('active')) {
          otherCard.classList.remove('active');
          const otherTrigger = otherCard.querySelector('.faq-trigger');
          const otherBody = otherCard.querySelector('.faq-body');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
          if (otherBody) otherBody.style.maxHeight = null;
        }
      });

      if (isActive) {
        card.classList.remove('active');
        trigger.setAttribute('aria-expanded', 'false');
        body.style.maxHeight = null;
      } else {
        card.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
}

/* ==========================================================================
   5b. Previous Boards Expandable Accordion
   ========================================================================== */
function initPreviousBoardsAccordion() {
  const items = document.querySelectorAll('.prev-board-item');
  if (!items.length) return;

  items.forEach(item => {
    const header = item.querySelector('.prev-board-header');
    const content = item.querySelector('.prev-board-content');
    const toggleText = item.querySelector('.prev-board-toggle-text');

    if (!header || !content) return;

    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      if (isOpen) {
        item.classList.remove('is-open');
        header.setAttribute('aria-expanded', 'false');
        content.hidden = true;
        if (toggleText) {
          toggleText.textContent = currentLang === 'no' ? 'Vis styre' : 'Show Board';
        }
      } else {
        item.classList.add('is-open');
        header.setAttribute('aria-expanded', 'true');
        content.hidden = false;
        if (toggleText) {
          toggleText.textContent = currentLang === 'no' ? 'Skjul' : 'Hide Board';
        }
      }
    });
  });
}

/* ==========================================================================
   6. Morphing Contact Us Widget
   ========================================================================== */
function setModalBackgroundInert(isInert) {
  const selectors = [
    '#main-nav-wrapper',
    '#settings-widget',
    '#spa-views-wrapper',
    '.site-footer',
    '#contact-widget'
  ];
  selectors.forEach(sel => {
    const el = document.querySelector(sel);
    if (el && 'inert' in el) {
      el.inert = isInert;
    }
  });
}

function initMorphingContactWidget() {
  const widget = document.getElementById('contact-widget');
  const triggerBtn = document.getElementById('contact-trigger-btn');
  const closeBtn = document.getElementById('contact-close-btn');
  const form = document.getElementById('contact-quick-form');
  const successState = document.getElementById('contact-success-state');
  const sendAnotherBtn = document.getElementById('contact-send-another-btn');
  const doneCloseBtn = document.getElementById('contact-done-close-btn');
  const topicInput = document.getElementById('contact-topic');
  const topicChips = Array.from(document.querySelectorAll('#contact-topic-chips .topic-chip'));
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const emailStatus = document.getElementById('contact-email-status');
  const emailIcon = document.getElementById('contact-email-icon');
  const msgInput = document.getElementById('contact-msg');

  if (!widget || !triggerBtn) return;

  let activeTopicChip = null;

  const showFormState = () => {
    if (form) form.hidden = false;
    if (successState) successState.hidden = true;
  };

  const showSuccessState = () => {
    if (form) form.hidden = true;
    if (successState) successState.hidden = false;
  };

  const isEmailFormatValid = (raw) => {
    const val = raw.trim();
    if (!val || val.includes('..')) return false;
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(val)) return false;
    const [localPart, domainPart] = val.split('@');
    if (localPart.startsWith('.') || localPart.endsWith('.')) return false;
    const tld = domainPart.split('.').pop();
    return /^[a-zA-Z]{2,}$/.test(tld);
  };

  const hasIllegalEmailChars = (raw) => /[^a-zA-Z0-9._%+\-@]/.test(raw);

  const validateEmailInput = (showInvalid = false) => {
    if (!emailInput || !emailStatus || !emailIcon) return true;
    const raw = emailInput.value;
    const trimmed = raw.trim();

    emailInput.classList.remove('is-valid', 'is-invalid');
    emailStatus.classList.remove('is-valid', 'is-invalid');
    emailIcon.classList.remove('is-valid', 'is-invalid');

    if (!trimmed) {
      emailStatus.textContent = '';
      emailIcon.innerHTML = '';
      return false;
    }

    if (isEmailFormatValid(trimmed) && !hasIllegalEmailChars(trimmed)) {
      emailInput.classList.add('is-valid');
      emailStatus.classList.add('is-valid');
      emailIcon.classList.add('is-valid');
      emailStatus.textContent = currentLang === 'no' ? '✓ Gyldig e-post' : '✓ Valid email';
      emailIcon.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
      return true;
    }

    if (hasIllegalEmailChars(raw) || showInvalid) {
      emailInput.classList.add('is-invalid');
      emailStatus.classList.add('is-invalid');
      emailIcon.classList.add('is-invalid');
      emailStatus.textContent = hasIllegalEmailChars(raw)
        ? (currentLang === 'no' ? 'Ugyldige tegn' : 'Invalid characters')
        : (currentLang === 'no' ? 'Ugyldig e-post' : 'Invalid email');
      emailIcon.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>';
    } else {
      emailStatus.textContent = '';
      emailIcon.innerHTML = '';
    }
    return false;
  };

  const syncTopicPlaceholder = () => {
    const dict = I18N[currentLang] || I18N.en;
    if (topicInput) {
      if (activeTopicChip && !topicInput.value.trim()) {
        topicInput.setAttribute('placeholder', activeTopicChip.textContent.trim());
      } else {
        topicInput.setAttribute('placeholder', dict.contact_ph_topic || '');
      }
    }
    if (emailInput && emailInput.value.trim()) {
      validateEmailInput(emailInput.classList.contains('is-invalid'));
    }
  };

  window.__syncContactTopicPlaceholder = syncTopicPlaceholder;

  const selectTopicChip = (chip) => {
    const dict = I18N[currentLang] || I18N.en;
    const wasActive = chip && chip === activeTopicChip;

    topicChips.forEach(c => {
      c.classList.remove('is-active');
      c.setAttribute('aria-pressed', 'false');
    });

    if (!chip || wasActive) {
      activeTopicChip = null;
      if (topicInput) {
        topicInput.setAttribute('placeholder', dict.contact_ph_topic || '');
      }
      return;
    }

    activeTopicChip = chip;
    chip.classList.add('is-active');
    chip.setAttribute('aria-pressed', 'true');
    if (topicInput) {
      topicInput.value = '';
      topicInput.setAttribute('placeholder', chip.textContent.trim());
    }
  };

  topicChips.forEach(chip => {
    chip.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      selectTopicChip(chip);
    });
  });

  if (topicInput) {
    topicInput.addEventListener('input', () => {
      if (topicInput.value.length > 0 && activeTopicChip) {
        const dict = I18N[currentLang] || I18N.en;
        topicChips.forEach(c => {
          c.classList.remove('is-active');
          c.setAttribute('aria-pressed', 'false');
        });
        activeTopicChip = null;
        topicInput.setAttribute('placeholder', dict.contact_ph_topic || '');
      }
    });
  }

  if (emailInput) {
    emailInput.addEventListener('input', () => validateEmailInput(false));
    emailInput.addEventListener('blur', () => {
      if (emailInput.value.trim()) validateEmailInput(true);
    });
  }

  const autoResizeMessage = () => {
    if (!msgInput) return;
    msgInput.style.height = 'auto';
    const widgetMaxH = Math.min(720, window.innerHeight - 48);
    const nonTextareaH = Math.max(0, widget.scrollHeight - msgInput.scrollHeight);
    const availableForMsg = Math.max(88, Math.min(200, widgetMaxH - nonTextareaH - 12));
    if (msgInput.scrollHeight <= availableForMsg) {
      msgInput.style.height = `${msgInput.scrollHeight}px`;
      msgInput.style.overflowY = 'hidden';
    } else {
      msgInput.style.height = `${availableForMsg}px`;
      msgInput.style.overflowY = 'auto';
    }
  };

  if (msgInput) {
    msgInput.addEventListener('input', autoResizeMessage);
  }

  window.addEventListener('resize', () => {
    if (widget.classList.contains('is-expanded')) {
      autoResizeMessage();
    }
  }, { passive: true });

  const expand = (topicValue, prefillMessage = '') => {
    showFormState();
    widget.classList.add('is-expanded');
    triggerBtn.setAttribute('aria-expanded', 'true');
    const formCard = document.getElementById('contact-form-card');
    if (formCard) formCard.setAttribute('aria-hidden', 'false');

    if (topicValue && topicChips.length) {
      const matchingChip = topicChips.find(c => c.getAttribute('data-topic-value') === topicValue);
      if (matchingChip) {
        if (matchingChip !== activeTopicChip) {
          selectTopicChip(matchingChip);
        }
      } else if (topicInput) {
        selectTopicChip(null);
        topicInput.value = topicValue;
      }
    }

    if (prefillMessage && msgInput) {
      msgInput.value = prefillMessage;
    }

    autoResizeMessage();

    if (nameInput) {
      setTimeout(() => nameInput.focus(), 140);
    }
  };

  const collapse = (restoreFocus = false) => {
    widget.classList.remove('is-expanded');
    triggerBtn.setAttribute('aria-expanded', 'false');
    const formCard = document.getElementById('contact-form-card');
    if (formCard) formCard.setAttribute('aria-hidden', 'true');
    if (restoreFocus) {
      triggerBtn.focus();
    }
  };

  window.__openContactWidget = expand;

  document.addEventListener('click', (e) => {
    const bookTrigger = e.target.closest('[data-open-contact-topic]');
    if (bookTrigger) {
      e.preventDefault();
      e.stopPropagation();
      expand(bookTrigger.getAttribute('data-open-contact-topic'));
      return;
    }

    if (widget.classList.contains('is-expanded') && !widget.contains(e.target)) {
      collapse(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && widget.classList.contains('is-expanded')) {
      e.stopPropagation();
      collapse(true);
    }
  });

  triggerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    expand();
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      collapse(true);
    });
  }

  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showFormState();
      autoResizeMessage();
      if (nameInput) nameInput.focus();
    });
  }

  if (doneCloseBtn) {
    doneCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      collapse(true);
      setTimeout(showFormState, 260);
    });
  }

  if (form) {
    const openMailtoFallback = (name, email, topic, message) => {
      const targetEmail = CONTACT_FORM_CONFIG.fallbackEmail || 'uiacaseclub@gmail.com';
      const subject = encodeURIComponent(`UiA Case Club, [${topic}] from ${name}`);
      const body = encodeURIComponent(`Hi UiA Case Club team,\n\n${message}\n\nBest regards,\n${name}\nReply-to Email: ${email}`);
      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
      showToast(currentLang === 'no' ? 'Åpner e-postprogram som reserve...' : 'Opening your email client as fallback...');
      collapse(false);
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const honeyInput = form.querySelector('input[name="_honey"]');
      if (honeyInput && honeyInput.value) {
        return;
      }

      if (emailInput && !validateEmailInput(true)) {
        emailInput.focus();
        return;
      }

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const customTopic = topicInput ? topicInput.value.trim() : '';
      const topic = customTopic
        || (activeTopicChip ? activeTopicChip.textContent.trim() : '')
        || (currentLang === 'no' ? 'Generell henvendelse' : 'General Inquiry');
      const message = msgInput ? msgInput.value.trim() : '';

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg class="btn-spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-opacity="0.25"></circle>
            <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" stroke-linecap="round"></path>
          </svg>
          <span>${currentLang === 'no' ? 'Sender melding...' : 'Sending message...'}</span>
        `;
      }

      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timeoutId = controller ? setTimeout(() => controller.abort(), 8000) : null;

      try {
        const res = await fetch(CONTACT_FORM_CONFIG.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            _replyto: email,
            topic,
            _subject: `UiA Case Club, [${topic}] fra ${name}`,
            message,
            _template: 'table',
            _captcha: 'false'
          }),
          signal: controller ? controller.signal : undefined
        });

        if (timeoutId) clearTimeout(timeoutId);

        let payload = null;
        try {
          payload = await res.json();
        } catch (parseErr) {}

        const isOk = res.ok && (!payload || (payload.success !== 'false' && payload.success !== false));
        if (!isOk) {
          throw new Error(`HTTP ${res.status}`);
        }

        form.reset();
        selectTopicChip(null);
        if (emailInput) emailInput.classList.remove('is-valid', 'is-invalid');
        if (emailStatus) {
          emailStatus.classList.remove('is-valid', 'is-invalid');
          emailStatus.textContent = '';
        }
        if (emailIcon) {
          emailIcon.classList.remove('is-valid', 'is-invalid');
          emailIcon.innerHTML = '';
        }
        autoResizeMessage();
        showSuccessState();
        showToast(currentLang === 'no' ? '✓ Melding sendt til styret!' : '✓ Message sent to the board!');
        if (doneCloseBtn) {
          setTimeout(() => doneCloseBtn.focus(), 60);
        }
      } catch (err) {
        if (timeoutId) clearTimeout(timeoutId);
        openMailtoFallback(name, email, topic, message);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHtml;
        }
      }
    });
  }
}

/* ==========================================================================
   7. What is a Case Club Deep Dive Modal
   ========================================================================== */
function initWhatIsCaseModal() {
  const openBtns = document.querySelectorAll('#btn-open-case-modal, [data-open-case-modal]');
  const modal = document.getElementById('case-modal');
  const backdrop = document.getElementById('case-modal-backdrop');
  const closeBtn = document.getElementById('case-modal-close-btn');
  const bottomCloseBtn = document.getElementById('case-modal-bottom-close-btn');

  if (!openBtns.length || !modal || !backdrop) return;

  let lastFocusedElement = null;

  const openModal = (triggerEl) => {
    lastFocusedElement = triggerEl || document.activeElement;
    backdrop.classList.add('is-open');
    modal.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    modal.setAttribute('aria-hidden', 'false');
    setModalBackgroundInert(true);
    document.body.style.overflow = 'hidden';

    if (closeBtn) {
      setTimeout(() => closeBtn.focus(), 80);
    }
  };

  const closeModal = (restoreFocus = true) => {
    backdrop.classList.remove('is-open');
    modal.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    modal.setAttribute('aria-hidden', 'true');
    if (restoreFocus) {
      setModalBackgroundInert(false);
      document.body.style.overflow = '';
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
      lastFocusedElement = null;
    }
  };

  window.__closeWhatIsCaseModal = closeModal;

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(btn);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', () => closeModal(true));
  if (bottomCloseBtn) bottomCloseBtn.addEventListener('click', () => closeModal(true));
  backdrop.addEventListener('click', () => closeModal(true));

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      closeModal(true);
    } else if (e.key === 'Tab') {
      trapFocus(modal, e);
    }
  });
}

/* ==========================================================================
   8. Copy Email Utility & Toast
   ========================================================================== */
function initEmailCopyUtility() {
  document.querySelectorAll('#copy-email-btn, #modal-copy-email-btn, #cert-copy-email-btn, .btn-copy-email').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      copyToClipboard(CONTACT_FORM_CONFIG.fallbackEmail || 'uiacaseclub@gmail.com', btn);
    });
  });
}

async function copyToClipboard(text, triggerBtn) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.focus();
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }

    if (triggerBtn && !triggerBtn.classList.contains('is-copied')) {
      triggerBtn.classList.add('is-copied');
      const originalText = triggerBtn.textContent;
      triggerBtn.textContent = currentLang === 'no' ? '✓ Kopiert!' : '✓ Copied!';
      setTimeout(() => {
        triggerBtn.classList.remove('is-copied');
        triggerBtn.textContent = originalText;
      }, 1600);
    }

    showToast(currentLang === 'no' ? '✓ E-postadresse kopiert: ' + text : '✓ Email copied to clipboard: ' + text);
  } catch (e) {
    showToast('Email: ' + text);
  }
}

let toastTimer = null;
function showToast(msg, duration = 2600) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  if (toastTimer) {
    clearTimeout(toastTimer);
    toastTimer = null;
  }

  toast.textContent = msg;
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    toastTimer = null;
  }, duration);
}

/* ==========================================================================
   9. Snappy Slowload Scroll Appear Animations (Single Shared Observer)
   ========================================================================== */
let sharedRevealObserver = null;

function initSlowLoadScroll() {
  const elements = document.querySelectorAll('.reveal:not(.is-visible)');
  if (!elements.length) return;

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('is-visible'));
    return;
  }

  if (!sharedRevealObserver) {
    sharedRevealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '0px 0px -30px 0px'
    });
  }

  elements.forEach(el => sharedRevealObserver.observe(el));
}

/* ==========================================================================
   10. Dynamic Copyright Year
   ========================================================================== */
function initDynamicYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* ==========================================================================
   11. Settings Wheel & Morphing Display Toolbar (Theme & Text Size)
   ========================================================================== */
function initSettingsWidget() {
  const widget = document.getElementById('settings-widget');
  const wheelBtn = document.getElementById('settings-wheel-btn');
  const pane = document.getElementById('settings-toolbar-pane');

  const btnLight = document.getElementById('btn-theme-light');
  const btnDark = document.getElementById('btn-theme-dark');
  const themeTrack = document.getElementById('theme-pill-track');

  const btnSmall = document.getElementById('btn-size-small');
  const btnNormal = document.getElementById('btn-size-normal');
  const btnLarge = document.getElementById('btn-size-large');
  const sizeTrack = document.getElementById('size-pill-track');

  if (!widget || !wheelBtn) return;

  // 1. Theme State & Smooth Glitch-Free Switcher
  let savedTheme = localStorage.getItem('uiacc_theme') || 'light';
  applyTheme(savedTheme, false);

  function applyTheme(theme, animate = true) {
    if (animate) {
      document.documentElement.classList.add('theme-transitioning');
      setTimeout(() => {
        document.documentElement.classList.remove('theme-transitioning');
      }, 300);
    }

    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('uiacc_theme', theme);

    if (themeTrack) {
      if (theme === 'dark') {
        themeTrack.classList.add('is-dark');
      } else {
        themeTrack.classList.remove('is-dark');
      }
    }

    if (btnLight && btnDark) {
      if (theme === 'dark') {
        btnDark.classList.add('active');
        btnDark.setAttribute('aria-pressed', 'true');
        btnLight.classList.remove('active');
        btnLight.setAttribute('aria-pressed', 'false');
      } else {
        btnLight.classList.add('active');
        btnLight.setAttribute('aria-pressed', 'true');
        btnDark.classList.remove('active');
        btnDark.setAttribute('aria-pressed', 'false');
      }
    }
  }

  if (btnLight) {
    btnLight.addEventListener('click', (e) => {
      e.stopPropagation();
      applyTheme('light', true);
    });
  }

  if (btnDark) {
    btnDark.addEventListener('click', (e) => {
      e.stopPropagation();
      applyTheme('dark', true);
    });
  }

  // 2. Text Size State & Pure CSS Hardware Scaler
  let savedSize = localStorage.getItem('uiacc_text_size') || 'normal';
  applyTextSize(savedSize);

  function applyTextSize(size) {
    document.documentElement.setAttribute('data-text-size', size);
    localStorage.setItem('uiacc_text_size', size);

    if (sizeTrack) {
      sizeTrack.classList.remove('is-small', 'is-normal', 'is-large');
      sizeTrack.classList.add(`is-${size}`);
    }

    if (btnSmall && btnNormal && btnLarge) {
      [btnSmall, btnNormal, btnLarge].forEach(btn => btn.classList.remove('active'));
      if (size === 'small') btnSmall.classList.add('active');
      else if (size === 'large') btnLarge.classList.add('active');
      else btnNormal.classList.add('active');
    }
  }

  if (btnSmall) {
    btnSmall.addEventListener('click', (e) => {
      e.stopPropagation();
      applyTextSize('small');
    });
  }

  if (btnNormal) {
    btnNormal.addEventListener('click', (e) => {
      e.stopPropagation();
      applyTextSize('normal');
    });
  }

  if (btnLarge) {
    btnLarge.addEventListener('click', (e) => {
      e.stopPropagation();
      applyTextSize('large');
    });
  }

  // 3. Toggle Expanding Inline Toolbar (Expands leftward over EN/NO)
  wheelBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = widget.classList.contains('is-open');
    if (isOpen) {
      closeToolbar();
    } else {
      openToolbar();
    }
  });

  function openToolbar() {
    widget.classList.add('is-open');
    wheelBtn.setAttribute('aria-expanded', 'true');
    if (pane) pane.setAttribute('aria-hidden', 'false');
  }

  function closeToolbar() {
    widget.classList.remove('is-open');
    wheelBtn.setAttribute('aria-expanded', 'false');
    if (pane) pane.setAttribute('aria-hidden', 'true');
  }

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (widget.classList.contains('is-open') && !widget.contains(e.target)) {
      closeToolbar();
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && widget.classList.contains('is-open')) {
      closeToolbar();
      wheelBtn.focus();
    }
  });
}

/* ==========================================================================
   14. Join Us Interactive Modal (Embedded Google Form & Logo Animation)
   ========================================================================== */
function initJoinModal() {
  const backdrop = document.getElementById('join-modal-backdrop');
  const modal = document.getElementById('join-modal');
  const closeBtn = document.getElementById('join-modal-close-btn');
  const doneBtn = document.getElementById('join-done-btn');
  const form = document.getElementById('join-form');
  const paneForm = document.getElementById('join-pane-form');
  const paneSuccess = document.getElementById('join-pane-success');
  const submitBtn = document.getElementById('join-submit-btn');
  const triggerBtns = document.querySelectorAll('.btn-join-trigger');

  if (!modal || !backdrop) return;

  let lastFocusedElement = null;

  const openModal = () => {
    lastFocusedElement = document.activeElement;

    // Close deep-dive modal first if open without prematurely lifting inert
    const caseModal = document.getElementById('case-modal');
    if (caseModal && caseModal.classList.contains('is-open') && window.__closeWhatIsCaseModal) {
      window.__closeWhatIsCaseModal(false);
    }

    // Smoothly collapse mobile menu if open
    const navWrapper = document.getElementById('main-nav-wrapper');
    const mobileBackdrop = document.getElementById('mobile-nav-backdrop');
    const mobileBtn = document.getElementById('mobile-nav-btn');
    const expandedPane = document.getElementById('mobile-expanded-pane');
    if (navWrapper && navWrapper.classList.contains('is-expanded')) {
      navWrapper.classList.remove('is-expanded');
      if (mobileBackdrop) {
        mobileBackdrop.classList.remove('is-open');
        mobileBackdrop.setAttribute('aria-hidden', 'true');
      }
      if (expandedPane) expandedPane.setAttribute('aria-hidden', 'true');
      if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
    }

    backdrop.classList.add('is-open');
    modal.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    modal.setAttribute('aria-hidden', 'false');
    setModalBackgroundInert(true);
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      const firstInput = document.getElementById('join-name');
      if (firstInput && paneForm && paneForm.style.display !== 'none') {
        firstInput.focus();
      } else if (closeBtn) {
        closeBtn.focus();
      }
    }, 120);
  };

  const closeModal = () => {
    backdrop.classList.remove('is-open');
    modal.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    modal.setAttribute('aria-hidden', 'true');
    setModalBackgroundInert(false);
    document.body.style.overflow = '';

    if (lastFocusedElement && lastFocusedElement.closest && lastFocusedElement.closest('#case-modal')) {
      const caseOpenBtn = document.getElementById('btn-open-case-modal');
      if (caseOpenBtn) caseOpenBtn.focus();
    } else if (lastFocusedElement && document.contains(lastFocusedElement) && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;

    // Reset views after closing transition completes
    setTimeout(() => {
      if (paneForm && paneSuccess && paneSuccess.style.display !== 'none') {
        paneForm.style.display = '';
        paneSuccess.style.display = 'none';
        if (form) form.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          const dict = I18N[currentLang] || I18N.en;
          const btnText = submitBtn.querySelector('.btn-text');
          if (btnText) btnText.textContent = dict.join_btn_submit;
        }
      }
    }, 400);
  };

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openModal();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (doneBtn) doneBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'Tab') {
      trapFocus(modal, e);
    }
  });

  if (form) {
    form.addEventListener('submit', () => {
      const dict = I18N[currentLang] || I18N.en;
      if (submitBtn) {
        submitBtn.disabled = true;
        const btnText = submitBtn.querySelector('.btn-text');
        if (btnText) {
          btnText.innerHTML = `
            <svg class="btn-spinner" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="margin-right: 6px;">
              <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-opacity="0.25"></circle>
              <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" stroke-linecap="round"></path>
            </svg>
            <span>${dict.join_btn_submitting || (currentLang === 'no' ? 'Sender innmelding...' : 'Submitting...')}</span>
          `;
        }
      }

      // Extra insurance background fetch to ensure Google Forms gets the response
      try {
        const formData = new FormData(form);
        fetch(form.action, {
          method: 'POST',
          mode: 'no-cors',
          body: formData
        }).catch(() => {});
      } catch (err) {}

      // Transition to celebratory success screen
      setTimeout(() => {
        if (paneForm && paneSuccess) {
          paneForm.style.display = 'none';
          paneSuccess.style.display = 'block';

          // Restart animation on logo squares spinner
          const spinner = document.getElementById('logo-squares-spinner');
          if (spinner) {
            spinner.style.display = 'none';
            void spinner.offsetWidth; // Trigger reflow
            spinner.style.display = '';
          }

          // Trigger persistent bottom toast notification (stays 6 seconds)
          const toastMsg = dict.toast_delivery_success || (currentLang === 'no'
            ? '✓ Påmelding levert! Velkommen til UiA Case Club'
            : '✓ Delivery successful! Welcome to UiA Case Club');
          showToast(toastMsg, 6000);
        }
      }, 350);
    });
  }
}

/* ==========================================================================
   Certificate of Membership Dedicated Overlay Modal
   ========================================================================== */
function initCertificateModal() {
  const triggerBtn = document.getElementById('btn-open-cert-modal');
  const backdrop = document.getElementById('cert-modal-backdrop');
  const modal = document.getElementById('cert-modal');
  const closeBtn = document.getElementById('cert-modal-close-btn');
  const doneBtn = document.getElementById('cert-done-btn');
  const form = document.getElementById('cert-form');
  const paneForm = document.getElementById('cert-pane-form');
  const paneSuccess = document.getElementById('cert-pane-success');
  const submitBtn = document.getElementById('cert-submit-btn');
  const nameInput = document.getElementById('cert-name');
  const emailInput = document.getElementById('cert-email');
  const emailIcon = document.getElementById('cert-email-icon');
  const emailStatus = document.getElementById('cert-email-status');
  const studyInput = document.getElementById('cert-study');
  const studentIdInput = document.getElementById('cert-studentid');
  const msgInput = document.getElementById('cert-message');

  if (!triggerBtn || !modal || !backdrop) return;

  let lastFocusedElement = null;

  const isUntouchedIntro = (val) => {
    const trimmed = String(val || '').trim();
    const noDef = (I18N.no && I18N.no.cert_default_message) ? I18N.no.cert_default_message.trim() : '';
    const enDef = (I18N.en && I18N.en.cert_default_message) ? I18N.en.cert_default_message.trim() : '';
    return !trimmed || trimmed === noDef || trimmed === enDef;
  };

  const syncIntroMessageToLang = () => {
    if (!msgInput) return;
    const dict = I18N[currentLang] || I18N.no;
    if (isUntouchedIntro(msgInput.value) && dict.cert_default_message) {
      msgInput.value = dict.cert_default_message;
    }
  };

  window.__syncCertificateIntroLanguage = syncIntroMessageToLang;

  const checkValidEmail = (val) => {
    const trimmed = String(val || '').trim();
    if (!trimmed) return false;
    if (/\s/.test(trimmed)) return false;
    return /^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[a-zA-Z]{2,}$/.test(trimmed);
  };

  const validateEmailField = (forceShowError = false) => {
    if (!emailInput) return true;
    const val = emailInput.value.trim();

    if (!val) {
      emailInput.classList.remove('is-valid', 'is-invalid');
      if (emailIcon) {
        emailIcon.classList.remove('is-valid', 'is-invalid');
        emailIcon.innerHTML = '';
      }
      if (emailStatus) {
        emailStatus.classList.remove('is-valid', 'is-invalid');
        emailStatus.textContent = '';
      }
      return false;
    }

    const isValid = checkValidEmail(val);
    if (isValid) {
      emailInput.classList.add('is-valid');
      emailInput.classList.remove('is-invalid');
      if (emailIcon) {
        emailIcon.classList.add('is-valid');
        emailIcon.classList.remove('is-invalid');
        emailIcon.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
      }
      if (emailStatus) {
        emailStatus.classList.add('is-valid');
        emailStatus.classList.remove('is-invalid');
        emailStatus.textContent = currentLang === 'no' ? 'Gyldig e-postadresse' : 'Valid email address';
      }
      return true;
    }

    if (forceShowError || val.includes('@')) {
      emailInput.classList.add('is-invalid');
      emailInput.classList.remove('is-valid');
      if (emailIcon) {
        emailIcon.classList.add('is-invalid');
        emailIcon.classList.remove('is-valid');
        emailIcon.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
      }
      if (emailStatus) {
        emailStatus.classList.add('is-invalid');
        emailStatus.classList.remove('is-valid');
        emailStatus.textContent = currentLang === 'no'
          ? 'Oppgi en gyldig e-post (f.eks. student@uia.no)'
          : 'Enter a valid email (e.g. student@uia.no)';
      }
    } else {
      emailInput.classList.remove('is-valid', 'is-invalid');
      if (emailIcon) {
        emailIcon.classList.remove('is-valid', 'is-invalid');
        emailIcon.innerHTML = '';
      }
      if (emailStatus) {
        emailStatus.classList.remove('is-valid', 'is-invalid');
        emailStatus.textContent = '';
      }
    }
    return false;
  };

  if (emailInput) {
    emailInput.addEventListener('input', () => validateEmailField(false));
    emailInput.addEventListener('blur', () => {
      if (emailInput.value.trim()) validateEmailField(true);
    });
  }

  const openModal = () => {
    lastFocusedElement = document.activeElement;
    syncIntroMessageToLang();

    if (paneForm) paneForm.style.display = '';
    if (paneSuccess) paneSuccess.style.display = 'none';

    backdrop.classList.add('is-open');
    modal.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    modal.setAttribute('aria-hidden', 'false');
    setModalBackgroundInert(true);
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      if (nameInput) nameInput.focus();
      else if (closeBtn) closeBtn.focus();
    }, 120);
  };

  const closeModal = () => {
    backdrop.classList.remove('is-open');
    modal.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    modal.setAttribute('aria-hidden', 'true');
    setModalBackgroundInert(false);
    document.body.style.overflow = '';

    if (lastFocusedElement && document.contains(lastFocusedElement) && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;

    setTimeout(() => {
      if (paneForm && paneSuccess && paneSuccess.style.display !== 'none') {
        paneForm.style.display = '';
        paneSuccess.style.display = 'none';
        if (form) form.reset();
        if (emailInput) emailInput.classList.remove('is-valid', 'is-invalid');
        if (emailStatus) {
          emailStatus.classList.remove('is-valid', 'is-invalid');
          emailStatus.textContent = '';
        }
        if (emailIcon) {
          emailIcon.classList.remove('is-valid', 'is-invalid');
          emailIcon.innerHTML = '';
        }
        syncIntroMessageToLang();
        if (submitBtn) {
          submitBtn.disabled = false;
          const dict = I18N[currentLang] || I18N.no;
          submitBtn.innerHTML = `<span class="btn-text" data-i18n="cert_btn_submit">${dict.cert_btn_submit}</span>`;
        }
      }
    }, 300);
  };

  triggerBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (doneBtn) doneBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'Tab') {
      trapFocus(modal, e);
    }
  });

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const honey = form.querySelector('input[name="_honey"]');
      if (honey && honey.value) return;

      if (emailInput && !validateEmailField(true)) {
        emailInput.focus();
        return;
      }

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const study = studyInput ? studyInput.value.trim() : '';
      const studentId = studentIdInput ? studentIdInput.value.trim() : '';
      const intro = msgInput ? msgInput.value.trim() : '';

      const subjectText = currentLang === 'no'
        ? `UiA Case Club, Forespørsel om medlemsbevis fra ${name}`
        : `UiA Case Club, Certificate of Membership request from ${name}`;

      const formattedMessage = currentLang === 'no'
        ? `${intro}\n\nOpplysninger:\nFullt navn: ${name}\nE-post: ${email}\nStudieprogram & år: ${study}${studentId ? `\nStudentnummer: ${studentId}` : ''}`
        : `${intro}\n\nDetails:\nFull Name: ${name}\nEmail: ${email}\nStudy Program & Year: ${study}${studentId ? `\nStudent ID: ${studentId}` : ''}`;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg class="btn-spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-opacity="0.25"></circle>
            <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" stroke-linecap="round"></path>
          </svg>
          <span>${currentLang === 'no' ? 'Sender forespørsel...' : 'Sending request...'}</span>
        `;
      }

      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timeoutId = controller ? setTimeout(() => controller.abort(), 8000) : null;

      try {
        const res = await fetch(CONTACT_FORM_CONFIG.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            _replyto: email,
            study_program: study,
            student_id: studentId || '-',
            topic: currentLang === 'no' ? 'Medlemsbevis' : 'Certificate of Membership',
            _subject: subjectText,
            message: formattedMessage,
            _template: 'table',
            _captcha: 'false'
          }),
          signal: controller ? controller.signal : undefined
        });

        if (timeoutId) clearTimeout(timeoutId);

        let payload = null;
        try {
          payload = await res.json();
        } catch (parseErr) {}

        const isOk = res.ok && (!payload || (payload.success !== 'false' && payload.success !== false));
        if (!isOk) {
          throw new Error(`HTTP ${res.status}`);
        }

        if (paneForm) paneForm.style.display = 'none';
        if (paneSuccess) paneSuccess.style.display = 'block';
        showToast(currentLang === 'no' ? '✓ Forespørsel sendt til styret!' : '✓ Request sent to the board!');
        if (doneBtn) {
          setTimeout(() => doneBtn.focus(), 60);
        }
      } catch (err) {
        if (timeoutId) clearTimeout(timeoutId);
        const targetEmail = CONTACT_FORM_CONFIG.fallbackEmail || 'uiacaseclub@gmail.com';
        const mailSubject = encodeURIComponent(subjectText);
        const mailBody = encodeURIComponent(formattedMessage);
        window.location.href = `mailto:${targetEmail}?subject=${mailSubject}&body=${mailBody}`;
        showToast(currentLang === 'no' ? 'Åpner e-postprogram som reserve...' : 'Opening your email client as fallback...');
        closeModal();
      } finally {
        if (submitBtn && paneSuccess && paneSuccess.style.display === 'none') {
          submitBtn.disabled = false;
          const dict = I18N[currentLang] || I18N.no;
          submitBtn.innerHTML = `<span class="btn-text" data-i18n="cert_btn_submit">${dict.cert_btn_submit}</span>`;
        }
      }
    });
  }
}



/* ==========================================================================
   15. Board Google Sheet Sync (Upcoming Events & Dynamic Links)
   ========================================================================== */
const FALLBACK_UPCOMING_EVENTS = [
  {
    active: true,
    date: '',
    dateLabelNo: 'Kommer snart',
    dateLabelEn: 'Coming soon',
    time: '17:15',
    titleNo: 'Casekveld med Næringslivspartner',
    titleEn: 'Corporate Case Night',
    type: 'Bedriftskveld',
    partner: 'PwC / EY / BDO',
    location: 'UiA Kristiansand',
    descNo: 'Løs en reell forretningscase i team sammen med konsulenter fra næringslivet, etterfulgt av pizza og mingling.',
    descEn: 'Solve a real business challenge in teams alongside industry consultants, followed by pizza and networking.',
    registerUrl: '',
    featured: true
  },
  {
    active: true,
    date: '',
    dateLabelNo: 'Kommer snart',
    dateLabelEn: 'Coming soon',
    time: '16:15',
    titleNo: 'Intro-workshop i caseløsning',
    titleEn: 'Introductory Case Workshop',
    type: 'Workshop',
    partner: 'UiA Case Club',
    location: 'Campus Kristiansand',
    descNo: 'Lavterskel introduksjon til MECE-strukturering, tallestimering og slide-pitch for nye og nysgjerrige studenter.',
    descEn: 'Low-threshold introduction to MECE structuring, estimation, and pitching for new and curious students.',
    registerUrl: '',
    featured: false
  },
  {
    active: true,
    date: '',
    dateLabelNo: 'Semesterhøydepunkt',
    dateLabelEn: 'Semester Highlight',
    time: '',
    titleNo: 'UiA Case Championship & Uttak',
    titleEn: 'UiA Case Championship & Qualifiers',
    type: 'Mesterskap',
    partner: 'UiA Case Club',
    location: 'UiA Kristiansand',
    descNo: 'Årlig mesterskap på campus og muligheten til å representere UiA i nasjonale og nordiske konkurranser.',
    descEn: 'Annual campus championship and the pathway to represent UiA at national and Nordic competitions.',
    registerUrl: '',
    featured: false
  }
];

function initBoardSheetSync() {
  const grids = Array.from(document.querySelectorAll('.upcoming-events-grid'));
  const partnerPdfBtn = document.getElementById('btn-partner-pdf');
  const driveLiveBox = document.getElementById('resource-drive-live');
  const drivePlaceholderBox = document.getElementById('resource-drive-placeholder');
  const driveIframe = document.getElementById('resource-drive-iframe');
  const driveOpenBtn = document.getElementById('btn-open-drive-folder');
  let currentEvents = FALLBACK_UPCOMING_EVENTS.slice();

  const extractDriveFolderId = (input) => {
    const s = String(input || '').trim();
    if (!s) return '';
    const match = s.match(/\/folders\/([a-zA-Z0-9_-]{10,})/) || s.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
    if (match) return match[1];
    if (/^[a-zA-Z0-9_-]{10,}$/.test(s)) return s;
    return '';
  };

  const activateDriveLibrary = (folderIdOrUrl) => {
    const id = extractDriveFolderId(folderIdOrUrl);
    if (!id || !driveLiveBox || !driveIframe) return;
    driveIframe.src = `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(id)}#list`;
    if (driveOpenBtn) {
      driveOpenBtn.href = `https://drive.google.com/drive/folders/${encodeURIComponent(id)}`;
    }
    driveLiveBox.hidden = false;
    if (drivePlaceholderBox) drivePlaceholderBox.hidden = true;
  };

  const escapeIcsText = (txt) => String(txt || '')
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');

  const downloadEventIcs = (ev) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(ev.date || '')) return;
    const dateDigits = ev.date.replace(/-/g, '');
    const timeMatch = String(ev.time || '').match(/^(\d{1,2}):(\d{2})/);
    const startH = timeMatch ? Math.min(23, Math.max(0, parseInt(timeMatch[1], 10))) : 17;
    const startM = timeMatch ? Math.min(59, Math.max(0, parseInt(timeMatch[2], 10))) : 15;
    const endH = (startH + 2) % 24;
    const endDateDigits = (startH + 2) >= 24
      ? (() => {
          const [y, m, d] = ev.date.split('-').map(Number);
          const next = new Date(y, m - 1, d + 1);
          return `${next.getFullYear()}${String(next.getMonth() + 1).padStart(2, '0')}${String(next.getDate()).padStart(2, '0')}`;
        })()
      : dateDigits;
    const hhmm = (h, m) => `${String(h).padStart(2, '0')}${String(m).padStart(2, '0')}00`;
    const dtStart = `${dateDigits}T${hhmm(startH, startM)}`;
    const dtEnd = `${endDateDigits}T${hhmm(endH, startM)}`;
    const nowStamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
    const summary = currentLang === 'no' ? (ev.titleNo || ev.titleEn || 'UiA Case Club') : (ev.titleEn || ev.titleNo || 'UiA Case Club');
    const desc = currentLang === 'no' ? (ev.descNo || ev.descEn || '') : (ev.descEn || ev.descNo || '');
    const uidSlug = summary.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'event';

    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//UiA Case Club//Website//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${dateDigits}-${uidSlug}@uiacaseclub.no`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:${escapeIcsText(summary)}`,
      desc ? `DESCRIPTION:${escapeIcsText(desc)}` : '',
      ev.location ? `LOCATION:${escapeIcsText(ev.location)}` : '',
      'END:VEVENT',
      'END:VCALENDAR'
    ].filter(Boolean);

    const blob = new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uiacaseclub-${uidSlug}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(currentLang === 'no' ? '✓ Kalenderfil (.ics) lastet ned' : '✓ Calendar file (.ics) downloaded');
  };

  const isSafeHttpsUrl = (url) => {
    if (!url || typeof url !== 'string') return false;
    try {
      const parsed = new URL(url.trim());
      return parsed.protocol === 'https:';
    } catch (e) {
      return false;
    }
  };

  const isTruthyCell = (val) => {
    const s = String(val == null ? '' : val).trim().toUpperCase();
    return s === 'JA' || s === 'YES' || s === 'TRUE' || s === '1' || s === 'X';
  };

  const isExplicitlyFalseCell = (val) => {
    const s = String(val == null ? '' : val).trim().toUpperCase();
    return s === 'NEI' || s === 'NO' || s === 'FALSE' || s === '0' || s === 'AV' || s === 'OFF';
  };

  const formatEventDate = (rawDate, fallbackLabelNo, fallbackLabelEn, lang) => {
    const str = String(rawDate || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(str)) {
      const [y, m, d] = str.split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      if (!Number.isNaN(dt.getTime())) {
        try {
          return new Intl.DateTimeFormat(lang === 'no' ? 'nb-NO' : 'en-US', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
          }).format(dt);
        } catch (err) {
          return str;
        }
      }
    }
    if (lang === 'no') return str || fallbackLabelNo || 'Kommer snart';
    return str || fallbackLabelEn || 'Coming soon';
  };

  const parseGvizResponse = (rawText) => {
    const start = rawText.indexOf('{');
    const end = rawText.lastIndexOf('}');
    if (start === -1 || end === -1 || end <= start) {
      throw new Error('Invalid gviz payload');
    }
    const json = JSON.parse(rawText.slice(start, end + 1));
    const table = json && json.table;
    if (!table || !Array.isArray(table.cols) || !Array.isArray(table.rows)) {
      return [];
    }

    const headers = table.cols.map((col, idx) => {
      const label = (col && (col.label || col.id) ? String(col.label || col.id) : `col_${idx}`).trim();
      return label;
    });

    return table.rows.map(row => {
      const obj = {};
      const cells = Array.isArray(row && row.c) ? row.c : [];
      headers.forEach((key, idx) => {
        const cell = cells[idx];
        let val = '';
        if (cell) {
          if (cell.f !== undefined && cell.f !== null && String(cell.f).trim() !== '') {
            val = String(cell.f).trim();
          } else if (cell.v !== undefined && cell.v !== null) {
            // Handle gviz Date(y,m,d) values cleanly
            const match = typeof cell.v === 'string' && cell.v.match(/^Date\((\d+),(\d+),(\d+)\)/);
            if (match) {
              const yyyy = match[1];
              const mm = String(Number(match[2]) + 1).padStart(2, '0');
              const dd = String(Number(match[3])).padStart(2, '0');
              val = `${yyyy}-${mm}-${dd}`;
            } else {
              val = String(cell.v).trim();
            }
          }
        }
        obj[key.toLowerCase()] = val;
      });
      return obj;
    });
  };

  const fetchSheetTab = async (sheetId, options = {}) => {
    const params = ['tqx=out:json'];
    if (options.gid !== undefined && options.gid !== '') {
      params.push(`gid=${encodeURIComponent(options.gid)}`);
    } else if (options.tabName) {
      params.push(`sheet=${encodeURIComponent(options.tabName)}`);
    }
    if (options.range) {
      params.push(`range=${encodeURIComponent(options.range)}`);
    }
    if (options.headers !== undefined) {
      params.push(`headers=${encodeURIComponent(options.headers)}`);
    }
    const url = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?${params.join('&')}`;
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 7000) : null;
    try {
      const res = await fetch(url, { method: 'GET', cache: 'no-cache', signal: controller ? controller.signal : undefined });
      if (timeoutId) clearTimeout(timeoutId);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const txt = await res.text();
      return parseGvizResponse(txt);
    } catch (err) {
      if (timeoutId) clearTimeout(timeoutId);
      throw err;
    }
  };

  const renderEvents = () => {
    if (!grids.length) return;
    const dict = I18N[currentLang] || I18N.en;
    const todayIso = new Date().toISOString().slice(0, 10);

    const visibleEvents = currentEvents
      .filter(ev => ev.active !== false)
      .filter(ev => !(/^\d{4}-\d{2}-\d{2}$/.test(ev.date)) || ev.date >= todayIso)
      .sort((a, b) => {
        if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
        const aIso = /^\d{4}-\d{2}-\d{2}$/.test(a.date);
        const bIso = /^\d{4}-\d{2}-\d{2}$/.test(b.date);
        if (aIso && bIso) return a.date.localeCompare(b.date);
        if (aIso !== bIso) return aIso ? -1 : 1;
        return 0;
      });

    const createEventCard = (ev) => {
      const card = document.createElement('article');
      card.className = ev.featured ? 'ios-card upcoming-event-card is-featured' : 'ios-card upcoming-event-card';

      const topRow = document.createElement('div');
      topRow.className = 'upcoming-event-top';

      const datePill = document.createElement('span');
      datePill.className = 'upcoming-date-pill';
      const dateStr = formatEventDate(ev.date, ev.dateLabelNo, ev.dateLabelEn, currentLang);
      datePill.textContent = ev.time ? `${dateStr} • ${ev.time}` : dateStr;
      topRow.appendChild(datePill);

      const typeLabel = ev.featured
        ? (ev.type || dict.upcoming_badge_featured || 'Highlight')
        : (ev.type || '');
      if (typeLabel) {
        const badge = document.createElement('span');
        badge.className = ev.featured ? 'upcoming-type-badge is-featured' : 'upcoming-type-badge';
        badge.textContent = typeLabel;
        topRow.appendChild(badge);
      }

      const title = document.createElement('h3');
      title.className = 'upcoming-event-title';
      title.textContent = currentLang === 'no'
        ? (ev.titleNo || ev.titleEn || 'Arrangement')
        : (ev.titleEn || ev.titleNo || 'Event');

      const desc = document.createElement('p');
      desc.className = 'upcoming-event-desc';
      desc.textContent = currentLang === 'no'
        ? (ev.descNo || ev.descEn || '')
        : (ev.descEn || ev.descNo || '');

      const meta = document.createElement('div');
      meta.className = 'upcoming-event-meta';
      const metaParts = [];
      if (ev.partner) metaParts.push(ev.partner);
      if (ev.location) metaParts.push(ev.location);
      meta.textContent = metaParts.join(' • ');

      const actions = document.createElement('div');
      actions.className = 'upcoming-event-actions';

      if (isSafeHttpsUrl(ev.registerUrl)) {
        const link = document.createElement('a');
        link.className = ev.featured ? 'btn btn-primary upcoming-event-btn' : 'btn btn-secondary upcoming-event-btn';
        link.href = ev.registerUrl.trim();
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = dict.upcoming_btn_register || 'Register';
        actions.appendChild(link);
      } else {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = ev.featured ? 'btn btn-primary upcoming-event-btn' : 'btn btn-secondary upcoming-event-btn';
        const topicName = currentLang === 'no' ? (ev.titleNo || ev.titleEn) : (ev.titleEn || ev.titleNo);
        btn.setAttribute('data-open-contact-topic', topicName || 'Event');
        btn.textContent = dict.upcoming_btn_interest || 'Ask / Sign Up';
        actions.appendChild(btn);
      }

      if (/^\d{4}-\d{2}-\d{2}$/.test(ev.date || '')) {
        const calBtn = document.createElement('button');
        calBtn.type = 'button';
        calBtn.className = 'btn btn-secondary upcoming-cal-btn';
        const calIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        calIcon.setAttribute('width', '14');
        calIcon.setAttribute('height', '14');
        calIcon.setAttribute('viewBox', '0 0 24 24');
        calIcon.setAttribute('fill', 'none');
        calIcon.setAttribute('stroke', 'currentColor');
        calIcon.setAttribute('stroke-width', '2.1');
        calIcon.setAttribute('stroke-linecap', 'round');
        calIcon.setAttribute('stroke-linejoin', 'round');
        calIcon.setAttribute('aria-hidden', 'true');
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', '3');
        rect.setAttribute('y', '4');
        rect.setAttribute('width', '18');
        rect.setAttribute('height', '18');
        rect.setAttribute('rx', '2');
        const l1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        l1.setAttribute('x1', '16'); l1.setAttribute('y1', '2'); l1.setAttribute('x2', '16'); l1.setAttribute('y2', '6');
        const l2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        l2.setAttribute('x1', '8'); l2.setAttribute('y1', '2'); l2.setAttribute('x2', '8'); l2.setAttribute('y2', '6');
        const l3 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        l3.setAttribute('x1', '3'); l3.setAttribute('y1', '10'); l3.setAttribute('x2', '21'); l3.setAttribute('y2', '10');
        calIcon.append(rect, l1, l2, l3);
        const calLabel = document.createElement('span');
        calLabel.textContent = dict.upcoming_btn_calendar || 'Add to Calendar';
        calBtn.append(calIcon, calLabel);
        calBtn.addEventListener('click', () => downloadEventIcs(ev));
        actions.appendChild(calBtn);
      }

      card.append(topRow, title, desc);
      if (metaParts.length) card.appendChild(meta);
      card.appendChild(actions);
      return card;
    };

    grids.forEach(grid => {
      grid.classList.toggle('is-single', visibleEvents.length === 1);
      grid.classList.toggle('is-pair', visibleEvents.length === 2);
      grid.replaceChildren();

      if (!visibleEvents.length) {
        const empty = document.createElement('p');
        empty.className = 'upcoming-empty-state';
        empty.textContent = dict.upcoming_empty || 'No upcoming events scheduled yet.';
        grid.appendChild(empty);
        return;
      }

      const fragment = document.createDocumentFragment();
      visibleEvents.forEach(ev => fragment.appendChild(createEventCard(ev)));
      grid.appendChild(fragment);
    });
  };

  window.__renderUpcomingEvents = renderEvents;

  const applySettings = (settingsRows) => {
    if (!Array.isArray(settingsRows)) return;
    const map = {};
    settingsRows.forEach(r => {
      const k = (r.nokkel || r['nøkkel'] || r.key || '').trim().toLowerCase();
      const v = (r.verdi || r.value || '').trim();
      if (k) map[k] = v;
    });
    if (!Object.keys(map).length) return;

    if (partnerPdfBtn && isSafeHttpsUrl(map.partner_pdf_url)) {
      partnerPdfBtn.href = map.partner_pdf_url;
      partnerPdfBtn.target = '_blank';
      partnerPdfBtn.rel = 'noopener noreferrer';
      partnerPdfBtn.dataset.pdfReady = 'true';
    }

    if (map.ressurs_mappe_url) {
      activateDriveLibrary(map.ressurs_mappe_url);
    }

    if (isSafeHttpsUrl(map.medlem_skjema_url)) {
      const joinForm = document.getElementById('join-form');
      if (joinForm) joinForm.action = map.medlem_skjema_url;
    }

    if (map.kontakt_epost && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(map.kontakt_epost)) {
      CONTACT_FORM_CONFIG.fallbackEmail = map.kontakt_epost;
      document.querySelectorAll('.direct-email-link').forEach(link => {
        link.href = `mailto:${map.kontakt_epost}`;
        const span = link.querySelector('span');
        if (span) span.textContent = map.kontakt_epost;
      });
    }
  };

  if (partnerPdfBtn) {
    partnerPdfBtn.addEventListener('click', (e) => {
      if (partnerPdfBtn.dataset.pdfReady === 'true' && isSafeHttpsUrl(partnerPdfBtn.href)) {
        return; // Let native target="_blank" link open the PDF
      }
      e.preventDefault();
      e.stopPropagation();
      if (window.__openContactWidget) {
        window.__openContactWidget(currentLang === 'no' ? 'Partnerpresentasjon (PDF)' : 'Partner Presentation (PDF)');
      }
      showToast(
        currentLang === 'no'
          ? 'Send forespørsel så sender vi fersk bedriftspresentasjon!'
          : 'Send a quick request and we will share our latest Partner PDF!'
      );
    });
  }

  // Activate Google Drive library immediately if configured in BOARD_DATA_CONFIG
  if (BOARD_DATA_CONFIG.driveFolderId) {
    activateDriveLibrary(BOARD_DATA_CONFIG.driveFolderId);
  }

  // Render initial fallback immediately (zero blank layout shift)
  renderEvents();

  if (!BOARD_DATA_CONFIG.sheetId) {
    return;
  }

  // Check local cache first
  try {
    const cachedRaw = localStorage.getItem(BOARD_DATA_CONFIG.cacheKey);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (cached && cached.sheetId === BOARD_DATA_CONFIG.sheetId && (Date.now() - cached.ts) < BOARD_DATA_CONFIG.cacheTtlMs) {
        if (Array.isArray(cached.events)) {
          currentEvents = cached.events;
          renderEvents();
        }
        if (Array.isArray(cached.settings)) {
          applySettings(cached.settings);
        }
        return;
      }
    }
  } catch (cacheErr) {}

  Promise.allSettled([
    fetchSheetTab(BOARD_DATA_CONFIG.sheetId, {
      gid: BOARD_DATA_CONFIG.eventsGid,
      range: BOARD_DATA_CONFIG.eventsRange,
      headers: BOARD_DATA_CONFIG.eventsHeaderRows
    }),
    fetchSheetTab(BOARD_DATA_CONFIG.sheetId, {
      tabName: BOARD_DATA_CONFIG.settingsTab
    })
  ]).then(([eventsRes, settingsRes]) => {
    let parsedEvents = null;
    let parsedSettings = null;

    if (eventsRes.status === 'fulfilled' && Array.isArray(eventsRes.value)) {
      const normalized = eventsRes.value
        .filter(r => !isExplicitlyFalseCell(r.aktiv || r.active))
        .filter(r => Boolean((r.tittel_no || r.title_no || r.tittel_en || r.title_en || '').trim()))
        .map(r => ({
          active: true,
          date: r.dato || r.date || '',
          time: r.klokkeslett || r.time || '',
          titleNo: r.tittel_no || r.title_no || '',
          titleEn: r.tittel_en || r.title_en || '',
          type: r.type || '',
          partner: r.partner || '',
          location: r.sted || r.location || '',
          descNo: r.beskrivelse_no || r.description_no || '',
          descEn: r.beskrivelse_en || r.description_en || '',
          registerUrl: r.paameldingslenke || r.påmeldingslenke || r.register_url || '',
          featured: isTruthyCell(r.fremhevet || r.featured)
        }));
      parsedEvents = normalized;
      currentEvents = normalized;
      renderEvents();
    }

    if (settingsRes.status === 'fulfilled' && Array.isArray(settingsRes.value)) {
      parsedSettings = settingsRes.value;
      applySettings(parsedSettings);
    }

    try {
      localStorage.setItem(BOARD_DATA_CONFIG.cacheKey, JSON.stringify({
        sheetId: BOARD_DATA_CONFIG.sheetId,
        ts: Date.now(),
        events: parsedEvents,
        settings: parsedSettings
      }));
    } catch (storageErr) {}
  });
}


/* ==========================================================================
   16. Interactive Case Night Configurator (#case-night-builder)
   ========================================================================== */
function initCaseNightBuilder() {
  const builder = document.getElementById('case-night-builder');
  const previewEl = document.getElementById('builder-preview-text');
  const applyBtn = document.getElementById('builder-open-contact-btn');
  if (!builder || !previewEl || !applyBtn) return;

  const state = {
    format: 'case_night',
    semester: 'autumn',
    size: '40–80',
    addons: new Set(['food', 'jury'])
  };

  const singleBtns = Array.from(builder.querySelectorAll('.builder-chip[data-builder-group]'));
  const addonBtns = Array.from(builder.querySelectorAll('.builder-chip[data-builder-addon]'));

  const buildTemplate = () => {
    const isNo = currentLang === 'no';
    const labels = isNo
      ? {
          format: {
            case_night: 'Casekveld (2–3 t)',
            workshop: 'Faglig Workshop',
            championship: 'Konkurranse & Mesterskapspartner'
          },
          semester: {
            autumn: 'høstsemesteret',
            spring: 'vårsemesteret',
            flexible: 'fleksibelt tidspunkt'
          },
          addons: {
            food: 'servering & mingling',
            jury: 'jury & casemateriale',
            recruiting: 'rekruttering / stand på campus'
          }
        }
      : {
          format: {
            case_night: 'Case Night (2–3 hrs)',
            workshop: 'Skill Workshop',
            championship: 'Championship & Competition Partner'
          },
          semester: {
            autumn: 'the Autumn semester',
            spring: 'the Spring semester',
            flexible: 'a flexible date'
          },
          addons: {
            food: 'food & networking',
            jury: 'jury & case materials',
            recruiting: 'campus recruiting / stand'
          }
        };

    const chosenFormat = labels.format[state.format] || labels.format.case_night;
    const chosenSemester = labels.semester[state.semester] || labels.semester.autumn;
    const chosenAddons = Array.from(state.addons).map(k => labels.addons[k]).filter(Boolean);

    if (isNo) {
      const addonLine = chosenAddons.length ? `Ønskede elementer: ${chosenAddons.join(', ')}.\n` : '';
      return `Hei! Vi ønsker å diskutere en ${chosenFormat} med UiA Case Club i ${chosenSemester} for ca. ${state.size} studenter.\n${addonLine}Ta gjerne kontakt for en kort 15-minutters prat om aktuelle datoer og opplegg.`;
    }
    const addonLine = chosenAddons.length ? `Included elements: ${chosenAddons.join(', ')}.\n` : '';
    return `Hi! We would love to discuss hosting a ${chosenFormat} with UiA Case Club during ${chosenSemester} for approx. ${state.size} students.\n${addonLine}Let us know a few slots for a quick 15-minute intro call to align on dates and setup.`;
  };

  const updatePreview = () => {
    previewEl.textContent = buildTemplate();
  };

  window.__updateCaseNightBuilderPreview = updatePreview;

  singleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.getAttribute('data-builder-group');
      const val = btn.getAttribute('data-builder-value');
      if (!group || !val) return;
      state[group] = val;
      singleBtns
        .filter(b => b.getAttribute('data-builder-group') === group)
        .forEach(b => {
          const active = b === btn;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      updatePreview();
    });
  });

  addonBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const addon = btn.getAttribute('data-builder-addon');
      if (!addon) return;
      if (state.addons.has(addon)) {
        state.addons.delete(addon);
        btn.classList.remove('is-selected');
        btn.setAttribute('aria-pressed', 'false');
      } else {
        state.addons.add(addon);
        btn.classList.add('is-selected');
        btn.setAttribute('aria-pressed', 'true');
      }
      updatePreview();
    });
  });

  applyBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const draft = buildTemplate();
    if (window.__openContactWidget) {
      window.__openContactWidget('Company Case Night / Collaboration', draft);
    }
    showToast(
      currentLang === 'no'
        ? '✓ Utkast klart i kontaktskjemaet'
        : '✓ Draft prepared in the contact form'
    );
  });

  updatePreview();
}


/* ==========================================================================
   17. Ultra-Lightweight Frontpage Branded Intro Loader
   ========================================================================== */
function initFrontpageIntro() {
  const loader = document.getElementById('site-intro-loader');
  if (!loader) return;

  if (document.documentElement.classList.contains('skip-intro')) {
    loader.remove();
    return;
  }

  let hasExited = false;
  let exitTimer = null;
  let cleanupTimer = null;
  let failsafeTimer = null;

  const removeListeners = () => {
    window.removeEventListener('wheel', triggerExit);
    window.removeEventListener('touchstart', triggerExit);
    window.removeEventListener('keydown', onKeySkip);
    loader.removeEventListener('click', triggerExit);
  };

  const triggerExit = () => {
    if (hasExited) return;
    hasExited = true;
    clearTimeout(exitTimer);
    clearTimeout(failsafeTimer);
    removeListeners();
    loader.classList.add('is-exiting');
    cleanupTimer = setTimeout(() => {
      if (loader.parentNode) loader.remove();
    }, 520);
  };

  const onKeySkip = (e) => {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
      triggerExit();
    }
  };

  loader.addEventListener('click', triggerExit, { passive: true });
  window.addEventListener('wheel', triggerExit, { passive: true, once: true });
  window.addEventListener('touchstart', triggerExit, { passive: true, once: true });
  window.addEventListener('keydown', onKeySkip);

  exitTimer = setTimeout(triggerExit, 1620);
  failsafeTimer = setTimeout(triggerExit, 2600);
}

/* ==========================================================================
   Inline Sliding Case Club Info Carousel
   ========================================================================== */
function initCaseClubCarousel() {
  const track = document.getElementById('case-carousel-track');
  const prevBtn = document.getElementById('carousel-prev-btn');
  const nextBtn = document.getElementById('carousel-next-btn');
  const dotsWrap = document.getElementById('case-carousel-dots');

  if (!track) return;
  const slides = Array.from(track.querySelectorAll('.case-carousel-slide'));
  const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll('.case-carousel-dot')) : [];
  if (!slides.length) return;

  let activeIdx = 0;
  let scrollRaf = null;

  const updateControls = (idx) => {
    activeIdx = Math.max(0, Math.min(slides.length - 1, idx));
    dots.forEach((dot, i) => {
      const isAct = i === activeIdx;
      dot.classList.toggle('is-active', isAct);
      dot.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    if (prevBtn) {
      prevBtn.disabled = track.scrollLeft <= 6;
    }
    if (nextBtn) {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      nextBtn.disabled = track.scrollLeft >= maxScroll - 6;
    }
  };

  const scrollToSlide = (idx) => {
    const targetIdx = Math.max(0, Math.min(slides.length - 1, idx));
    const slide = slides[targetIdx];
    if (!slide) return;
    const targetLeft = slide.offsetLeft - track.offsetLeft;
    track.scrollTo({ left: targetLeft, behavior: 'smooth' });
    updateControls(targetIdx);
  };

  const syncFromScroll = () => {
    scrollRaf = null;
    const trackLeft = track.scrollLeft + 24;
    let closestIdx = 0;
    let minDiff = Infinity;
    slides.forEach((slide, i) => {
      const diff = Math.abs((slide.offsetLeft - track.offsetLeft) - trackLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = i;
      }
    });
    updateControls(closestIdx);
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const step = slides[0] ? slides[0].offsetWidth + 16 : 360;
      const targetScroll = Math.max(0, track.scrollLeft - step);
      track.scrollTo({ left: targetScroll, behavior: 'smooth' });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const step = slides[0] ? slides[0].offsetWidth + 16 : 360;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const targetScroll = Math.min(maxScroll, track.scrollLeft + step);
      track.scrollTo({ left: targetScroll, behavior: 'smooth' });
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => scrollToSlide(i));
  });

  track.addEventListener('scroll', () => {
    if (!scrollRaf) {
      scrollRaf = window.requestAnimationFrame(syncFromScroll);
    }
  }, { passive: true });

  // Desktop mouse drag-to-slide support
  let isPointerDown = false;
  let startX = 0;
  let startScrollLeft = 0;
  let moved = false;

  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if (e.target.closest('a, button')) return;
    isPointerDown = true;
    moved = false;
    startX = e.clientX;
    startScrollLeft = track.scrollLeft;
    track.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!isPointerDown) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 4) moved = true;
    track.scrollLeft = startScrollLeft - dx;
  });

  window.addEventListener('pointerup', () => {
    if (!isPointerDown) return;
    isPointerDown = false;
    track.classList.remove('is-dragging');
    if (moved) {
      syncFromScroll();
    }
  });

  window.addEventListener('resize', () => updateControls(activeIdx), { passive: true });
  updateControls(0);
}
