import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Sora } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { siteConfig } from "@/data/config";
import { siteAuthor } from "@/data/authors";
import { OrganizationSchema, PersonSchema, ORG_ID, PERSON_ID, OVITECH } from "@/components/seo/SchemaMarkup";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name}: PC Game Checker and Free Tools`,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  keywords: [
    "AI tools",
    "resume builder",
    "career optimization",
    "productivity tools",
    "budget planner",
    "job search",
    "developer tools",
    "interview preparation",
    "career growth",
    "skill development",
    "GTA 6",
    "gaming news",
    "tech news",
    "AI resume",
    "cover letter generator",
    "salary estimator",
    "habit tracker",
    "productivity planner",
    "startup ideas"
  ],
  authors: [{ name: siteAuthor.name, url: `${siteConfig.url}/about` }],
  creator: siteAuthor.name,
  publisher: siteConfig.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@developersmatrix"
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
    google: "cT-3Tl1WSPU8XVdWcDf_MGmGZ8GtOiNmBDdBDytV23A",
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
        {/* Google Site Verification */}
        <meta name="google-site-verification" content="cT-3Tl1WSPU8XVdWcDf_MGmGZ8GtOiNmBDdBDytV23A" />
        
        {/* Favicon & Icons */}
        <link rel="icon" type="image/png" href="/favicon.png" sizes="32x32" />
        <link rel="shortcut icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        
        {/* Theme Color */}
        <meta name="theme-color" content="#7c3aed" />
        
        {/* Additional SEO Meta Tags */}
        {/* robots and googlebot tags come from the metadata API (root layout and each page),
            so a page set to noindex never also prints a hardcoded "index" tag. */}
        <meta name="language" content="English" />
        <meta name="revisit-after" content="1 days" />
        <meta name="author" content={siteAuthor.name} />
        
        {/* Preconnect to external domains we actually use */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />

        {/* Organization Schema — Site-wide */}
        <OrganizationSchema
          name={siteConfig.name}
          url={siteConfig.url}
          description={siteConfig.description}
          logo={siteConfig.ogImage}
          knowsAbout={siteAuthor.knowsAbout}
        />

        {/* Person Schema — Author Entity */}
        <PersonSchema
          name={siteAuthor.name}
          url={`${siteConfig.url}/about`}
          image={`${siteConfig.url}${siteAuthor.image}`}
          jobTitle={siteAuthor.jobTitle}
          id={PERSON_ID}
          affiliations={[
            { name: siteConfig.name, url: siteConfig.url, id: ORG_ID },
            OVITECH
          ]}
          description={siteAuthor.bio}
          knowsAbout={siteAuthor.knowsAbout}
          sameAs={siteAuthor.sameAs}
        />
      </head>
      <body
        className={`${inter.variable} ${sora.variable} font-sans antialiased min-h-screen flex flex-col`}
      >
        {/* Google Tag Manager (noscript) — must stay in body for non-JS users */}
        <noscript>
          <iframe 
            src="https://www.googletagmanager.com/ns.html?id=GTM-N7VXC8SG"
            height="0" 
            width="0" 
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        
        <ThemeProvider
          attribute="class"
          // The site has no theme switch and several pages are designed for a light
          // background only, so a "dark" value saved by an older version is ignored.
          forcedTheme="light"
          disableTransitionOnChange
        >
          <SiteHeader />
          <main className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <Toaster />
          <Analytics />
        </ThemeProvider>

        {/* Google Tag Manager. lazyOnload: waits until the page has fully
            loaded. gtag below sends the page view, so nothing is lost. */}
        <Script
          id="gtm-script"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'\u0026l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-N7VXC8SG');
            `,
          }}
        />

        {/* Google AdSense. Used to load from <head> and pulled roughly 380 KB
            (ad code plus the consent message) ahead of first paint on every
            page. lazyOnload fetches it once the page has loaded, so content
            paints first and ads fill in straight after. */}
        <Script
          id="adsense"
          strategy="lazyOnload"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2091805600804724"
          crossOrigin="anonymous"
        />

        {/* Tawk.to live chat. Nobody opens chat in the first second, so it
            loads after the page instead of competing with the content. */}
        <Script
          id="tawk"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              (function(){
                var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
                s1.async=true;
                s1.src='https://embed.tawk.to/6a6f2e0f114a271d4a8d8bfc/1jv14nrr2';
                s1.charset='UTF-8';
                s1.setAttribute('crossorigin','*');
                s0.parentNode.insertBefore(s1,s0);
              })();
            `,
          }}
        />

        {/* Google Analytics. Stays afterInteractive so quick visits are still counted. */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-3P7JSPHQ39"
          strategy="afterInteractive"
        />
        <Script
          id="ga-config"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-3P7JSPHQ39');
            `,
          }}
        />
      </body>
    </html>
  );
}
