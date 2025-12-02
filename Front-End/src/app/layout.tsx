import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/lib/context/auth-context"; 
import { Toaster } from "@/components/ui/toaster";
import { OrganizationSchema, LocalBusinessSchema } from "@/components/seo/StructuredData";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "SD Language Nexus - India's Leading Language Learning Institute",
    template: "%s | SD Language Nexus",
  },
  description: "Expert-led training in 10+ global languages. IELTS, DELE, HSK, JLPT, TOPIK preparation. Located in Indore, Madhya Pradesh. Beginner to advanced levels.",
  keywords: "language learning, language institute Indore, foreign language courses, IELTS preparation, study abroad, language certification",
  authors: [{ name: "SD Language Nexus" }],
  creator: "SD Language Nexus",
  publisher: "SD Language Nexus",
  metadataBase: new URL('https://sdlanguagenexus.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://sdlanguagenexus.com',
    siteName: 'SD Language Nexus',
    title: "SD Language Nexus - India's Leading Language Learning Institute",
    description: "Expert-led training in 10+ global languages with international certifications",
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'SD Language Nexus',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "SD Language Nexus - Language Learning Institute",
    description: "Expert-led training in 10+ global languages",
    images: ['/logo.png'],
    creator: '@SDLANGUAGE3',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <OrganizationSchema />
        <LocalBusinessSchema />
      </head>
      <body className={inter.className}>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
            storageKey="secureapp-theme"
        >
            {children}
            <Toaster />
        </ThemeProvider> 
      </body>
    </html>
  );
}
