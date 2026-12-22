import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A PDF has no <head> for a robots meta tag, so the resume gets the header form instead.
  headers() {
    return [
      {
        source: "/hung-duong-resume.pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
