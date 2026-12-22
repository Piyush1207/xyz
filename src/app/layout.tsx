import type { Metadata } from "next";
import { Anton, Geist, Geist_Mono, Inter_Tight } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import SocialDock from "@/components/SocialDock";

const preloaderInit = `(function(){var d=document.documentElement;d.setAttribute("data-pl",location.pathname==="/"?"active":"skip");setTimeout(function(){if(d.getAttribute("data-pl")==="active"){d.setAttribute("data-pl","failsafe")}},10000)})();`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* Primary font: free stand-in for Suisse Int'l. If the Suisse license is bought,
   swap this for next/font/local with variable "--font-primary"; nothing else changes. */
const primary = Inter_Tight({
  variable: "--font-primary",
  subsets: ["latin"],
  display: "swap",
});

/* Menu display face (condensed uppercase, LERA-style). */
const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. Nitin Satpute | Lead Principal Software Developer",
  description:
    "Portfolio of Dr. Nitin Satpute, Lead Principal Software Developer at Oracle Corporation, Dubai, UAE.",
  openGraph: {
    title: "Dr. Nitin Satpute",
    description: "Exploring, Evaluating and Establishing.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${primary.variable} ${anton.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderInit }} />
        <noscript>
          <style>{`[data-preloader-root]{display:none!important}main :is(h1,p,a,div){opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body suppressHydrationWarning className="min-h-full">
        <a href="#main" className="skip-link">Skip to content</a>
        <SmoothScroll />
        <Navbar />
        <SocialDock />
        {children}
      </body>
    </html>
  );
}
