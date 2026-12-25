import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        formats: ["image/avif", "image/webp"],
        minimumCacheTTL: 60 * 60 * 24 * 30,
        deviceSizes: [640, 750, 828, 1080, 1200, 1920],
        imageSizes: [160, 256, 320, 384, 480],
    },
    async headers() {
        return [
            {
                source: "/assets/:path*",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=604800, stale-while-revalidate=86400",
                    },
                ],
            },
        ];
    },
};

export default nextConfig;

