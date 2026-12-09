import type { Metadata } from "next";
import { getSetupIssues, siteUrl } from "@/scripts/setup-config.cjs";
import "./globals.css";
import { AuthProvider } from "../app/components/auth-provider";
import { Navbar } from "../app/components/navbar";
import { Footer } from "../app/components/footer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Style Vista",
    template: "%s • Style Vista",
  },
  description: "Style Vista Fashion Boutique — dress your style, live with confidence.",
  applicationName: "Style Vista",
  keywords: [
    "Style Vista",
    "Fashion Boutique",
    "Fashion",
    "Men's Wear",
    "Women's Wear",
    "Ecommerce",
    "Pakistan",
    "Online Store",
  ],
  metadataBase: siteUrl(process.env.NEXT_PUBLIC_SITE_URL), // change to your real domain later
  icons: {
    icon: "/style-vista-mark.png",
    shortcut: "/style-vista-mark.png",
    apple: "/style-vista-mark.png",
  },
  openGraph: {
    title: "Style Vista",
    description: "Style Vista Fashion Boutique — dress your style, live with confidence.",
    type: "website",
    siteName: "Style Vista",
    images: [
      {
        url: "/style-vista-fashion-boutique.jpg",
        alt: "Style Vista Fashion Boutique",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Style Vista",
    description: "Style Vista Fashion Boutique — dress your style, live with confidence.",
    images: ["/style-vista-fashion-boutique.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (getSetupIssues().length) {
    return <html lang="en"><body className="min-h-dvh bg-slate-50 antialiased">{children}</body></html>;
  }
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900 antialiased">
        <AuthProvider>
          {/* Sticky Navbar lives outside the main container */}
          <Navbar />

          {/* Page wrapper */}
          <div className="store-shell mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 sm:px-6 lg:px-8">
            {/* Main content */}
            <main className="store-content min-w-0 flex-1 py-5 sm:py-8 lg:py-10">
              {/* soft card-like container */}
              <div className="min-w-0">
                {children}
              </div>
            </main>

            {/* Footer should be outside children so it doesn't repeat per page */}
          </div>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
