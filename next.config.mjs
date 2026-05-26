/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Prevent your site from being embedded in iframes on other domains (clickjacking)
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // Stop browsers from guessing file types (MIME sniffing attacks)
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Only send the origin as referrer when crossing to another site
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Disable browser features you don't use
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
