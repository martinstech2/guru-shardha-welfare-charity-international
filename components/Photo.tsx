'use client';
import Image from 'next/image';
import { useState } from 'react';
export function Photo({src,alt='',className='',sizes='(max-width: 700px) 100vw, 50vw',priority=false}:{src:string;alt?:string;className?:string;sizes?:string;priority?:boolean}){const [failed,setFailed]=useState(false);return <div className={'photo '+className}>{!failed?<Image src={src} alt={alt} fill sizes={sizes} quality={85} priority={priority} onError={()=>setFailed(true)}/>:<div className="photo-fallback" aria-label={alt||undefined} role={alt?'img':undefined}/>}</div>}
