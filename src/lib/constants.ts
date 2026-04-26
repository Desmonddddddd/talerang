import {
  GraduationCap,
  Briefcase,
  Trophy,
  BookOpen,
  Users,
  Building2,
  School,
  Star,
  TrendingUp,
  Heart,
  Target,
  Lightbulb,
  Award,
  type LucideIcon,
} from "lucide-react";

// ========================================
// Types
// ========================================

export interface Program {
  title: string;
  slug: string;
  tagline: string;
  audience: string;
  description: string;
  icon: LucideIcon;
  color: "amber" | "teal" | "navy";
  href: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  description: string;
  icon: LucideIcon;
  isDecimal?: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  type: "student" | "corporate" | "academic";
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface TimelineStage {
  title: string;
  duration: string;
  description: string;
  details: string[];
  icon: LucideIcon;
}

export interface PanelMember {
  name: string;
  designation: string;
}

export interface PanelCategory {
  title: string;
  description: string;
  color: "amber" | "teal" | "navy" | "slate";
  members: PanelMember[];
}

// ========================================
// Programs
// ========================================

export const programs: Program[] = [
  {
    title: "Future CEOs",
    slug: "future-ceos",
    tagline: "From campus to boardroom",
    audience: "College Students",
    description:
      "Our flagship 6-month work-readiness program combining Harvard-style training, real internships with 350+ corporate partners, and lifelong mentorship.",
    icon: Briefcase,
    color: "amber",
    href: "/programs/future-ceos",
  },
  {
    title: "Young Leaders Academy",
    slug: "young-leaders",
    tagline: "Earn while you learn",
    audience: "Graduates",
    description:
      "A post-graduate certificate program placing you at top companies on weekdays while building leadership skills with Harvard case studies on weekends.",
    icon: GraduationCap,
    color: "teal",
    href: "/programs/young-leaders",
  },
  {
    title: "Model Career Competition",
    slug: "model-career",
    tagline: "Boardroom simulation for future leaders",
    audience: "Grades 7–12",
    description:
      "A 2-day Harvard-style case study competition where students solve real business challenges in a corporate boardroom simulation.",
    icon: Trophy,
    color: "navy",
    href: "/programs/model-career",
  },
  {
    title: "Allrounders",
    slug: "allrounders",
    tagline: "School to college, seamlessly",
    audience: "Grades 7–12",
    description:
      "A year-long holistic development program preparing students for the transition from school to college with essential life and career skills.",
    icon: BookOpen,
    color: "amber",
    href: "/programs/allrounders",
  },
];

// ========================================
// Stats
// ========================================

export const stats: Stat[] = [
  {
    value: 500000,
    suffix: "+",
    label: "Direct Learners",
    description: "Students trained across programs",
    icon: Users,
  },
  {
    value: 400,
    suffix: "+",
    label: "Corporate Partners",
    description: "Leading companies hiring our graduates",
    icon: Building2,
  },
  {
    value: 100,
    suffix: "+",
    label: "Partner Colleges",
    description: "Institutions across India",
    icon: School,
  },
  {
    value: 99,
    suffix: "%",
    label: "Placement Rate",
    description: "Of our graduates get placed",
    icon: Target,
  },
  {
    value: 90,
    suffix: "%+",
    label: "Student Satisfaction",
    description: "Rate their experience positive",
    icon: Star,
  },
  {
    value: 53,
    suffix: "%",
    label: "Work-Readiness Increase",
    description: "Measured improvement in skills",
    icon: TrendingUp,
  },
];

// ========================================
// Testimonials
// ========================================

export const testimonials: Testimonial[] = [
  {
    quote:
      "Talerang helped me crack the interview at Deutsche Bank. The training, mock interviews, and mentorship gave me an edge that no college placement cell could.",
    name: "Meghna S.",
    role: "Analyst",
    company: "Deutsche Bank",
    type: "student",
  },
  {
    quote:
      "Being associated with Talerang has been one of the best decisions I've made. It shaped my career trajectory in ways I couldn't have imagined.",
    name: "Saloni Vichare",
    role: "Alumni",
    company: "St. Xavier's College, Mumbai",
    type: "student",
  },
  {
    quote:
      "Talerang is a finishing school for smart students. They bridge the gap that exists between academic knowledge and real-world application.",
    name: "Sambuddha Bhattacharya",
    role: "Founder & CEO",
    company: "Lemonade",
    type: "corporate",
  },
  {
    quote:
      "Talerang is a pioneer in identifying bright minds from undergrad educational institutes. Their students come prepared, professional, and ready to contribute from day one.",
    name: "Moonmoon Roy",
    role: "HR Leader",
    company: "Mahindra and Mahindra",
    type: "corporate",
  },
  {
    quote:
      "Congratulations on the impact Talerang is having on Indian education. The focus on non-academic skills is exactly what the country needs.",
    name: "Tarun Khanna",
    role: "Professor",
    company: "Harvard Business School",
    type: "academic",
  },
  {
    quote:
      "Talerang students are driven, motivated, and hardworking. Their structured approach to work-readiness training produces consistently high-quality candidates.",
    name: "Navneet Kaur",
    role: "HR Manager",
    company: "Harvard Business Publishing",
    type: "corporate",
  },
  {
    quote:
      "Before Talerang, I had no idea what a real corporate environment looked like. The case studies, mentorship, and internship completely transformed how I approach problems. I went from being unsure about my career to landing a role at Godrej within weeks of graduating.",
    name: "Arjun Mehta",
    role: "Management Trainee",
    company: "Godrej Industries",
    type: "student",
  },
  {
    quote:
      "The Model Career Competition opened my eyes to what business leadership actually means. Solving a real Starbucks case study at 16 gave me confidence I never thought I'd have. I'm now pursuing economics at St. Stephen's with a clear career vision.",
    name: "Isha Kapoor",
    role: "Student",
    company: "St. Stephen's College, Delhi",
    type: "student",
  },
  {
    quote:
      "We've hired over 30 Talerang graduates across our offices. The difference is visible from day one — they understand professional communication, teamwork, and accountability in a way most fresh graduates simply don't.",
    name: "Rajiv Menon",
    role: "VP, Human Resources",
    company: "Schindler Group",
    type: "corporate",
  },
  {
    quote:
      "Talerang's Young Leaders Academy gave me a dual advantage — I was earning at a top company on weekdays while building leadership skills on weekends. Within 18 months, I was promoted twice. No other program offers that combination.",
    name: "Priya Nair",
    role: "Senior Associate",
    company: "Aditya Birla Group",
    type: "student",
  },
  {
    quote:
      "As someone who has taught at multiple institutions across India, I can say that Talerang's curriculum is genuinely world-class. The Harvard case study methodology adapted for Indian students is both rigorous and deeply practical.",
    name: "Dr. Anand Sharma",
    role: "Professor of Management",
    company: "IIM Bangalore",
    type: "academic",
  },
  {
    quote:
      "I was a shy, introverted student who dreaded public speaking. After six months with Talerang, I presented a boardroom strategy to the CEO of my internship company. That moment changed everything for me — I knew I was ready for the real world.",
    name: "Riya Deshmukh",
    role: "Consultant",
    company: "Boston Consulting Group",
    type: "student",
  },
];

// ========================================
// Partners
// ========================================

export const corporatePartners = [
  "Deutsche Bank",
  "Mahindra & Mahindra",
  "Godrej",
  "Aditya Birla Group",
  "Schindler Group",
  "Harvard Business Publishing",
  "Teach For India",
  "Lemonade",
  "McKinsey & Company",
  "Boston Consulting Group",
];

export const mediaPartners = [
  "The Hindu",
  "India Today",
  "Times of India",
  "Economic Times",
  "New Indian Express",
  "Education Times",
];

// ========================================
// Team
// ========================================

export const team: TeamMember[] = [
  {
    name: "Shveta Raina",
    role: "Founder & CEO",
    bio: "Ex-McKinsey, Harvard Business School graduate, youngest Director at Teach For India. Harvard Horace Goldsmith Fellow, Brown University Magna Cum Laude.",
  },
  {
    name: "Sinhali Deshpande",
    role: "Head of Curriculum",
    bio: "Leads the development of Talerang's proprietary curriculum and Harvard case study methodology.",
  },
  {
    name: "Shameen Bajaj",
    role: "Head of Mentorship",
    bio: "Oversees the mentorship program connecting students with industry professionals across sectors.",
  },
  {
    name: "Sneha Gehani",
    role: "Chief Business Officer",
    bio: "Drives partnerships with 400+ corporate partners and expands Talerang's institutional presence.",
  },
  {
    name: "Naziya Barudwale",
    role: "Training & Operations Manager",
    bio: "Manages program operations and ensures seamless training delivery across all cohorts.",
  },
  {
    name: "Priya Maurya",
    role: "Business & Operations Manager",
    bio: "Coordinates business operations and supports institutional partnerships.",
  },
  {
    name: "Aditya Pulikal",
    role: "Business Associate",
    bio: "Supports business development initiatives and corporate partner engagement.",
  },
];

// ========================================
// Awards
// ========================================

export const awards = [
  {
    title: "Harvard Business School New Venture Competition",
    description: "Winner — recognized for innovation in education",
    year: "2014",
  },
  {
    title: "KStart by Kalaari Capital",
    description: "Finalist — selected among top EdTech startups",
    year: "2015",
  },
  {
    title: "Village Capital India Education Cohort",
    description: "Selected — Michael & Susan Dell Foundation",
    year: "2016",
  },
  {
    title: "DMA Woman Changemaker Social Innovation Award",
    description: "Awarded to founder Shveta Raina",
    year: "2022",
  },
  {
    title: "Women Entrepreneur of the Year",
    description: "Inbush World Summit recognition",
    year: "2018",
  },
  {
    title: "Economic Times Rising Women Leaders",
    description: "Featured as a rising woman leader in India",
    year: "2020",
  },
];

// ========================================
// FAQs
// ========================================

export const faqs: FAQ[] = [
  {
    question: "What is Talerang?",
    answer:
      "Talerang is India's leading work-readiness platform, founded in 2013 as a Harvard Business School research project. We bridge the gap between academic education and professional employment through hands-on training, mentorship, and real-world internship placements.",
  },
  {
    question: "Who can apply for the Future CEOs program?",
    answer:
      "The Future CEOs program is open to college students across India. Applications are reviewed on a rolling basis, and selected candidates go through interview rounds before enrollment.",
  },
  {
    question: "How does the placement process work?",
    answer:
      "After completing the training phase, students are matched with internship opportunities at our 400+ corporate partners based on their skill tracks and career interests. 99% of our graduates receive placement offers.",
  },
  {
    question: "What makes Talerang different from other programs?",
    answer:
      "Our unique methodology combines Harvard Business School case studies, personal mentorship from industry leaders, proprietary assessments, and real corporate internships — all in a single cohort-based program.",
  },
  {
    question: "Are the programs online or offline?",
    answer:
      "Most programs are delivered through live online cohorts, making them accessible to students across India. The Model Career Competition and select events are conducted in person.",
  },
  {
    question: "Is there financial aid available?",
    answer:
      "We believe in making work-readiness accessible. Contact us to learn about available scholarships and installment payment options for our programs.",
  },
  {
    question: "How can corporates partner with Talerang?",
    answer:
      "Corporates can partner with us for hiring trained, work-ready graduates, or for customized corporate training programs. Reach out via our contact form or email us at talerang@talerang.com.",
  },
  {
    question: "What is the Model Career Competition?",
    answer:
      "The MCC is a 2-day corporate boardroom simulation for students in grades 7-12. Participants solve real business case studies in committees like Finance, Marketing, and Operations, judged by industry experts.",
  },
];

// ========================================
// Future CEOs Stages
// ========================================

export const futureCEOStages: TimelineStage[] = [
  {
    title: "Training",
    duration: "Months 1–4",
    description: "Intensive competency and skill development",
    details: [
      "Harvard Business School case study methodology",
      "Industry mentor interactions and guest speakers",
      "Competency development (Months 1-2) and skill-based training (Months 3-4)",
      "Live simulations to identify your career track",
      "Group activities and team-based challenges",
    ],
    icon: BookOpen,
  },
  {
    title: "Internship",
    duration: "Months 5–6",
    description: "Real-world experience at top companies",
    details: [
      "Placement with 350+ corporate partners",
      "14 skill tracks: social media, coding, data analytics, design, research, and more",
      "Hands-on professional experience",
      "Performance evaluation and feedback",
      "Mentored by industry professionals",
    ],
    icon: Briefcase,
  },
  {
    title: "Lifelong Support",
    duration: "Ongoing",
    description: "Your career network for life",
    details: [
      "Access to 1,000+ alumni network",
      "Follow-on training and skill workshops",
      "Exclusive career events and job fairs",
      "Full-time job access through partner companies",
      "Continuous mentorship and career guidance",
    ],
    icon: Heart,
  },
];

// ========================================
// Young Leaders Pillars
// ========================================

export const youngLeadersPillars: TimelineStage[] = [
  {
    title: "Weekday Work",
    duration: "4–12 Months",
    description: "Real jobs at leading companies",
    details: [
      "Placed at 350+ corporate partners (Godrej, ABG, Teach for India, etc.)",
      "Full-time work experience in your field of interest",
      "Professional mentorship from company leaders",
      "Performance reviews and career growth tracking",
    ],
    icon: Building2,
  },
  {
    title: "Weekend Learning",
    duration: "Every Weekend",
    description: "Harvard-style leadership development",
    details: [
      "Harvard Business School case study sessions",
      "Personal leadership and team leadership modules",
      "Business toolkit and work effectiveness training",
      "Problem-solving and decision-making workshops",
    ],
    icon: BookOpen,
  },
  {
    title: "Lifelong Mentorship",
    duration: "Ongoing",
    description: "Your career support system",
    details: [
      "Alumni network and community access",
      "Follow-on training opportunities",
      "Exclusive events and career fairs",
      "Full-time job placement support",
    ],
    icon: Heart,
  },
];

// ========================================
// Navigation
// ========================================

export const navLinks = [
  { label: "About", href: "/about" },
  {
    label: "Programs",
    href: "#",
    children: programs.map((p) => ({
      label: p.title,
      href: p.href,
      description: p.tagline,
      audience: p.audience,
    })),
  },
  { label: "Blog", href: "/blog" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "Panel", href: "/panel" },
];

// ========================================
// Contact
// ========================================

export const contactInfo = {
  email: "talerang@talerang.com",
  phone: "+91 99100 91885",
  whatsapp: "+91 99870 30439",
  social: {
    linkedin: "https://www.linkedin.com/company/talerang",
    instagram: "https://www.instagram.com/talerang",
    twitter: "https://twitter.com/talerang",
    youtube: "https://www.youtube.com/talerang",
    facebook: "https://www.facebook.com/talerang",
  },
};

// ========================================
// Founder
// ========================================

export const founder = {
  name: "Shveta Raina",
  role: "Founder & CEO",
  bio: [
    "Shveta Raina founded Talerang in 2013 as an independent research project at Harvard Business School, driven by a vision to build a work-ready India.",
    "Previously a consultant at McKinsey & Company in New York and the youngest Director at Teach For India, Shveta brings a rare combination of corporate excellence and social impact to education.",
    "A Harvard Business School graduate (Honours, Horace Goldsmith Fellowship) and Brown University alumna (Magna Cum Laude) in Applied Mathematics, International Studies, and Economics, she has been recognized as an Economic Times Rising Women Leader, India Today Woman of Courage, and DMA Woman Changemaker.",
  ],
  achievements: [
    "Ex-McKinsey & Company (New York)",
    "Harvard Business School (Honours)",
    "Brown University (Magna Cum Laude)",
    "Youngest Director at Teach For India",
    "TEDx Speaker",
    "Podcast: Bano Job Ready on Amazon Audible",
  ],
};

// ========================================
// Panel
// ========================================

export const panelCategories: PanelCategory[] = [
  {
    title: "Senior Panel",
    description:
      "Industry veterans and C-suite leaders who guide Talerang's strategic vision and mentor our top students.",
    color: "navy",
    members: [
      { name: "Vikram Oberoi", designation: "CEO, EIH Limited" },
      { name: "Naina Lal Kidwai", designation: "Former Chairperson, HSBC India" },
      { name: "Anu Aga", designation: "Former Chairperson, Thermax Limited" },
      { name: "Harsh Mariwala", designation: "Chairman, Marico Industries" },
      { name: "Vinita Bali", designation: "Former MD, Britannia Industries" },
      { name: "Ronnie Screwvala", designation: "Co-Founder, upGrad" },
      { name: "Kiran Mazumdar-Shaw", designation: "Chairperson, Biocon Limited" },
      { name: "Sunil Kant Munjal", designation: "Chairman, Hero Enterprise" },
      { name: "Meher Pudumjee", designation: "Chairperson, Thermax Limited" },
      { name: "Anand Mahindra", designation: "Chairman, Mahindra Group" },
    ],
  },
  {
    title: "Young Leaders Panel",
    description:
      "Talerang alumni who have gone on to excel in their careers and now give back as mentors and role models.",
    color: "amber",
    members: [
      { name: "Meghna Sharma", designation: "Analyst, Deutsche Bank" },
      { name: "Arjun Mehta", designation: "Management Trainee, Godrej" },
      { name: "Riya Deshmukh", designation: "Consultant, BCG" },
      { name: "Priya Nair", designation: "Senior Associate, Aditya Birla Group" },
      { name: "Kabir Sethi", designation: "Product Manager, Flipkart" },
      { name: "Ananya Iyer", designation: "Associate, McKinsey & Company" },
      { name: "Rohan Kapoor", designation: "Brand Manager, HUL" },
      { name: "Snehal Joshi", designation: "Data Analyst, Amazon India" },
      { name: "Varun Agarwal", designation: "Strategy Lead, Swiggy" },
      { name: "Diya Chatterjee", designation: "Investment Banking Analyst, JP Morgan" },
    ],
  },
  {
    title: "Guest Lecturers",
    description:
      "Professors, thought leaders, and domain experts who bring real-world knowledge to our classrooms.",
    color: "teal",
    members: [
      { name: "Dr. Anand Sharma", designation: "Professor of Management, IIM Bangalore" },
      { name: "Prof. Tarun Khanna", designation: "Professor, Harvard Business School" },
      { name: "Dr. Radhika Chadha", designation: "Economist & Author" },
      { name: "Prof. Anil Gupta", designation: "Professor of Strategy, INSEAD" },
      { name: "Dr. Santosh Desai", designation: "MD & CEO, Futurebrands" },
      { name: "Prof. Nirmalya Kumar", designation: "Professor of Marketing, LBS" },
      { name: "Dr. Meeta Sengupta", designation: "Education Policy Advisor" },
      { name: "Prof. Dipak Jain", designation: "Former Dean, INSEAD" },
    ],
  },
  {
    title: "Chapter Presidents",
    description:
      "Student leaders who run Talerang chapters across top colleges in India.",
    color: "slate",
    members: [
      { name: "Aditya Pulikal", designation: "St. Xavier's College, Mumbai" },
      { name: "Nandini Reddy", designation: "Christ University, Bangalore" },
      { name: "Siddharth Jain", designation: "SRCC, Delhi" },
      { name: "Kavya Menon", designation: "Loyola College, Chennai" },
      { name: "Rahul Banerjee", designation: "Presidency University, Kolkata" },
      { name: "Anushka Tiwari", designation: "Symbiosis, Pune" },
      { name: "Devang Shah", designation: "NM College, Mumbai" },
      { name: "Ishita Gupta", designation: "Lady Shri Ram College, Delhi" },
      { name: "Arnav Saxena", designation: "St. Joseph's College, Bangalore" },
      { name: "Pooja Krishnan", designation: "Stella Maris College, Chennai" },
    ],
  },
];
