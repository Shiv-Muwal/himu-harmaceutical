import type { Metadata } from "next";
import { Poppins, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/providers/theme-provider";
import { CartProvider } from "@/providers/cart-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import {
  ScrollProgressBar,
  BackToTop,
  CookieBanner,
  FloatingButtons,
  PageLoader,
} from "@/components/global/site-widgets";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { CheckoutModal } from "@/components/cart/checkout-modal";
import { generateSEO, generateOrganizationSchema } from "@/lib/seo";
import { COMPANY } from "@/lib/constants";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = generateSEO({
  title: `${COMPANY.name} | ${COMPANY.tagline}`,
  description: `${COMPANY.fullForm}. HIMU Pharmacy is a global pharmaceutical manufacturing company offering 500+ medicines across antibiotics, dermatology, cosmetics, and more.`,
  path: "/",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgSchema = generateOrganizationSchema();

  return (
    <html lang="en" suppressHydrationWarning className={`${poppins.variable} ${plusJakarta.variable}`}>
      <head>
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <CartProvider>
            <PageLoader />
            <ScrollProgressBar />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <BackToTop />
            <CookieBanner />
            <FloatingButtons />
            <CartDrawer />
            <CheckoutModal />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
