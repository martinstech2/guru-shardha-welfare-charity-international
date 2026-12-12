import Link from 'next/link';
import {notFound} from 'next/navigation';
import type {Metadata} from 'next';
import {ArrowLeft,ArrowUpRight} from 'lucide-react';
import {articles} from '../../../lib/articles';
import {metadata as pageMetadata,organization,baseUrl} from '../../../lib/site';
import {Photo} from '../../../components/Photo';
import {photoUrl,type ImageKey} from '../../../lib/photography';
const articlePhotos:Record<string,ImageKey>={'stronger-communities-through-opportunity':'articleCommunity','five-skills-for-workplace-confidence':'articleSkills','prepare-for-your-first-job-interview':'articleInterview','learning-that-opens-doors':'articleLearning'};
import {ContactBand,Eyebrow} from '../../../components/Shared';
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}))}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const a=articles.find(x=>x.slug===slug);if(!a)return {};return {...pageMetadata(a.title,a.description,'/blogs/'+slug,a.image),openGraph:{type:'article',siteName:organization,locale:'en_CA',title:a.title,description:a.description,url:'/blogs/'+slug,images:[{url:a.image}],...(a.date?{publishedTime:a.date}:{})}}}
export default async function Article({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const a=articles.find(x=>x.slug===slug);if(!a)notFound();const json={'@context':'https://schema.org','@type':'Article',headline:a.title,description:a.description,image:a.image,publisher:{'@type':'Organization',name:organization},mainEntityOfPage:new URL('/blogs/'+slug,baseUrl()).href,...(a.date?{datePublished:a.date}:{})};return <><article className="article shell editorial-article"><Link className="text-link" href="/blogs"><ArrowLeft size={16}/> All articles</Link><Eyebrow>{a.category}</Eyebrow><div className="article-heading"><h1>{a.title}</h1><p className="lead">{a.description}</p></div>{a.date&&<time dateTime={a.date}>{a.date}</time>}<Photo src={articlePhotos[a.slug]?photoUrl(articlePhotos[a.slug]):a.image} className="article-hero" priority sizes="100vw"/><p className="image-note">Illustrative photography</p><div className="article-copy">{a.sections.map(s=><section key={s.heading}><h2>{s.heading}</h2><p>{s.body}</p></section>)}</div><div className="related"><h2>Continue reading</h2>{articles.filter(x=>x.slug!==slug).map(x=><Link href={'/blogs/'+x.slug} key={x.slug}>{x.title}<ArrowUpRight size={18}/></Link>)}</div><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(json).replace(/</g,'\\u003c')}}/></article><ContactBand/></>}
