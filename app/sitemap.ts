import type {MetadataRoute} from 'next';
import {baseUrl,links} from '../lib/site';
import {articles} from '../lib/articles';
export default function sitemap():MetadataRoute.Sitemap {return [...links.map(l=>l.href),'/privacy-policy',...articles.map(a=>'/blogs/'+a.slug)].map(path=>({url:new URL(path,baseUrl()).href}))}
