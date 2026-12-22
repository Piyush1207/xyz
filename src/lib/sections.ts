export interface SectionDef {
  id: string;
  label: string;
  index: string;
  subtitle: string;
  blurb: string;
}

/** Single source of truth for the rail and the page sections. */
export const SECTIONS: SectionDef[] = [
  { id: "about", subtitle: "Biography", label: "About", index: "01", blurb: "Research, engineering, enterprise AI and technical leadership." },
  { id: "education", subtitle: "Degrees & research", label: "Education", index: "02", blurb: "Add degrees and institutions here." },
  { id: "experience", subtitle: "Roles & impact", label: "Experience", index: "03", blurb: "Add roles and impact here." },
  { id: "projects", subtitle: "Selected work", label: "Projects", index: "04", blurb: "Add selected projects here." },
  { id: "publications", subtitle: "Papers & talks", label: "Publications", index: "05", blurb: "Add papers and talks here." },
  { id: "skills", subtitle: "Tools & expertise", label: "Skills", index: "06", blurb: "Add skills and tools here." },
];

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/nitinsatpute" },
  { label: "LinkedIn", href: "https://linkedin.com/in/nitinsatpute" },
  { label: "YouTube", href: "https://youtube.com/@nitinsatpute" },
  { label: "Email", href: "mailto:nitin.r.satpute@gmail.com" },
];

export const CONTACT = { label: "Get in touch", href: "mailto:nitin.r.satpute@gmail.com" };