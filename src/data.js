import profileImg from './assets/profile.jpg';

export const PERSONAL_INFO = {
  name: "Muhammed Shimaz AK",
  bio: "I’m a software developer in the UAE with 3+ years of professional experience. I take Flutter apps from first screen to store release, and build the admin tools and backends they run on.",
  email: "shimaz.abc.ms@gmail.com",
  phone: "+971 568995188",
  linkedin: "https://www.linkedin.com/in/muhammedshimaz",
  github: "https://github.com/Mshimaz",
  image: profileImg,
};

export const EXPERIENCE = [
  {
    company: "GoParty",
    role: "Software Developer",
    duration: "Jun 2026 to Present",
    location: "UAE",
    description: [
      "Built and released the GoParty Partner and Customer apps for iOS and Android with Flutter, using agentic AI workflows throughout development.",
      "Built an Angular admin portal with role-based access control for managing users, service listings, orders, leads, and WhatsApp and email campaigns.",
      "Designed the PostgreSQL schema in Supabase and wrote backend functions for app features and business workflows.",
      "Integrated the Meta WhatsApp API for one-time codes, event invitations, and marketing. Added AI chatbots for in-app support.",
      "Integrated Network International’s N-Genius payment gateway and Firebase Cloud Messaging for push notifications. Managed releases to Google Play and the App Store."
    ]
  },
  {
    company: "Thoughtplex",
    role: "Flutter and Backend Developer",
    duration: "Aug 2024 to Nov 2025",
    location: "Bangalore, Karnataka, India",
    description: [
      "Developed Flutter apps for iOS and Android, including WebRTC video calls, Elasticsearch search, and chat interfaces built with Riverpod.",
      "Built REST endpoints, authentication, asynchronous request handling, and real-time data pipelines with Firebase Cloud Functions. Used Dio interceptors to centralize token refresh and error handling.",
      "Profiled memory, CPU, and rendering with Xcode Instruments and Android Studio Profiler. Contributed to code reviews, architecture discussions, and mentoring.",
      "Managed GitHub Actions and Codemagic pipelines for automated builds, testing, and app store releases."
    ]
  },
  {
    company: "FeatsClub",
    role: "Software Engineer, Flutter and Backend",
    duration: "Oct 2023 to Jul 2024",
    location: "Bangalore, Karnataka, India",
    description: [
      "Designed, built, and shipped a full-stack Flutter platform for iOS and Android with Firebase, REST APIs, Firestore, push notifications, and payments.",
      "Used BLoC, Riverpod, and Clean Architecture, and worked with designers to turn Figma designs into responsive Flutter interfaces.",
      "Automated tests with Flutter Test, Appium, and WebdriverIO. Maintained a crash-free rate of 98% or higher, tracked with Firebase Crashlytics."
    ]
  },
  {
    company: "Freelance",
    role: "Flutter Developer",
    duration: "Jan 2021 to Sep 2023",
    location: "Remote",
    description: [
      "Delivered production Flutter apps for international clients using BLoC, Riverpod, REST APIs, Firebase Cloud Functions, and payment integrations.",
      "Built backend APIs and integrated MySQL, Firestore, and MongoDB. Managed releases to Google Play and the App Store."
    ]
  },
  {
    company: "ShareInfo",
    role: "Web Developer",
    duration: "Jul 2022 to Aug 2022",
    location: "Thalassery, Kerala, India",
    description: [
      "Developed user-friendly websites using WordPress.",
      "Optimized website performance and implemented SEO best practices."
    ]
  }
];

// Icons and screenshots are served from each app's public App Store listing.
// If a listing's screenshots are replaced, update the paths here.
const appStoreImage = (path, size) => `https://is1-ssl.mzstatic.com/image/thumb/${path}/${size}`;
const icon = (path) => appStoreImage(path, '256x256bb.jpg');
const screen = (path) => appStoreImage(path, '600x1300bb.jpg');

const phoneScreen = (path) => appStoreImage(path, '900x1950bb.jpg');

// Screens for the 3D phone in the hero.
// `crop` is where the app's own screen sits in the store image: [left, top, right, bottom], from 0 to 1.
// `fill` and `clean` remove a promotional pop-up. Both use [x, y, width, height, column] on the 512 by 1112
// phone screen and take their color from that column of the same row: `fill` covers the whole area,
// `clean` replaces only the light gray left by the pop-up's shadow.
// For a plain screenshot, leave all three out.
const GOPARTY_PARTNER_CROP = [.2166, .2880, .7826, .8580];

export const GOPARTY = {
  title: "GoParty",
  description: "An events marketplace for the UAE. Customers plan and book, vendors run their business, and one backend keeps both in step.",
  apps: [
    {
      title: "GoParty Customer",
      description: "Plan an event, book vendors, pay, and track the order.",
      icon: icon('Purple211/v4/92/94/b1/9294b1d7-60e3-e08f-a0d2-969e098ce0b1/AppIcon-1x_U007emarketing-0-11-0-85-220-0.png'),
      phoneScreens: [
        { name: "Categories", src: phoneScreen('PurpleSource211/v4/98/77/cc/9877ccd9-ae66-f47f-858d-2d14a5eab12f/goparty_screenshot_2.jpg'), crop: [.2053, .2734, .7938, .8625], fill: [[270, 84, 242, 32, 235], [270, 116, 220, 121, 76], [490, 116, 22, 121, 8]], clean: [[250, 80, 262, 36, 8], [272, 116, 218, 121, 76]] },
        { name: "Party plans", src: phoneScreen('PurpleSource211/v4/02/43/49/02434960-30b4-8d99-7825-4c1ca8f4999c/goparty_screenshot_3.jpg'), crop: [.2003, .2700, .7988, .8694], fill: [[165, 0, 347, 100, 160]], clean: [[165, 96, 225, 10, 8]] }
      ],
      screens: [
        { src: screen('PurpleSource211/v4/98/77/cc/9877ccd9-ae66-f47f-858d-2d14a5eab12f/goparty_screenshot_2.jpg'), alt: "GoParty Customer category screen, with party stages, bouncers, flowers and more" },
        { src: screen('PurpleSource221/v4/29/17/f9/2917f964-cd3e-255f-4ca9-0261055c7f7e/goparty_screenshot_1.jpg'), alt: "GoParty Customer home screen with event categories" }
      ],
      links: {
        appstore: "https://apps.apple.com/ae/app/goparty-customer/id6799999956",
        playstore: "https://play.google.com/store/apps/details?id=com.goparty.customer"
      }
    },
    {
      title: "GoParty Partner",
      description: "The vendor side: list packages, take bookings, and manage orders.",
      icon: icon('Purple211/v4/f1/89/39/f189398d-cf95-7f53-9896-eeaee48400ea/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png'),
      phoneScreens: [
        { name: "Dashboard", src: phoneScreen('PurpleSource221/v4/2e/cc/36/2ecc3604-d59e-3250-1dfc-80a3802e05fe/1_Grow_Your_Event_Business.png'), crop: GOPARTY_PARTNER_CROP, fill: [[258, 48, 254, 187, 8]], clean: [[190, 44, 322, 218, 8]] },
        { name: "Bookings", src: phoneScreen('PurpleSource211/v4/4e/5c/b6/4e5cb627-f688-267d-7d24-a79be12f3316/5_Smart_Calendar_and_Bookings.png'), crop: GOPARTY_PARTNER_CROP, fill: [[192, 48, 320, 170, 8], [226, 218, 286, 18, 8]], clean: [[90, 44, 422, 198, 8], [226, 236, 286, 20, 8]] }
      ],
      screens: [
        { src: screen('PurpleSource221/v4/2e/cc/36/2ecc3604-d59e-3250-1dfc-80a3802e05fe/1_Grow_Your_Event_Business.png'), alt: "GoParty Partner dashboard showing a vendor's earnings" },
        { src: screen('PurpleSource211/v4/43/eb/b4/43ebb4dd-e831-04fe-8543-849a3ff46543/2_Never_Miss_an_Order.png'), alt: "GoParty Partner order list" }
      ],
      links: {
        appstore: "https://apps.apple.com/ae/app/gopartyseller/id6798627121",
        playstore: "https://play.google.com/store/apps/details?id=goparty.seller"
      }
    }
  ],
  behind: [
    { name: "Admin portal", detail: "Angular, with role-based access for users, listings, orders, leads and campaigns" },
    { name: "Backend", detail: "PostgreSQL schema and backend functions in Supabase" },
    { name: "Payments", detail: "Network International’s N-Genius gateway" },
    { name: "Messaging", detail: "WhatsApp codes and invitations, push notifications, and AI chat support" }
  ]
};

export const APPS = [
  {
    title: "FeatsClub",
    theme: "feats",
    screenHeight: 1067,
    description: "A talent platform for people and the organizations that train them. I built and shipped it full stack, with payments and an automated release pipeline.",
    technologies: ["Flutter", "BLoC", "Riverpod", "Firebase", "REST APIs"],
    icon: icon('Purple211/v4/5c/ee/2d/5cee2d65-0309-dbb3-d3ef-6f46cd7a197b/AppIcon-Feats-0-0-1x_U007emarketing-0-11-0-85-220.png'),
    phoneScreens: [
      { name: "Community feed", src: phoneScreen('PurpleSource221/v4/e1/1d/fb/e11dfb12-4e66-908e-d058-ade36d6da885/98b7eee3-b063-491d-81f5-af576c3d98fc_ios-5.5-3.png'), crop: [.1995, .2572, .7638, .9500] },
      { name: "Skills", src: phoneScreen('PurpleSource211/v4/9e/c2/98/9ec29801-2ff3-d702-7ccc-d0fb9cb0ab61/7e235edc-0a7d-40e0-8c3c-7acaa892aed3_ios-5.5-5.png'), crop: [.1995, .2578, .7638, .9500] }
    ],
    screens: [
      { src: screen('PurpleSource221/v4/d0/f6/c6/d0f6c636-5f20-8ab6-ea3c-bcba7fcadccb/7f1740a2-f5ae-43e0-88b3-d2b40532da72_ios-5.5-1.png'), alt: "FeatsClub cohort screen for a football academy workshop" },
      { src: screen('PurpleSource211/v4/ca/dd/22/cadd22a4-6667-6ee1-e9fb-71e57a419581/ea7fd1e2-c988-4286-87d2-c40d3496e6b9_ios-5.5-2.png'), alt: "FeatsClub cohort screen for a swimming team" }
    ],
    links: {
      appstore: "https://apps.apple.com/us/app/featsclub/id6473748399",
      playstore: "https://play.google.com/store/apps/details?id=com.featsclub"
    }
  },
  {
    title: "Electromate Qatar",
    theme: "electro",
    description: "An electronics store for the Qatar market. I connected the Flutter storefront to its Node.js backend and made data access 50% faster.",
    technologies: ["Flutter", "Clean Architecture", "Node.js", "Firebase"],
    icon: icon('Purple211/v4/b1/6d/66/b16d66b0-a5d8-8f2c-0d44-adcd578da378/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png'),
    phoneScreens: [
      { name: "Home", src: phoneScreen('Purple211/v4/56/58/ce/5658ceb1-44be-badd-1d1f-7770792b3190/14abb910-3432-48b9-b5f1-2f5bcec08bc6_IMG_3968.png') },
      { name: "Product", src: phoneScreen('Purple221/v4/dc/16/88/dc1688b8-dafc-cda4-b754-38d89d02aed8/32958260-64fd-49ea-82d9-74759557da02_IMG_3971.png') }
    ],
    screens: [
      { src: screen('Purple211/v4/56/58/ce/5658ceb1-44be-badd-1d1f-7770792b3190/14abb910-3432-48b9-b5f1-2f5bcec08bc6_IMG_3968.png'), alt: "Electromate home screen with best-selling electronics" },
      { src: screen('Purple221/v4/dc/16/88/dc1688b8-dafc-cda4-b754-38d89d02aed8/32958260-64fd-49ea-82d9-74759557da02_IMG_3971.png'), alt: "Electromate product page for wireless earbuds" }
    ],
    links: {
      appstore: "https://apps.apple.com/in/app/electromate-qatar/id6443866721"
    }
  }
];

export const EXPERIMENTS = [
  { title: "Bus Speed Tracker", description: "A college project: bus ticketing with GPS speed monitoring, plus text extraction with Firebase ML Kit.", technologies: "Flutter, Google Maps API, Firestore" },
  { title: "Attendance System", description: "Takes attendance by recognizing faces.", technologies: "Python, OpenCV" }
];

export const SKILLS = [
  {
    category: "Mobile & Web",
    skills: ["Flutter", "Dart", "Angular", "React", "Responsive UI", "Custom widgets", "Figma to Flutter"]
  },
  {
    category: "State & Architecture",
    skills: ["BLoC / Cubit", "Riverpod", "Provider", "Clean Architecture", "MVVM", "SOLID"]
  },
  {
    category: "Backend & Data",
    skills: ["Supabase", "PostgreSQL schema design", "Backend functions", "Node.js", "MySQL", "MongoDB"]
  },
  {
    category: "Integrations",
    skills: ["REST APIs", "Dio", "Meta WhatsApp API", "Network International N-Genius", "AI chatbots", "WebRTC", "Elasticsearch"]
  },
  {
    category: "Firebase",
    skills: ["Authentication", "Firestore", "Cloud Messaging", "Analytics", "Crashlytics", "Cloud Functions", "Remote Config"]
  },
  {
    category: "Testing & Delivery",
    skills: ["Flutter Test", "Appium", "WebdriverIO", "TDD", "Git", "GitHub Actions", "Codemagic", "TestFlight", "App signing & store releases"]
  },
  {
    category: "Tools & Languages",
    skills: ["Agentic AI workflows", "Xcode Instruments", "Android Studio Profiler", "JavaScript", "Python", "HTML5", "CSS3"]
  }
];

export const EDUCATION = {
  degree: "Bachelor of Technology in Information Technology",
  university: "APJ Abdul Kalam Technological University",
  location: "Thalassery, Kerala, India",
  graduation: "Jul 2023"
};

export const LANGUAGES = [
  { name: "English", native: "English", lang: "en", proficiency: "Professional" },
  { name: "Malayalam", native: "മലയാളം", lang: "ml", proficiency: "Native" },
  { name: "Hindi", native: "हिन्दी", lang: "hi", proficiency: "Conversational" }
];
