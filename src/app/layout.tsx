import type { Metadata, Viewport } from "next";
import { Provider } from "@/components/ui/provider";
import { RESUME_DATA } from "@/data/resume";
import SkipNavLink from "@/components/ui/SkipNavLink";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: {
    default: `${RESUME_DATA.profile.name} | ${RESUME_DATA.profile.title}`,
    template: `%s | ${RESUME_DATA.profile.name}`,
  },
  description: `${RESUME_DATA.profile.description} ${RESUME_DATA.profile.highlight}`,
  keywords: RESUME_DATA.skills.map((skill) => skill.name),
  authors: [{ name: RESUME_DATA.profile.name }],
  creator: RESUME_DATA.profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://your-portfolio-url.com",
    title: RESUME_DATA.profile.name,
    description: `${RESUME_DATA.profile.title} - ${RESUME_DATA.profile.highlight}`,
    siteName: `${RESUME_DATA.profile.name} Portfolio`,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${RESUME_DATA.profile.name} Portfolio Snapshot`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: RESUME_DATA.profile.name,
    description: RESUME_DATA.profile.title,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>
          {/* WCAG: Skip Link allows keyboard users to jump to main content */}
          <SkipNavLink />
          {children}
        </Provider>
      </body>
    </html>
  );
}
