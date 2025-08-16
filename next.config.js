
// next.config.mjs

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Sanity ke domains ko allow karna zaroori hai
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.cdn.sanity.io',
      },
    ],
  },
}

export default nextConfig










// /** @type {import('next').NextConfig} */
// const nextConfig = {};
// cdn.sanity.io
// export default nextConfig;

// /** @type {import('next').NextConfig} */
// const nextConfig = {
//     images: {
//       domains: ["cdn.sanity.io"], // Allow Sanity images
//     },
//   };
  
//   module.exports = nextConfig;
// /** @type {import('next').NextConfig} */
// const nextConfig = {
//     images: {
//       domains: ["cdn.sanity.io"], // Allow Sanity images
//     },
//     experimental: {
//       appDir: true, // Ensure if you're using App Router
//     },
//   };
  
//   export default nextConfig;
  

// /**
//  * @type {import('next').NextConfig}
//  */
// const nextConfig = {
//   /* config options here */
// }
 
// module.exports = nextConfig


  
