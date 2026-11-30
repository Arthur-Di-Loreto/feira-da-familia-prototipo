import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Cabecalho } from "@/components/Cabecalho";
import { Medicao } from "@/components/Medicao";
import { Revelar } from "@/components/Revelar";
import { Rodape } from "@/components/Rodape";
import { feira } from "@/data/feira";
import { DESCRICAO_SITE, SITE_URL } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const TITULO_OG = "Feira da Família | Toda sexta no Cristo Rei";
const ALT_OG = `${feira.nome} à noite, com bandeirinhas e famílias entre as barracas. Toda sexta, ${feira.horarioCurto}, no ${feira.bairro}, ${feira.cidade} (${feira.estado}).`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Feira da Família | Toda sexta no Cristo Rei, Várzea Grande",
    template: "%s | Feira da Família",
  },
  description: DESCRICAO_SITE,
  applicationName: "Feira da Família",
  keywords: [
    "Feira da Família",
    "feira Cristo Rei",
    "feira Cohab Cristo Rei",
    "feira Várzea Grande",
    "feira de sexta-feira",
    "feira noturna Várzea Grande",
    "comida caseira Várzea Grande",
    "Várzea Grande MT",
  ],
  robots: { index: true, follow: true },
  category: "food",
  formatDetection: { telephone: false },
  alternates: { canonical: "/" },
  openGraph: {
    title: TITULO_OG,
    description: DESCRICAO_SITE,
    url: "/",
    siteName: "Feira da Família",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: ALT_OG, type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO_OG,
    description: DESCRICAO_SITE,
    images: [{ url: "/opengraph-image.jpg", alt: ALT_OG }],
  },
};

export const viewport: Viewport = {
  themeColor: "#3e5a3a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${jakarta.variable} ${inter.variable}`}>
      <body>
        <a className="pular-conteudo" href="#conteudo-principal">
          Pular para o conteúdo principal
        </a>
        <Cabecalho />
        <main id="conteudo-principal">{children}</main>
        <Rodape />
        <Medicao />
        <Revelar />
      </body>
    </html>
  );
}
