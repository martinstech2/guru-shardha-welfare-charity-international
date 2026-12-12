import type { NextConfig } from 'next';
const config: NextConfig = {
  poweredByHeader: false,
  images: { remotePatterns: [
    { protocol:'https', hostname:'gurushardhawelfarecharity.com', pathname:'/wp-content/uploads/**' },
    { protocol:'https', hostname:'i0.wp.com', pathname:'/gurushardhawelfarecharity.com/wp-content/uploads/**' },
    { protocol:'https', hostname:'images.pexels.com', pathname:'/photos/**' },
    { protocol:'https', hostname:'images.unsplash.com', pathname:'/photo-*' }
  ], qualities:[75,85] },
  async headers(){return [{source:'/:path*',headers:[
    {key:'X-Content-Type-Options',value:'nosniff'}, {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
    {key:'X-Frame-Options',value:'DENY'}, {key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'},
    {key:'Content-Security-Policy',value:"object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self';"}
  ]}]}
};
export default config;
