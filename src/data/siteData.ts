export interface TutorialVideo {
  id: number;
  category: "Instructor" | "Learner";
  title: string;
  description: string;
  youtubeId: string;
}

export const siteConfig = {
  brandName: "Instructor4you",
  shortMark: "ÜÎ",
  email: "customercare@ui4you.com",
  // phone: "+447445533200",
  location: "United Kingdom",
  appStoreUrl: "https://apps.apple.com/us/app/instructor4you/id6795392988",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.solhut.instructor4u&pcampaignid=web_share&pli=1",
  socials: [
    { name: "Twitter", url: "https://x.com/instructor4you" },
    { name: "Facebook", url: "https://www.facebook.com/instructorforyou" },
    { name: "Instagram", url: "https://www.instagram.com/instructor4you/" },
    { name: "Youtube", url: "https://www.youtube.com/@Instructor4You" },
  ],
};

export const heroData = {
  badge: "Driving Lesson Marketplace",
  heading: "Connecting Learner Drivers & Driving Instructors",
  subheading:
    "Find local DVSA-registered driving instructors, book manual or automatic lessons in minutes, pay securely, and track your driving progress inside one app.",
  primaryCta: "Download App",
  secondaryCta: "Watch Tutorials",
};

// export const demoData = {
//   heading: "Demo",
//   description: "How to use this mobile app",
//   mainYoutubeId: "_utFc7F0zdU",
// };

export const tutorialVideos: TutorialVideo[] = [
  // ================= LEARNER VIDEOS (SEQUENCE) =================
  {
    id: 1,
    category: "Learner",
    title: "Learner Registration & First Booking",
    description:
      "Sign up, verify your mobile number via OTP, upload your driving licence, and search for your first lesson.",
    youtubeId: "F_XFxQw7p8U",
  },
  {
    id: 2,
    category: "Learner",
    title: "How to Update Your Learner Profile on the Instructor4You App",
    description:
      "Update your profile photo, payment methods, driving licence, and view past bookings and progress cards.",
    youtubeId: "6KYOJS7VkT4",
  },
  {
    id: 3,
    category: "Learner",
    title: "How to Book a Driving Lesson as a Learner on the Instructor4You App",
    description:
      "Select lesson type, gearbox, and duration, pay securely by card, and track your instructor arriving.",
    youtubeId: "_utFc7F0zdU",
  },
  {
    id: 4,
    category: "Learner",
    title: "How Learners Submit Lesson Feedback",
    description:
      "Quick guide showing how learners give their instructor a thumbs-up rating and leave detailed comments.",
    youtubeId: "J4nNmk08Big",
  },

  // ================= INSTRUCTOR VIDEOS (SEQUENCE) =================
  {
    id: 5,
    category: "Instructor",
    title: "Instructor Registration & Verification",
    description:
      "Register as an ADI/PDI instructor, upload badge, DBS, and insurance documents, and set hourly lesson rates.",
    youtubeId: "R0up_teO1xM",
  },
  {
    id: 6,
    category: "Instructor",
    title: "How to Manage Your Driving Instructor Profile on the Instructor4You App",
    description:
      "Manage personal details, vehicle info, documents, lesson pricing, bank details, and earnings history.",
    youtubeId: "NhTQHwl76FI",
  },
  {
    id: 7,
    category: "Instructor",
    title: "How Instructors Accept & Conduct Lessons",
    description:
      "Go online, accept incoming learner inquiries, navigate to the pickup location, and start or end lessons.",
    youtubeId: "csnFY6TVY4Q",
  },
  {
    id: 8,
    category: "Instructor",
    title: "Updating Progress Card & Feedback",
    description:
      "Evaluate learner driving skills on the digital Progress Card and submit ratings and comments after lessons.",
    youtubeId: "8yE2JLVV3-0",
  },
];

export interface BenefitPoint {
  label: string;
  text: string;
}

export const benefitsData = {
  heading: "Benefits of Instructor4You",
  subheading:
    "Designed to make driving tuition simpler, faster, and fairer for everyone in the industry.",
  instructors: {
    title: "Benefits for Driving Instructors",
    subtitle: "More Freedom. More Opportunities. More Students.",
    intro:
      "With the Instructor4You Mobile App, Approved Driving Instructors (ADIs) and Potential Driving Instructors (PDIs) can enjoy a smarter, simpler, and more flexible way to grow their driving business.",
    points: [
      { label: "Unlimited Opportunities", text: "Access unlimited work opportunities." },
      { label: "No Upfront Payments", text: "Enjoy a pre-paid working model." },
      { label: "Local Driving Jobs", text: "Connect with learners in your local area." },
      { label: "No Phone Calls Required", text: "Manage everything directly through the app." },
      { label: "No Website Needed", text: "No need to build or maintain your own website." },
      { label: "No Advertising Costs", text: "No need to spend money promoting your services." },
      { label: "No Advance Bookings", text: "Work without the pressure of advance scheduling." },
      { label: "No Diary Management", text: "Say goodbye to complicated diary maintenance." },
      { label: "No Area Restrictions", text: "Enjoy the freedom to work across different areas." },
    ] as BenefitPoint[],
    closingTitle: "A smart way to find business locally",
    closingTagline:
      "Instructor4You – A Simple, Flexible, and Convenient Solution for ADIs and PDIs.",
  },
  learners: {
    title: "Benefits for Learner Drivers",
    subtitle: "Learn to Drive. Your Way. On Your Schedule.",
    intro:
      "Instructor4You offers the quickest, easiest, and most convenient way to find and connect with driving instructors in your local area whenever you need a lesson.",
    points: [
      { label: "No Advance Booking", text: "Find an instructor whenever you're ready to learn." },
      { label: "No Phone Calls", text: "Find and arrange lessons directly through the app." },
      { label: "No Schedule Hassles", text: "No need to remember fixed lesson days or times." },
      {
        label: "No Dependence on One Instructor",
        text: "Enjoy the flexibility to choose from multiple instructors.",
      },
      {
        label: "Secure Online Payments",
        text: "No need to carry cash or worry about bank transfers.",
      },
      {
        label: "Pay Per Lesson",
        text: "No need to pay for a bulk package of lessons upfront.",
      },
      {
        label: "No Unnecessary Waiting",
        text: "Find available instructors when you need them.",
      },
      {
        label: "Fewer Cancellation Worries",
        text: "Enjoy greater flexibility if your instructor becomes unavailable.",
      },
      {
        label: "Get Your Full Lesson Time",
        text: "Make the most of the lesson time you've paid for.",
      },
      {
        label: "Pay with Confidence",
        text: "Your payment is handled securely, with payment released after your lesson is completed.",
      },
    ] as BenefitPoint[],
    closingTitle: "Driving Lessons Made Simple",
    closingTagline:
      "Instructor4You – Putting You in Control of Your Driving Lessons, Your Time, and Your Money.",
  },
  industry: {
    title: "Benefits for the Driving Industry",
    subtitle: "Connecting Instructors and Learners. Creating Better Opportunities.",
    paragraphs: [
      "Instructor4You is an innovative digital platform designed to connect driving instructors with learner drivers, making the process of finding, offering, and managing driving lessons easier than ever.",
      "Our mobile application aims to address the common challenges faced by both driving instructors and learner drivers through a simple, convenient, and reliable solution.",
      "For a small service fee, driving instructors gain access to unlimited business opportunities, while learner drivers can find and connect with available instructors in their area, whenever they need a lesson.",
    ],
    pointsHeading: "A smart way to take and deliver driving lessons anywhere anytime",
    points: [
      {
        label: "For Instructors",
        text: "More work opportunities without the hassle of traditional advertising and marketing.",
      },
      {
        label: "For Learners",
        text: "Easy access to local driving instructors whenever they need them.",
      },
      {
        label: "Greater Flexibility",
        text: "No unnecessary restrictions on when and where lessons can be arranged.",
      },
      {
        label: "One Connected Platform",
        text: "Bringing instructors and learners together through a single, easy-to-use mobile application.",
      },
      {
        label: "A Better Experience",
        text: "Making driving lessons more accessible, convenient, and straightforward for everyone.",
      },
    ] as BenefitPoint[],
    closingTitle: "Transforming the way driving lessons are booked in the UK",
    closingTagline:
      "Instructor4You – Networking platform for driving instructors and learner drivers.",
  },
};

export const mobileAppData = {
  heading: "Instructor4you Mobile Application",
  paragraphs: [
    "Instructor4you app makes it a lot more convenient to take driving lessons. Learners can check local instructor's availability whenever they are ready.",
    "Take your next driving lesson using instructor4you mobile app."
  ],
};

export const testimonialsData = [
  {
    name: "Sarah Jenkins",
    role: "Learner Driver, London",
    quote:
      "Booking my automatic lessons took less than two minutes. I could see my instructor arriving on the map and review my progress card right after.",
    avatar: "/images/avatar-1.jpg",
    rating: 5,
  },
  {
    name: "David Thompson",
    role: "Approved Driving Instructor (ADI)",
    quote:
      "Instructor4You keeps my schedule full without spending money on advertising. Pre-paid bookings and instant inquiries save me hours every week.",
    avatar: "/images/avatar-2.jpg",
    rating: 5,
  },
  {
    name: "Ayesha Patel",
    role: "Learner Driver, Manchester",
    quote:
      "No endless phone calls or waiting weeks for a reply. Everything from verification to secure card payment works smoothly in one place.",
    avatar: "/images/avatar-3.jpg",
    rating: 5,
  },
];