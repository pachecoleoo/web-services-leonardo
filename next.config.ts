import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permitir el servidor de desarrollo desde la IP de la red local.
  allowedDevOrigins: ["192.168.1.18"],
};

export default nextConfig;
