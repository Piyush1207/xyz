import type { Metadata } from "next";
import ProjectsArchive from "@/components/ProjectsArchive";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Projects | Dr. Nitin Satpute",
  description:
    "All projects by Dr. Nitin Satpute: LLM deployment on Oracle Cloud, GPU-accelerated spiking neural networks, medical imaging and multi-modal generative models.",
};

export default function ProjectsPage() {
  return (
    <main id="main">
      <ProjectsArchive />
      <Footer />
    </main>
  );
}