import type { Metadata } from "next";
import { Manrope, Noto_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Providers from "../components/shared/Providers";
import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";
import AIAssistant from "../components/shared/AIAssistant";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  variable: "--font-noto-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aurora Botanical | Crafted for Vitality",
  description: "Elevating daily wellness through the purest expressions of nature. Formulated with precision to nourish your skin.",
  metadataBase: new URL("https://aurorabotanical.com"),
  openGraph: {
    title: "Aurora Botanical | Crafted for Vitality",
    description: "Elevating daily wellness through the purest expressions of nature. Formulated with precision to nourish your skin.",
    type: "website",
    locale: "en_US",
    siteName: "Aurora Botanical",
    images: [
      {
        url: "/logoo.png",
        width: 512,
        height: 512,
        alt: "Aurora Botanical Logo",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurora Botanical | Crafted for Vitality",
    description: "Elevating daily wellness through the purest expressions of nature. Formulated with precision to nourish your skin.",
    images: ["/logoo.png"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${notoSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Anti-FOUC script block for loading theme from localStorage instantly before page load */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const themeStorage = localStorage.getItem('theme-storage');
                if (themeStorage) {
                  const state = JSON.parse(themeStorage).state;
                  const theme = state.theme;
                  const resolved = theme === 'system'
                    ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
                    : theme;
                  if (resolved === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.style.colorScheme = 'light';
                  }
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg-light dark:bg-bg-dark transition-colors duration-300">
        <Providers>
          <Navbar />
          <main className="flex-1 flex flex-col w-full relative z-0">
            {children}
          </main>
          <Footer />
          <AIAssistant />
        </Providers>
      </body>
    </html>
  );
}
