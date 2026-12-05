import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import NameBanner from "@/components/NameBanner";
import "./globals.css";
import BlackHole from "@/components/BlackHole";
import NavBar from "@/components/NavBar";
import Sheet from "@/components/Sheet";
import Sky from "@/components/Sky";
import Spotlight from "@/components/Spotlight";
import SquiggleFilter from "@/components/SquiggleFilter";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
// One weight instead of the full variable font keeps both serif files small.
const newsreader = Newsreader({
  subsets: ["latin"],
  weight: "500",
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

// Runs before paint so a saved or system dark theme doesn't flash light first.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}})()`;

export const metadata: Metadata = {
  title: "my-portfolio",
  description: "Hung Duong's portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${newsreader.variable} motion-safe:scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SquiggleFilter />
        <Sky />
        <Spotlight />
        <Sheet>
          <div className="flex min-h-screen flex-col lg:flex-row lg:justify-center lg:gap-16 lg:px-6">
            <div data-sidebar className="contents lg:sticky lg:top-0 lg:flex w-(--sidebar-width) lg:shrink-0 lg:flex-col lg:self-start lg:pt-12">
              <NameBanner />
              <NavBar />
              {/* Under the nav: in the sticky sidebar on desktop, at the top of the page (scrolling away) on phones. */}
              <BlackHole />
            </div>

            <main className="w-full max-w-(--content-width) pb-16 lg:pt-12">
              {children}
            </main>
          </div>
        </Sheet>
      </body>
    </html>
  );
}
