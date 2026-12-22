import { SECTIONS } from "@/lib/sections";

export interface MenuLink {
  id: string;
  label: string;
}

/** Overlay links: Home + every page section + Contact (the footer). `id` is the anchor target. */
export const MENU_LINKS: MenuLink[] = [
  { id: "top", label: "Home" },
  ...SECTIONS.map((s) => ({ id: s.id, label: s.label })),
  { id: "contact", label: "Contact" },
];
