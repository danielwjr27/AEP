import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
// next.config.js
const withPWA = require('next-pwa')({
  dest: 'public', // Onde os arquivos do PWA serão gerados
  register: true, // Registra o service worker
  skipWaiting: true, // Pula a fase de espera para ativar o novo service worker
  disable: process.env.NODE_ENV === 'development', // Desabilita PWA em desenvolvimento
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Suas outras configurações do Next.js aqui
  // Por exemplo: output: 'standalone',
};

module.exports = withPWA(nextConfig);