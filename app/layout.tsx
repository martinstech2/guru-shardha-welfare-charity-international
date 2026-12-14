import type { Metadata } from 'next';
import '@fontsource/newsreader/400.css';
import '@fontsource/newsreader/400-italic.css';
import '@fontsource/newsreader/500.css';
import '@fontsource-variable/dm-sans';
import './globals.css';
import './brand.generated.css';
import './visual-v4.css';
import './international.css';
import Header from '../components/Header';
import { Footer } from '../components/Shared';
import { baseUrl,organization,logo,description,venture,ventureUrl } from '../lib/site';
export const metadata:Metadata={metadataBase:baseUrl(),title:{default:organization,template:'%s | '+organization},description,openGraph:{siteName:organization,locale:'en_CA',type:'website',description,images:[{url:new URL(logo,baseUrl()).href}]},icons:{icon:logo},...(process.env.VERCEL_ENV==='preview'?{robots:{index:false,follow:false}}:{})};
export default function RootLayout({children}:{children:React.ReactNode}){const structured={'@context':'https://schema.org','@type':'Organization',name:organization,url:baseUrl().href,logo:new URL(logo,baseUrl()).href,description,subOrganization:{'@type':'Organization',name:venture,url:ventureUrl}};return <html lang="en-CA"><body><a className="skip" href="#main-content">Skip to content</a><Header/><main id="main-content">{children}</main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,'\\u003c')}}/></body></html>}
