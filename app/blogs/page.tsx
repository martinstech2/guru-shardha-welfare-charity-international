import { BlogGrid } from '../../components/BlogGrid';
import { PageHero } from '../../components/Shared';
import { metadata as pageMetadata } from '../../lib/site';
export const metadata=pageMetadata('Blogs','Read practical insights on community support, education and career readiness.','/blogs');
export default function Blogs(){return <><PageHero tag="Blogs" title="Ideas that help communities grow." description="Thoughtful perspectives on opportunity, community wellbeing, education and preparing for the world of work."/><section className="section journal-section"><div className="shell"><BlogGrid/></div></section></>}
