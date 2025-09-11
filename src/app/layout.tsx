import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Worklenz Tools",
  description:
    "Organize your projects with WorkLenz's powerful Kanban boards. Track progress, collaborate with teams, and boost productivity with our free project management tool. Start today!",
  keywords:
    "kanban board, project management, task management, team collaboration, productivity tool, WorkLenz, free kanban, agile workflow",
  authors: [{ name: "WorkLenz Team" }],
  creator: "WorkLenz",
  publisher: "WorkLenz",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://tools.worklenz.com"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/worklenz-icon.svg",
    shortcut: "/worklenz-icon.svg",
    apple: "/worklenz-icon.svg",
  },
  openGraph: {
    title: "Worklenz Tools",
    description:
      "Organize your projects with WorkLenz's powerful Kanban boards. Track progress, collaborate with teams, and boost productivity.",
    url: "https://tools.worklenz.com",
    siteName: "WorkLenz Tools",
    images: [
      {
        url: "/og-kanban-board.jpg",
        width: 1200,
        height: 630,
        alt: "WorkLenz Kanban Board Tool",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Worklenz Tools",
    description:
      "Organize your projects with WorkLenz's powerful Kanban boards. Track progress, collaborate with teams, and boost productivity.",
    images: ["/twitter-kanban-board.jpg"],
    creator: "@worklenz",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "WorkLenz Kanban Board",
              description:
                "Professional Kanban board tool for project management and team collaboration",
              applicationCategory: "ProductivityApplication",
              operatingSystem: "Web Browser",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
              },
              creator: {
                "@type": "Organization",
                name: "WorkLenz",
                url: "https://worklenz.com",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                reviewCount: "150",
              },
            }),
          }}
        />
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
