import type { NextConfig } from "next";

const dev = process.env.NODE_ENV !== "production";

// B06: Content-Security-Policy. Só o próprio site, mais o que é usado de fora:
// - Google Maps (iframe do "Como chegar").
// Os ícones agora são SVG inline (B04): o cdnjs não é mais necessário.
// O Vercel Web Analytics é servido pelo próprio domínio (/_vercel/insights).
// 'unsafe-inline' em script-src é necessário para os scripts inline do Next
// sem nonce (páginas estáticas); 'unsafe-eval' só no modo de desenvolvimento.
const csp = [
  "default-src 'self'",
  // Em desenvolvimento o Vercel Analytics usa um script de depuração externo.
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src https://www.google.com https://maps.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(process.env.VERCEL ? ["upgrade-insecure-requests"] : []),
].join("; ");

const cabecalhosSeguranca = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // A Vercel já envia HSTS; repetido aqui para valer também fora dela.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

// GitHub Pages: site estático (sem servidor), servido em /<repositório>.
// Lá não há como enviar cabeçalhos (B06) nem usar o Vercel Analytics (B14).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const githubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(githubPages
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        images: { loader: "custom", loaderFile: "./lib/carregador-imagem.ts" },
      }
    : {
        async headers() {
          return [{ source: "/:path*", headers: cabecalhosSeguranca }];
        },
      }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
