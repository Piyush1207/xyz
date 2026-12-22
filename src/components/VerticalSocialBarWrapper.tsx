"use client";

import dynamic from "next/dynamic";

const VerticalSocialBar = dynamic(
  () => import("./VerticalSocialBar").then((mod) => mod.default),
  { ssr: false }
);

interface VerticalSocialBarWrapperProps {
  items: Array<{
    icon: React.ReactElement<{ className?: string }>;
    label: string;
    href: string;
  }>;
}

export default function VerticalSocialBarWrapper({ items }: VerticalSocialBarWrapperProps) {
  return <VerticalSocialBar items={items} />;
}