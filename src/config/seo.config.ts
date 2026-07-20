const siteUrl = "https://drformulamanipulacao.com.br";

export const seoConfig = {
  title: "Dr.Phormula | Farmácia de Manipulação em Aracaju",
  titleTemplate: "%s | Dr.Phormula",
  description:
    "Farmácia de manipulação em Aracaju com fórmulas personalizadas, rigor farmacêutico e atendimento humanizado. Envie sua receita online e solicite orçamento.",
  keywords: [
    "farmácia de manipulação",
    "farmácia de manipulação em Aracaju",
    "fórmulas manipuladas",
    "medicamentos personalizados",
    "orçamento de fórmula manipulada",
    "enviar receita online",
    "suplementação personalizada",
    "farmácia magistral",
    "atendimento farmacêutico",
    "suporte ao prescritor",
  ],
  author: "Dr.Phormula",
  siteName: "Dr.Phormula",
  siteUrl,
  locale: "pt_BR",
  language: "pt-BR",
  themeColor: "#006877",
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  googlebot: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  openGraph: {
    title: "Dr.Phormula | Saúde na medida exata",
    description:
      "Fórmulas manipuladas em Aracaju com rigor farmacêutico, atendimento humanizado e orçamento online. Envie sua receita.",
    url: siteUrl,
    siteName: "Dr.Phormula",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: `${siteUrl}/images/og-dr-phormula.jpg`,
        secureUrl: `${siteUrl}/images/og-dr-phormula.jpg`,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Dr.Phormula — fórmulas personalizadas e saúde na medida exata",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    // Preencha somente depois de confirmar os perfis oficiais, incluindo o @.
    site: "",
    creator: "",
  },
  verification: {
    // Cole aqui o token fornecido pelo Google Search Console.
    google: "",
  },
} as const;

export type SeoConfig = typeof seoConfig;
