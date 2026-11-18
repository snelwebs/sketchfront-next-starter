/**
 * A static site (out/): every web address of the website is a page built from snapshot/ at build time. No server,
 * no API routes, nothing secret in the output: the content key is only used by `npm run fetch`.
 */
const nextConfig = {
  output: 'export',
  // /about → out/about/index.html, so any static host serves it.
  trailingSlash: true,
  // Photos stay at their addresses (the website's CDN, Pexels, Unsplash).
  images: { unoptimized: true },
};

export default nextConfig;
