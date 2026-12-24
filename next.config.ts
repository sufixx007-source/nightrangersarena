import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Other spellings people type for the policy all lead to the one page every game links to.
  async redirects() {
    return ["/privacy", "/privacypolicy", "/policy", "/privacy-policy.html"].map((source) => ({ source, destination: "/privacy-policy", permanent: true }));
  },
};

export default nextConfig;
