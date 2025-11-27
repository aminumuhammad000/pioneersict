export type Service = {
  id: string;
  title: string;
  desc: string;
  category: "Training" | "Business Center" | "Technology Solutions" | "Corporate Training";
  duration?: string;
  level?: "Beginner" | "Intermediate" | "Advanced";
  syllabus?: string[];
  requirements?: string[];
  pricing?: string;
  outcomes?: string[];
};

const services: Service[] = [
  {
    id: "computer-literacy",
    title: "Computer Literacy & Digital Skills",
    desc: "Gain essential digital skills and computer literacy to thrive in today’s tech-driven world.",
    category: "Training",
    duration: "1 month",
    level: "Beginner",
    syllabus: [
      "Basic computer operations",
      "Microsoft Office Suite",
      "Internet and email usage",
    ],
    requirements: ["No prior experience required"],
    outcomes: [
      "Confidently use computers for personal and professional tasks",
      "Prepare for advanced ICT courses",
    ],
    pricing: "₦20,000",
  },
  {
    id: "web-dev",
    title: "Web & Mobile App Development",
    desc: "Learn to build modern websites and mobile applications using HTML, CSS, JavaScript, React, and more.",
    category: "Training",
    duration: "3 months",
    level: "Beginner",
    syllabus: [
      "HTML, CSS, JavaScript basics",
      "React and modern frontend development",
      "Backend integration & database management",
      "Responsive design & deployment",
      "Mobile app fundamentals",
    ],
    requirements: ["Basic computer knowledge", "Willingness to learn and practice"],
    outcomes: [
      "Build and deploy websites and apps",
      "Freelance or apply for junior developer jobs",
    ],
    pricing: "₦50,000",
  },
  {
    id: "data-ai",
    title: "Data Science & Artificial Intelligence",
    desc: "Master data analysis, machine learning, and AI techniques to solve real-world problems.",
    category: "Training",
    duration: "4 months",
    level: "Intermediate",
    syllabus: [
      "Python programming for data science",
      "Data analysis & visualization",
      "Machine learning algorithms",
      "AI applications",
    ],
    requirements: ["Basic programming knowledge recommended"],
    outcomes: [
      "Analyze and interpret data",
      "Build AI-driven applications",
      "Enhance career opportunities in tech",
    ],
    pricing: "₦70,000",
  },
  {
    id: "graphic-design",
    title: "Graphic & UI/UX Design",
    desc: "Create stunning visuals and user-friendly digital interfaces using industry-standard tools.",
    category: "Training",
    duration: "2 months",
    level: "Beginner",
    syllabus: [
      "Design principles",
      "Adobe Photoshop & Illustrator",
      "UI/UX fundamentals",
      "Logo, brand & web design",
    ],
    requirements: ["Creativity", "Basic computer skills"],
    outcomes: [
      "Design professional graphics and interfaces",
      "Freelancing opportunities",
    ],
    pricing: "₦35,000",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity & Ethical Hacking",
    desc: "Learn to protect digital assets and understand ethical hacking principles.",
    category: "Training",
    duration: "3 months",
    level: "Intermediate",
    syllabus: [
      "Network security basics",
      "Penetration testing",
      "Ethical hacking methodologies",
      "Cybersecurity best practices",
    ],
    requirements: ["Basic IT knowledge"],
    outcomes: [
      "Secure systems and networks",
      "Apply ethical hacking in real-world scenarios",
    ],
    pricing: "₦60,000",
  },
  {
    id: "blockchain",
    title: "Blockchain & Web3 Technologies",
    desc: "Explore decentralized technologies, cryptocurrencies, and Web3 applications.",
    category: "Training",
    duration: "2 months",
    level: "Beginner",
    syllabus: [
      "Blockchain fundamentals",
      "Smart contracts",
      "Web3 development",
      "Cryptocurrency basics",
    ],
    requirements: ["Basic programming knowledge recommended"],
    outcomes: [
      "Develop simple blockchain applications",
      "Understand decentralized technologies",
    ],
    pricing: "₦65,000",
  },
  {
    id: "printing-services",
    title: "Printing & Business Center Services",
    desc: "High-quality printing, photocopying, scanning, typing, and online registration services.",
    category: "Business Center",
    outcomes: [
      "Access comprehensive business support services",
      "Handle document processing efficiently",
    ],
  },
  {
    id: "web-software-dev",
    title: "Web & Software Development",
    desc: "Custom website, mobile app, and software development for businesses and organizations.",
    category: "Technology Solutions",
    outcomes: [
      "Launch websites, apps, and software tailored to business needs",
      "Improve operational efficiency",
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing & Branding",
    desc: "Strategic online marketing, content creation, SEO, paid advertising, and brand positioning.",
    category: "Technology Solutions",
    outcomes: [
      "Grow business presence online",
      "Enhance brand recognition and engagement",
    ],
  },
  {
    id: "corporate-training",
    title: "Corporate & Government Training",
    desc: "Custom training programs for organizations, government agencies, and NGOs to boost productivity.",
    category: "Corporate Training",
    outcomes: [
      "Upskill employees for greater efficiency",
      "Implement ICT strategies and automation",
    ],
  },
];

export default services;
