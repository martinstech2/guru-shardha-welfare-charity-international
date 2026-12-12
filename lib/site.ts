import type { Metadata } from 'next';
import { photoUrl } from './photography';
export const organization = 'Guru Shardha Welfare Charity International';
export const email = 'info@gurushardhawelfarecharity.com';
export const phones = [{label:'+1 403-975-0417',href:'tel:+14039750417'},{label:'+1 403-463-0301',href:'tel:+14034630301'},{label:'+1 587-443-6598',href:'tel:+15874436598'},{label:'+1 844-528-0110',href:'tel:+18445280110'}];
export const cities = ['Mississauga, Canada','Regina, Canada','Vancouver, Canada','Calgary, Canada'];
export const links = [{label:'Home',href:'/'},{label:'About Us',href:'/about-us'},{label:'Blogs',href:'/blogs'},{label:'Partners',href:'/partners'},{label:'Contact Us',href:'/contact-us'}];
export const logo = 'https://gurushardhawelfarecharity.com/wp-content/uploads/2026/01/cropped-Guru_shardha_logo__1_-removebg-preview.png';
export const photos = {
 hero:photoUrl('hero'), intro:photoUrl('intro'), learning:photoUrl('approach'),
 story:photoUrl('blogCommunity'), career:photoUrl('blogSkills'), interview:photoUrl('blogInterview'), training:photoUrl('blogLearning'),
 about:photoUrl('about'), aboutStory:photoUrl('story'), partners:photoUrl('partners'), impact:photoUrl('impact'),
};
export function baseUrl(){const configured=process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL : 'http://localhost:3000');return new URL(configured)}
export function metadata(title:string,description:string,path:string,image:string=photos.hero):Metadata{return {title,description,alternates:{canonical:path},openGraph:{title:title+' | '+organization,siteName:organization,locale:'en_CA',description,url:path,images:[{url:image}],type:'website'},twitter:{card:'summary_large_image',title,description,images:[image]}}}
export function donationUrl(){try{const value=process.env.DONATION_URL;if(!value)return null;const url=new URL(value);return url.protocol==='https:'&&!url.username&&!url.password?url.toString():null}catch{return null}}
export const initiatives=[
  {title:'Mental health & wellbeing',icon:'heart',description:'Compassionate counselling, recovery-oriented guidance and awareness initiatives for people facing emotional challenges.'},
  {title:'Children & young people',icon:'youth',description:'Encouraging confidence, healthy development and life skills through mentorship, supportive activities and early guidance.'},
  {title:'Education & practical learning',icon:'education',description:'Training opportunities that help learners develop usable skills, build independence and explore new possibilities.'},
  {title:'Employment readiness',icon:'work',description:'Career preparation through résumé guidance, interview practice and connections with the wider employment community.'},
  {title:'Community & family support',icon:'community',description:'Connecting individuals and families with practical assistance, essential resources and community-based support.'},
  {title:'Volunteering & outreach',icon:'hands',description:'Creating ways for people to contribute their time, experience and care to community-led activities.'}
] as const;
export const values=[{title:'Compassion',description:'Meet people with empathy, patience and respect.'},{title:'Integrity',description:'Be open about our work and responsible with resources.'},{title:'Inclusion',description:'Make belonging and dignity central to every conversation.'},{title:'Empowerment',description:'Help people build the confidence to shape their own futures.'},{title:'Collaboration',description:'Work alongside communities and partners, not apart from them.'}];
