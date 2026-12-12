import Image from 'next/image';
import {photoInfo} from '../lib/photography';
export function Photo({src,alt,className='',sizes='(max-width: 760px) 100vw, 50vw',priority=false}:{src:string;alt?:string;className?:string;sizes?:string;priority?:boolean}){
 const info=photoInfo(src);
 return <div className={'photo '+className}><Image src={src} alt={alt??info?.alt??''} fill sizes={sizes} quality={85} priority={priority} style={{objectPosition:info?.focus??'center'}}/></div>
}
