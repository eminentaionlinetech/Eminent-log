import sampleCourseImage from "@/assets/hero-learner.jpg";

export type CourseCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
};

export type CourseCardData = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  thumbnailUrl: string;
  category: CourseCategory;
  featured: boolean;
  outline: string[];
};

export const categories: CourseCategory[] = [
  {
    id: "website-design",
    name: "Website Design",
    slug: "website-design",
    description: "Planning and building clear, professional websites.",
  },
  {
    id: "graphic-design",
    name: "Graphic Design",
    slug: "graphic-design",
    description: "Visual communication, layouts, and creative tools.",
  },
  {
    id: "online-business",
    name: "Online Business",
    slug: "online-business",
    description: "Practical foundations for digital products and services.",
  },
  {
    id: "ai-digital-skills",
    name: "AI & Digital Skills",
    slug: "ai-digital-skills",
    description: "Digital skills for modern work and creative practice.",
  },
];

export const courses: CourseCardData[] = [
  {
    id: "mastering-website-design",
    slug: "mastering-website-design",
    title: "Mastering Website Design: From Beginner to Professional",
    shortDescription: "A sample course entry about planning and creating professional websites.",
    description:
      "This example entry shows how a course overview and outline can appear. Replace this sample copy with accurate course information before publishing your own site.",
    thumbnailUrl: sampleCourseImage,
    category: categories[0]!,
    featured: true,
    outline: [
      "Website Fundamentals",
      "Understanding Domains, Hosting and Browsers",
      "WordPress Fundamentals",
      "Themes and Website Structure",
      "Elementor Website Design",
      "Professional Page Layout",
      "Responsive Website Design",
      "Plugins and Website Functionality",
      "Content, Images and Media",
      "Forms, SEO and Basic Security",
      "Launching a Professional Website",
      "Working With Clients and Monetising Website Design Skills",
    ],
  },
  {
    id: "canva-masterclass",
    slug: "canva-masterclass",
    title: "Canva Masterclass: Professional Graphic Design",
    shortDescription: "A sample course entry for visual design and creative workflows.",
    description:
      "This example entry is provided to demonstrate the catalogue layout. Replace it with details about your own lessons, audience, and course materials.",
    thumbnailUrl: sampleCourseImage,
    category: categories[1]!,
    featured: true,
    outline: [],
  },
  {
    id: "online-business-development-skills",
    slug: "online-business-development-skills",
    title: "Online Business Development Skills",
    shortDescription: "A sample course entry for digital business topics.",
    description:
      "This example entry is provided to demonstrate a course detail page. Replace it with accurate information before using the site for your business.",
    thumbnailUrl: sampleCourseImage,
    category: categories[2]!,
    featured: true,
    outline: [],
  },
];

export function getCourseBySlug(slug: string): CourseCardData | undefined {
  return courses.find((course) => course.slug === slug);
}
