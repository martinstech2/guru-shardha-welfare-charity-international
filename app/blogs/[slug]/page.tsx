import {notFound} from 'next/navigation';
import type {Metadata} from 'next';
import {articles} from '../../../lib/articles';
import {metadata as pageMetadata} from '../../../lib/site';
import {Photo} from '../../../components/Photo';
import {ContactBand,Eyebrow} from '../../../components/Shared';
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const a=articles.find(x=>x.slug===slug);if(!a)return {robots:{index:false,follow:false}};return pageMetadata(a.title,a.description,'/blogs/'+slug,a.image)}
export default async function Article({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const a=articles.find(x=>x.slug===slug);if(!a)notFound();return <><article className="article shell editorial-article"><Eyebrow>{a.category}</Eyebrow><div className="article-heading"><h1>{a.title}</h1><p className="lead">{a.description}</p></div>{a.date&&<time dateTime={a.date}>{a.date}</time>}<Photo src={a.image} className="article-hero" priority sizes="100vw"/><div className="article-copy">{a.sections.map(s=><section key={s.heading}><h2>{s.heading}</h2><p>{s.body}</p></section>)}</div></article><ContactBand/></>}
