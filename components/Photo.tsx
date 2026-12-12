'use client';
import Image from 'next/image';
import { useState } from 'react';
import { photoInfo } from '../lib/photography';
export function Photo({src,alt,className='',sizes='(max-width: 740px) 100vw, 50vw',priority=false}:{src:string;alt?:string;className?:string;sizes?:string;priority?:boolean}){
 const [direct,setDirect]=useState(false);const [failed,setFailed]=useState(false);const info=photoInfo(src);
 const description=alt??info?.alt??'';
 return <div className={'photo '+className}>{!failed?<Image src={src} alt={description} fill sizes={sizes} quality={85} priority={priority} unoptimized={direct} style={{objectPosition:info?.focus??'center'}} onError={()=>{if(!direct)setDirect(true);else setFailed(true)}}/>:<div className="photo-fallback" role="img" aria-label={description}><span>Photograph unavailable</span></div>}</div>
}
