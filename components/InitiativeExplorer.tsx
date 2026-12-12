import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {initiatives} from '../lib/site';
import {photoUrl,type ImageKey} from '../lib/photography';
import {Photo} from './Photo';
import {Reveal} from './Reveal';
const keys:ImageKey[]=['wellbeing','youth','education','employment','family','volunteer'];
const labels=['A listening ear','Room to grow','Skills for life','A step toward work','Practical care','Give your time'];
export function InitiativeExplorer(){return <div className="initiative-mosaic">{initiatives.map((item,i)=><Reveal key={item.title} className={'initiative-tile tile-'+(i+1)} delay={i%2*.07}><article className="initiative-card"><div className="initiative-media"><Photo src={photoUrl(keys[i])} className="initiative-image" sizes="(max-width: 760px) 100vw, (max-width: 1050px) 50vw, 42vw"/><span className="tile-number">0{i+1}</span></div><div className="initiative-body"><p className="tile-kicker">{labels[i]}</p><h3>{item.title}</h3><p>{item.description}</p><Link aria-label={'Ask about '+item.title} className="initiative-link" href={'/contact-us?subject='+encodeURIComponent(item.title)+'#inquiry'}><span>Find out more</span><span className="round-arrow"><ArrowUpRight size={19}/></span></Link></div></article></Reveal>)}</div>}
