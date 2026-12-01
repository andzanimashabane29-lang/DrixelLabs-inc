import type { NextConfig } from 'next';
// The production site is served at the root of drixellabs.drixelsa.co.za.
const config: NextConfig = { output: 'export', basePath: '', trailingSlash: true, images: { unoptimized: true } };
export default config;
