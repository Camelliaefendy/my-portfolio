export interface PortfolioProject {
  id: string
  title: string
  technologies: string[]
  situation: string
  task: string
  action: string
  result: string
}

export const portfolioData: PortfolioProject[] = [
  {
    id: "food-delivery-platform",
    title: "Food Delivery Management Platform",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
      "Docker",
    ],
    situation:
      "A small food delivery startup relied on manual order handling through WhatsApp and spreadsheets, leading to frequent errors, delayed coordination, and poor data tracking. They needed a centralized platform to streamline their operations and improve customer experience.",
    task:
      "I was responsible for building both front-end and back-end components of the system. The primary goal was to create an efficient ordering flow, an admin dashboard, and a reliable order tracking system.",
    action:
      "I developed a responsive front-end using React, TypeScript, and Tailwind CSS. On the back end, I built RESTful APIs with Node.js and PostgreSQL to manage orders, users, and delivery statuses. Authentication and role-based access control were implemented to separate admin and customer access. The application was containerized using Docker to improve deployment consistency and scalability.",
    result:
      "The platform reduced order processing time by approximately 40% and significantly decreased manual errors. The business reported improved delivery coordination and higher customer satisfaction, along with better visibility into sales data.",
  },
  {
    id: "corporate-website-cms",
    title: "Corporate Website & Content Management System",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "Framer Motion",
    ],
    situation:
      "A creative agency had an outdated, non-responsive website that was difficult to maintain and failed to represent their brand professionally. They needed a modern, responsive website with easy content management for their internal team.",
    task:
      "I was responsible for designing and developing the website, implementing content management functionality, and optimizing performance and SEO. The goal was to create a visually engaging and scalable platform.",
    action:
      "I built the website using Next.js and TypeScript to ensure fast load times and SEO optimization. Reusable UI components were created with Tailwind CSS to maintain consistency. Firebase was integrated to allow non-technical staff to update content easily. Framer Motion was used to add subtle animations and improve user engagement.",
    result:
      "The new website improved page load speed by 50% and increased client inquiry submissions within the first two months. The internal team gained the ability to manage content independently, reducing ongoing maintenance effort.",
  },
]
