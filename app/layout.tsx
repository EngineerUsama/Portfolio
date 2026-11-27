import type { Metadata, Viewport } from "next";
import { Anton, Caveat_Brush, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const brush = Caveat_Brush({ weight: "400", subsets: ["latin"], variable: "--font-brush", display: "swap" });

export const metadata: Metadata = {
  title: "Engr. Usama | Data Analyst & Power BI Developer",
  description:
    "Portfolio of Engr. Usama: regulatory reporting, Power BI dashboards and data engineering for banks, retailers and fuel businesses.",
  metadataBase: new URL("https://portfoliousama.vercel.app"),
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

/*
 * Runs before first paint. Decides whether the robot agents build the page.
 *   ?agents=on  forces the animation (even with reduced motion)
 *   ?agents=off turns it off
 * Otherwise: the saved choice, then the reduced motion setting.
 * A failsafe removes build mode if the engine never starts.
 */
const headScript = `(function(){try{
var d=document.documentElement;
if('scrollRestoration' in history)history.scrollRestoration='manual';
var q=new URLSearchParams(location.search).get('agents');
var saved=null;try{saved=localStorage.getItem('agents')}catch(e){}
var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var on=q==='on'?true:q==='off'?false:saved==='off'?false:saved==='on'?true:!rm;
if(on){d.classList.add('build-mode');
setTimeout(function(){if(!window.__engineReady){d.classList.remove('build-mode')}},8000)}
}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${anton.variable} ${geist.variable} ${geistMono.variable} ${brush.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
