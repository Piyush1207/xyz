import type { Metadata } from "next";
import PublicationsArchive from "@/components/PublicationsArchive";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Publications | Dr. Nitin Satpute",
  description:
    "Journal papers, conference papers, posters and invited talks by Dr. Nitin Satpute on GPU computing, spiking neural networks and medical image analysis.",
};

export default function PublicationsPage() {
  return (
    <main id="main">
      <PublicationsArchive />
      <Footer />
    </main>
  );
}