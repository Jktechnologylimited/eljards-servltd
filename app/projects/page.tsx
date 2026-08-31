import type { Metadata } from "next";
import ProjectsGrid from "@/components/ProjectsGrid";

export const metadata: Metadata = {
  title: "Our Projects | Eljards Services Limited",
  description:
    "Explore some of our completed solar installations and consulting projects.",
};

export default function ProjectsPage() {
  return <ProjectsGrid />;
}
