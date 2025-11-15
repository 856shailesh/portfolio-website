module.exports = { reactStrictMode: true };

/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

module.exports = {
  // Necessary so next export produces static HTML
  reactStrictMode: true,
  // If you will serve from a repo subpath (e.g. https://USER.github.io/REPO)
  // set assetPrefix when deploying. Replace '/REPO_NAME/' with your repo name.
  assetPrefix: isProd ? '/REPO_NAME/' : '',
  basePath: isProd ? '/REPO_NAME' : '',
};
