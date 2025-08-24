/*/** @type {import('next').NextConfig} // * /
const nextConfig = {
    output: "export",
  basePath: "/pagina",
  assetPrefix: '/pagina/',      // 👈 tu repo de GitHub Pages
    images: {
        unoptimized: true,             // 👈 necesario para export
    },
};

export default nextConfig; */

 /* package.json "predeploy": "npm run build",
    "deploy": "gh-pages -d out -r https://github.com/benjaminfrank12/pagina.git",       
    */

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

export default nextConfig;
