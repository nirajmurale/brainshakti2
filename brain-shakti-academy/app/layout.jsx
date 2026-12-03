import "./globals.css";

export const metadata = {
  title: "Brain Power 10X | Free Live Webinar for Parents & Children 5–17 | Brain Shakti Academy",
  description: "A free, live, interactive webinar in Telugu and simple English for parents and children aged 5–17. Discover Brain Yoga, Intuition & Blindfold Training and holistic development with Sriramalakshmi Vegi.",
  openGraph: {
    title: "Brain Power 10X | Free Live Webinar | Brain Shakti Academy",
    description: "Your child has extraordinary potential. Are we nurturing it? Free live webinar for parents and children aged 5–17.",
    type: "website",
    url: "https://www.sriramalakshmi.com/brain-power-10x",
  },
  icons: { icon: "/images/brand/emblem.jpg" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#3B0757",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("bsa-lang")!=="en"){var d=document.documentElement;d.classList.add("i18n-pending");setTimeout(function(){d.classList.remove("i18n-pending")},2500)}}catch(e){}',
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=Noto+Sans+Telugu:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
