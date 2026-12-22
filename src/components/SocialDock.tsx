"use client";

import { FaGithub, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import VerticalSocialBarWrapper from "@/components/VerticalSocialBarWrapper";
import { SOCIALS } from "@/lib/sections";

const ICONS: Record<string, React.ReactElement<{ className?: string }>> = {
  GitHub: <FaGithub aria-hidden="true" />,
  LinkedIn: <FaLinkedinIn aria-hidden="true" />,
  YouTube: <FaYoutube aria-hidden="true" />,
  Email: <MdOutlineMail aria-hidden="true" />,
};

/** Builds the social bar items from the single SOCIALS source of truth. */
export default function SocialDock() {
  const items = SOCIALS.filter((s) => ICONS[s.label]).map((s) => ({
    label: s.label,
    href: s.href,
    icon: ICONS[s.label],
  }));
  return <VerticalSocialBarWrapper items={items} />;
}
