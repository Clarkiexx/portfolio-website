export type ProjectCategory = "web" | "react";

export type ProjectItem = {
  title: string;
  description: string;
  category: ProjectCategory;
  /** Path under /public, e.g. /projects/1.png */
  image: string;
};

export const PROJECTS: ProjectItem[] = [
  {
    title: "System Design Web Application",
    description:
      "A web-based application developed to demonstrate core concepts of system design and functionality.",
    category: "web",
    image: "/projects/1.png",
  },
  {
    title: "React UI Project",
    description:
      "A React-based project showcasing component structure and interactive UI design.",
    category: "react",
    image: "/projects/2.png",
  },
  {
    title: "State Management Starter",
    description:
      "A beginner-friendly project focused on understanding state management and frontend development.",
    category: "react",
    image: "/projects/3.png",
  },
  {
    title: "Responsive Portfolio Layout",
    description:
      "A layout-focused exercise in grids, typography, and consistent spacing across screen sizes.",
    category: "web",
    image: "/projects/4.png",
  },
  {
    title: "Form & Validation Demo",
    description:
      "A small app practicing user input, basic validation, and clear feedback in the interface.",
    category: "web",
    image: "/projects/5.png",
  },
  {
    title: "API Data Display",
    description:
      "A project that fetches and presents data in a readable way, with loading and error states in mind.",
    category: "web",
    image: "/projects/6.png",
  },
];
