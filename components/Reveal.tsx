'use client';
import {motion,useReducedMotion} from 'framer-motion';
export function Reveal({children,className='',delay=0}:{children:React.ReactNode;className?:string;delay?:number}){
 const reduced=useReducedMotion();
 return <motion.div className={className} initial={false} whileInView={reduced?undefined:{y:[14,0],opacity:[.83,1]}} viewport={{once:true,amount:.14}} transition={{duration:.7,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>
}
