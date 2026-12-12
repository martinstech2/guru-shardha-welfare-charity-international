import type { Metadata } from 'next';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/fraunces/wght-italic.css';
import '@fontsource-variable/manrope';
import './globals.css';
import Header from '../components/Header';
import { Footer } from '../components/Shared';
import { baseUrl,organization,email,logo,phones } from '../lib/site';
export const metadata:Metadata={metadataBase:baseUrl(),title:{default:organization,template:'%s | '+organization},description:'Community-focused nonprofit supporting mental wellbeing, education, youth development and practical opportunities.',openGraph:{siteName:organization,locale:'en_CA',type:'website'},icons:{icon:logo}};
export default function RootLayout({children}:{children:React.ReactNode}){const structured={'@context':'https://schema.org','@type':'Organization',name:organization,url:baseUrl().href,logo,email,telephone:phones[0].label};return <html lang="en-CA"><body><a className="skip" href="#main-content">Skip to content</a><Header/><main id="main-content">{children}</main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,'\\u003c')}}/></body></html>}
