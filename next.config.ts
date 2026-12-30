import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const storage = supabaseUrl ? new URL(supabaseUrl) : null;
const isLocalStorage = storage ? ["localhost", "127.0.0.1"].includes(storage.hostname) : false;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // WebP is prepared several times faster than AVIF, so the first visitor waits less.
    formats: ["image/webp"],
    qualities: [70, 80],
    // Uploaded photographs are served from the project's own Supabase bucket.
    remotePatterns: storage
      ? [
          {
            protocol: storage.protocol === "http:" ? "http" : "https",
            hostname: storage.hostname,
            port: storage.port,
            pathname: "/storage/v1/object/public/media/**",
          },
        ]
      : [],
    // Only needed when Supabase itself runs on this computer.
    dangerouslyAllowLocalIP: isLocalStorage,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};

export default nextConfig;
