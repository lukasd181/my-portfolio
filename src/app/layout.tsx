import type { Metadata } from "next";
import NameBanner from "@/components/NameBanner";
import "./globals.css";
import NavBar from "@/components/NavBar";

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
    <html lang="en">
      <body>
        <div className="flex min-h-screen w-auto flex-col lg:flex-row lg:mx-[24px] justify-center">
          <div className="contents lg:flex lg:flex-col">
            <NameBanner />
            <NavBar />
          </div>

          <main className="max-w-(--content-width)">{children}</main>
        </div>
      </body>
    </html>
  );
}
