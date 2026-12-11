import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // «О лицее» used to live here; it is the front page now.
  redirects: async () => [{ source: '/o-litsee', destination: '/', permanent: true }],
};

export default nextConfig;
