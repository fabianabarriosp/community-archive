// Lets your phone and the iPad open the dev server over Wi-Fi (same network as your laptop).
import os from 'node:os';

const lanAddresses = Object.values(os.networkInterfaces())
  .flat()
  .filter(i => i && i.family === 'IPv4' && !i.internal)
  .map(i => i.address);

/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: lanAddresses,
};

export default nextConfig;
