import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Redirections 301 des anciennes URLs /index.php/... — à remplir en sous-projet 4 (SEO technique).
    return [];
  },
};

export default nextConfig;
