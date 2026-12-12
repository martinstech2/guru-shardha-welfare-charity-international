'use client';
import { motion,useReducedMotion } from 'framer-motion';
export function Reveal({children,className=''}:{children:React.ReactNode;className?:string}){const reduced=useReducedMotion();return <motion.div className={className} initial={false} whileInView={reduced?undefined:{y:[8,0]}} viewport={{once:true,amount:.15}} transition={{duration:.45,ease:'easeOut'}}>{children}</motion.div>}
