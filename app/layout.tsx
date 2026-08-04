import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'AgentReady — See Which AI Bots Are Reading Your Website',

  description:
    'Monitor ChatGPT, Claude, GPTBot, and AI crawlers accessing your pricing, demo, contact, and high-value pages.',

  openGraph: {
    title: 'AI Bots Are Visiting Your Website',

    description:
      'See which AI systems access your pricing pages, demos, lead funnels, and high-value content before it impacts your business.',

    url: 'https://agentreadyapp.io',

    siteName: 'AgentReady',

    images: [
      {
        url: '/og-image-v2.png',
        width: 1200,
        height: 630,
        alt: 'AgentReady AI Traffic Dashboard',
      },
    ],

    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',

    title: 'AI Bots Are Visiting Your Website',

    description:
      'Track ChatGPT, Claude, GPTBot, and AI crawler activity hitting your website in real time.',

    images: ['/og-image-v2.png'],
  },

  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window,document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init','1365772492401188');
          fbq('track','PageView');`}
        </Script>
        {children}
      </body>
    </html>
  )
}
