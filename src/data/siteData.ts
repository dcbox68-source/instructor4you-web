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

export const demoData = {
  heading: "Demo",
  description: "How to use this mobile app",
  mainYoutubeId: "_utFc7F0zdU",
};

export const tutorialVideos: TutorialVideo[] = [
  {
    id: 1,
    category: "Instructor",
    title: "How to Manage Your Driving Instructor Profile on the Instructor4You App",
    description:
      "Manage personal details, vehicle info, documents, lesson pricing, bank details, and earnings history.",
    youtubeId: "NhTQHwl76FI",
  },
  {
    id: 2,
    category: "Instructor",
    title: "How Instructors Accept & Conduct Lessons",
    description:
      "Go online, accept incoming learner inquiries, navigate to the pickup location, and start or end lessons.",
    youtubeId: "csnFY6TVY4Q",
  },
  {
    id: 3,
    category: "Learner",
    title: "Learner Registration & First Booking",
    description:
      "Sign up, verify your mobile number via OTP, upload your driving licence, and search for your first lesson.",
    youtubeId: "F_XFxQw7p8U",
  },
  {
    id: 4,
    category: "Instructor",
    title: "Instructor Registration & Verification",
    description:
      "Register as an ADI/PDI instructor, upload badge, DBS, and insurance documents, and set hourly lesson rates.",
    youtubeId: "R0up_teO1xM",
  },
  {
    id: 5,
    category: "Instructor",
    title: "Updating Progress Card & Feedback",
    description:
      "Evaluate learner driving skills on the digital Progress Card and submit ratings and comments after lessons.",
    youtubeId: "8yE2JLVV3-0",
  },
  {
    id: 6,
    category: "Learner",
    title: "How to Update Your Learner Profile on the Instructor4You App",
    description:
      "Update your profile photo, payment methods, driving licence, and view past bookings and progress cards.",
    youtubeId: "6KYOJS7VkT4",
  },
  {
    id: 7,
    category: "Learner",
    title: "How Learners Submit Lesson Feedback",
    description:
      "Quick guide showing how learners give their instructor a thumbs-up rating and leave detailed comments.",
    youtubeId: "J4nNmk08Big",
  },
  {
    id: 8,
    category: "Learner",
    title: "How to Book a Driving Lesson as a Learner on the Instructor4You App",
    description:
      "Select lesson type, gearbox, and duration, pay securely by card, and track your instructor arriving.",
    youtubeId: "_utFc7F0zdU",
  },
];

export const benefitsData = {
  heading: "Benefits of Instructor4You",
  subheading:
    "Designed to make driving tuition simpler, faster, and fairer for everyone in the industry.",
  industry: {
    title: "Benefits of Business",
    description:
      "Our platform connects driving instructors and learners through one convenient digital marketplace. It creates new opportunities for instructors while making it easier for learners to find and book driving lessons.",
  },
  learners: {
    title: "Benefits to Learner Drivers",
    points: [
      "Book driving lessons easily through the mobile app.",
      "Choose from available local instructors.",
      "No unnecessary phone calls or waiting.",
      "No need to depend on one instructor.",
      "Secure payment system.",
      "Pay for lessons individually.",
      "Enjoy the full lesson time.",
      "Payment is released after lesson completion.",
    ],
  },
  instructors: {
    title: "Benefits to Driving Instructors",
    points: [
      "Unlimited opportunities to receive lesson requests.",
      "Pre-paid booking and payment system.",
      "Find learners in your local area.",
      "No need for your own website.",
      "No advertising expenses.",
      "No advance booking management.",
      "No complicated diary management.",
      "No unnecessary geographical restrictions.",
    ],
  },
};

export const mobileAppData = {
  heading: "Instructor4you Mobile Application",
  paragraphs: [
    "The Instructor4You mobile application makes driving lesson booking easier for learners and instructors. Learners can discover nearby instructors, choose automatic or manual vehicles, and confirm bookings in seconds.",
    "Instructors can receive instant lesson opportunities, view verified learner profiles, track pickup routes, and complete digital progress cards directly inside the app.",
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