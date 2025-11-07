import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "MDZN Partners - Dijital İş Birliği Yönetim Platformu",
  description: "Tüm dijital iş birliklerinizi — affiliate, influencer ve medya — tek bir platformdan kolayca yönetin, takip edin ve büyütün. Türkiye'nin önde gelen dijital partnership management platformu.",
  keywords: "affiliate marketing, influencer marketing, dijital iş birliği, performance marketing, MDZN Partners, Türkiye",
  authors: [{ name: "MDZN Partners" }],
  robots: "index, follow",
  openGraph: {
    title: "MDZN Partners - Dijital İş Birliği Yönetim Platformu",
    description: "Tüm dijital iş birliklerinizi tek platformda yönetin. Markalar, yayıncılar, influencer'lar ve ajanslar için güçlü çözümler.",
    type: "website",
    locale: "tr_TR",
    siteName: "MDZN Partners"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body
        className={`${roboto.className} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
