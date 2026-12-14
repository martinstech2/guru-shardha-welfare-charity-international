import type {Metadata} from 'next';
import {photoUrl} from './photography';
export const organization='Guru Shardha Welfare Charity International';
export const venture='Guru Shardha Welfare Charity';
export const ventureUrl='https://gurushardhawelfarecharity.com/';
export const relationship='Guru Shardha Welfare Charity is a venture of Guru Shardha Welfare Charity International.';
export const description='Guru Shardha Welfare Charity International brings together business activities in food production, trucking and transportation, and clothing and apparel, alongside its charitable venture, Guru Shardha Welfare Charity.';
export const email='info@gurushardhawelfarecharity.com';
export const phones=[{label:'+1 403-975-0417',href:'tel:+14039750417'},{label:'+1 403-463-0301',href:'tel:+14034630301'},{label:'+1 587-443-6598',href:'tel:+15874436598'},{label:'+1 844-528-0110',href:'tel:+18445280110'}];
export const virtualAddress='Calgary, Alberta, Canada — Virtual Office Address';
export const links=[{label:'Home',href:'/'},{label:'About Us',href:'/about-us'},{label:'Blogs',href:'/blogs'},{label:'Partners',href:'/partners'},{label:'Contact Us',href:'/contact-us'}];
export const logo='/media/official-logo.png';
export const photos={hero:photoUrl('hero'),heroFood:photoUrl('heroFood'),heroApparel:photoUrl('heroApparel'),venture:photoUrl('venture'),ventureAbout:photoUrl('ventureAbout'),partners:photoUrl('partners')};
export const sectors=[
 {id:'food-production',title:'Food Production',eyebrow:'Food & manufacturing',description:'Our food production business area encompasses interests in the preparation, processing, manufacturing and packaging of food products. We welcome inquiries concerning food production and related commercial opportunities.',detail:'This sector brings together activities related to making and preparing food products for distribution. Product ranges, production arrangements, specifications and commercial terms can be discussed directly with our team.',image:photoUrl('food'),aboutImage:photoUrl('aboutFood')},
 {id:'trucking-transportation',title:'Trucking & Transportation',eyebrow:'Freight & logistics',description:'Our transportation business area centres on commercial trucking, freight movement and the logistics that connect goods with their destinations. Contact us to discuss transportation and distribution requirements.',detail:'This area addresses the movement and distribution of goods through trucking and transportation activities. Freight requirements, routes, scheduling, coverage and service arrangements are subject to confirmation with our team.',image:photoUrl('transport'),aboutImage:photoUrl('aboutTransport')},
 {id:'clothing-apparel',title:'Clothing & Apparel',eyebrow:'Garments & textiles',description:'Our apparel business area relates to clothing, textiles and garment production, connecting the materials and manufacturing processes behind finished apparel with commercial opportunities.',detail:'Clothing and apparel encompasses interests in textiles, garment preparation and manufacturing. Product specifications, materials, sourcing arrangements and order requirements can be discussed through a business inquiry.',image:photoUrl('apparel'),aboutImage:photoUrl('aboutApparel')}
] as const;
export const ventureActivities=['Education and practical training','Employment readiness and career guidance','Community and family support','Mental wellbeing and charitable outreach'];
export function baseUrl(){return new URL(process.env.NEXT_PUBLIC_SITE_URL||(process.env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL:'https://guru-shardha-welfare-charity-intern.vercel.app'))}
export function metadata(title:string,summary:string,path:string,image:string=logo):Metadata{const url=new URL(image,baseUrl()).href;return {title,description:summary,alternates:{canonical:path},openGraph:{title:title+' | '+organization,siteName:organization,locale:'en_CA',description:summary,url:path,images:[{url}],type:'website'},twitter:{card:'summary_large_image',title,description:summary,images:[url]},...(process.env.VERCEL_ENV==='preview'?{robots:{index:false,follow:false}}:{})}}
