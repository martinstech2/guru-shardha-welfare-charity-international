'use client';
import {useState} from 'react';
import {ArrowRight,ArrowUpRight} from 'lucide-react';
import Link from 'next/link';
import {initiatives} from '../lib/site';
import {photoUrl,type ImageKey} from '../lib/photography';
import {Photo} from './Photo';
const keys:ImageKey[]=['wellbeing','youth','education','employment','family','volunteer'];
export function InitiativeExplorer(){const [selected,setSelected]=useState(0);return <div className="explorer"><div className="explorer-menu" aria-label="Explore initiatives">{initiatives.map((item,i)=><button key={item.title} type="button" className={selected===i?'explorer-button current':'explorer-button'} aria-pressed={selected===i} aria-controls="initiative-story" onClick={()=>setSelected(i)}><span className="ordinal">0{i+1}</span><span>{item.title}</span><ArrowRight size={21} aria-hidden/></button>)}</div><div id="initiative-story" aria-live="polite" className="explorer-stage">{initiatives.map((item,i)=><article className="explorer-story" key={item.title} hidden={selected!==i}><Photo src={photoUrl(keys[i])} className="explorer-image" sizes="(max-width: 760px) 100vw, 58vw"/><div className="explorer-caption"><div><span className="kicker">OUR INITIATIVES / 0{i+1}</span><h3>{item.title}</h3><p>{item.description}</p></div><Link aria-label={'Ask about '+item.title} className="circle-link" href={'/contact-us?subject='+encodeURIComponent(item.title)+'#inquiry'}><ArrowUpRight size={23}/></Link></div></article>)}</div></div>}
