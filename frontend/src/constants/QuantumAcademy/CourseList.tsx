import coursebanner from "../../assets/dashboard/course.svg";
import videoThumbnail from "../../assets/dashboard/Trailer.png";
export interface CourseDataType {
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  image: string;
  description: string;
  totalModules: number;
  completedModules: number;
  isLocked: boolean;
  unlockText?: string;
  actionText?: string;
}
export const courses: CourseDataType[] = [
  {
    title: "Property Fundamentals",
    level: "Beginner",
    image: coursebanner,
    description:
      "Learn the basics of property investment, market analysis, and financial planning.",
    totalModules: 10,
    completedModules: 3,
    isLocked: false,
    actionText: "Continue Learning",
  },
  {
    title: "Market Analysis",
    level: "Intermediate",
    image: coursebanner,
    description:
      "Advanced techniques for analyzing property markets and identifying opportunities.",
    totalModules: 12,
    completedModules: 0,
    isLocked: true,
    unlockText: "Complete Fundamentals To Unlock",
  },
  {
    title: "Portfolio Mastery",
    level: "Advanced",
    image: coursebanner,
    description:
      "Build and manage a diversified property portfolio for long-term wealth creation.",
    totalModules: 12,
    completedModules: 0,
    isLocked: true,
    unlockText: "Complete Market Analysis To Unlock",
  },
];

export interface LessonData {
  title: string;
  description: string;
  duration: string;
  moduleInfo: string;
  status: "completed" | "active";
  isCurrent: boolean;
  subtitle: string;
  videoThumbnail: string;
  authors: string[];
  rating: number;
  ratingCount: number;
  detail_description: string;
  videoUrl: string;
}

export const lessons: LessonData[] = [
  {
    title: "Cash Flow Analysis",
    description:
      "Learn how to calculate and optimize property cash flow for maximum returns.",
    duration: "25 mins",
    moduleInfo: "Module 3 of 10",
    status: "active",
    isCurrent: true,
    subtitle:
      "Lorem Ipsum is placeholder text commonly used in the design and publishing industries.",
    videoThumbnail: videoThumbnail, // Replace with actual path
    authors: ["Dianne Russell", "Kristin Watson"],
    rating: 4.8,
    ratingCount: 451444,
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", // Replace with actual video URL
    detail_description: `It gives you a huge self-satisfaction when you look at your work and say, "I made this!". I love that feeling after I'm done working on something. When I lean back in my chair, look at the final result with a smile, and have this little "spark joy" moment. It's especially satisfying when I know I just made $5,000.

I do! And that's why I got into this field. Not for the love of Web Design, which I do now. But for the LIFESTYLE! There are many ways one can achieve this lifestyle. This is my way. This is how I achieved a lifestyle I've been fantasizing about for five years. And I'm going to teach you the same. Often people think Web Design is complicated. That it needs some creative talent or knack for computers. Sure, a lot of people make it very complicated. People make the simplest things complicated. Like most subjects taught in the universities. But I don't like complicated. I like easy. I like life hacks. I like to take the shortest and simplest route to my destination. I haven't gone to an art school or have a computer science degree. I'm an outsider to this field who hacked himself into it, somehow ending up being a sought-after professional. That's how I'm going to teach you Web Design. So you're not demotivated on your way with needless complexity. So you enjoy the process because it's simple and fun. So you can become a Freelance Web Designer in no time.
`,
  },
  {
    title: "Risk Assessment",
    description:
      "Learn how to calculate and optimize property cash flow for maximum returns.",
    duration: "25 mins",
    moduleInfo: "Module 3 of 10",
    status: "completed",
    isCurrent: false,
    subtitle:
      "Lorem Ipsum is placeholder text commonly used in the design and publishing industries.",
    videoThumbnail: videoThumbnail, // Replace with actual path
    authors: ["Dianne Russell", "Kristin Watson"],
    rating: 4.8,
    ratingCount: 451444,
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    detail_description: `It gives you a huge self-satisfaction when you look at your work and say, "I made this!". I love that feeling after I'm done working on something. When I lean back in my chair, look at the final result with a smile, and have this little "spark joy" moment. It's especially satisfying when I know I just made $5,000.

I do! And that's why I got into this field. Not for the love of Web Design, which I do now. But for the LIFESTYLE! There are many ways one can achieve this lifestyle. This is my way. This is how I achieved a lifestyle I've been fantasizing about for five years. And I'm going to teach you the same. Often people think Web Design is complicated. That it needs some creative talent or knack for computers. Sure, a lot of people make it very complicated. People make the simplest things complicated. Like most subjects taught in the universities. But I don't like complicated. I like easy. I like life hacks. I like to take the shortest and simplest route to my destination. I haven't gone to an art school or have a computer science degree. I'm an outsider to this field who hacked himself into it, somehow ending up being a sought-after professional. That's how I'm going to teach you Web Design. So you're not demotivated on your way with needless complexity. So you enjoy the process because it's simple and fun. So you can become a Freelance Web Designer in no time.
`,
  },
  {
    title: "Risk Assessment",
    description:
      "Understanding and mitigating risks in property investment decisions.",
    duration: "25 mins",
    moduleInfo: "Module 3 of 10",
    status: "completed",
    isCurrent: false,
    subtitle:
      "Lorem Ipsum is placeholder text commonly used in the design and publishing industries.",
    videoThumbnail: videoThumbnail, // Replace with actual path
    authors: ["Dianne Russell", "Kristin Watson"],
    rating: 4.8,
    ratingCount: 451444,
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    detail_description: `It gives you a huge self-satisfaction when you look at your work and say, "I made this!". I love that feeling after I'm done working on something. When I lean back in my chair, look at the final result with a smile, and have this little "spark joy" moment. It's especially satisfying when I know I just made $5,000.

I do! And that's why I got into this field. Not for the love of Web Design, which I do now. But for the LIFESTYLE! There are many ways one can achieve this lifestyle. This is my way. This is how I achieved a lifestyle I've been fantasizing about for five years. And I'm going to teach you the same. Often people think Web Design is complicated. That it needs some creative talent or knack for computers. Sure, a lot of people make it very complicated. People make the simplest things complicated. Like most subjects taught in the universities. But I don't like complicated. I like easy. I like life hacks. I like to take the shortest and simplest route to my destination. I haven't gone to an art school or have a computer science degree. I'm an outsider to this field who hacked himself into it, somehow ending up being a sought-after professional. That's how I'm going to teach you Web Design. So you're not demotivated on your way with needless complexity. So you enjoy the process because it's simple and fun. So you can become a Freelance Web Designer in no time.
`,
  },
];
