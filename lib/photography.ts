// Licensed, illustrative photography. Never portray stock subjects as charity clients or staff.
export const imageSource = (id:number,width=1600) => 'https://images.pexels.com/photos/'+id+'/pexels-photo-'+id+'.jpeg?auto=compress&cs=tinysrgb&w='+width;
export const imagery = {
 hero:{id:6995201,alt:'Adults sorting food donations together at a community centre',credit:'Julia M Cameron',focus:'53% 47%'},
 intro:{id:6994963,alt:'Volunteers organising donated items at an indoor donation centre',credit:'Julia M Cameron',focus:'50% 44%'},
 wellbeing:{id:3958465,alt:'Two people talking together in a private, comfortable room',credit:'Polina Zimmerman',focus:'50% 45%'},
 youth:{id:5212354,alt:'A teacher assisting children with their classroom activities',credit:'Max Fischer',focus:'50% 45%'},
 education:{id:33714896,alt:'Adult learners attending a workshop',credit:'Matheus Bertelli',focus:'50% 45%'},
 employment:{id:5439376,alt:'Two people discussing documents at an interview table',credit:'Tima Miroshnichenko',focus:'50% 50%'},
 family:{id:6590933,alt:'Hands passing a box of fresh groceries to another person',credit:'cottonbro studio',focus:'50% 54%'},
 volunteer:{id:36713461,alt:'Volunteers working together on an outdoor community cleanup',credit:'Vitaly Gariev',focus:'50% 48%'},
 impact:{id:6646867,alt:'Volunteers passing aid boxes to one another',credit:'RDNE Stock project',focus:'50% 48%'},
 about:{id:7156163,alt:'A group of adults working together to organise donation boxes',credit:'Gustavo Fring',focus:'50% 50%'},
 story:{id:6591151,alt:'Hands organising food and fresh produce for distribution',credit:'cottonbro studio',focus:'50% 55%'},
 approach:{id:5756759,alt:'Adults listening and sharing ideas in a group learning session',credit:'RDNE Stock project',focus:'50% 50%'},
 partners:{id:8117405,alt:'People seated around a table planning together',credit:'Ivan S',focus:'50% 45%'},
 blogCommunity:{id:34612589,alt:'Volunteers organising canned goods at an outdoor food drive',credit:'Caleb Oquendo',focus:'50% 48%'},
 blogSkills:{id:5676744,alt:'Students collaborating around a study table',credit:'Ivan S',focus:'50% 48%'},
 blogInterview:{id:5439157,alt:'People talking in a professional interview setting',credit:'Tima Miroshnichenko',focus:'50% 50%'},
 blogLearning:{id:8199160,alt:'Learners working with laptops and books in a classroom',credit:'Yan Krukau',focus:'50% 48%'},
 articleCommunity:{id:6646778,alt:'Volunteers sorting supplies for a community food drive',credit:'RDNE Stock project',focus:'50% 50%'},
 articleSkills:{id:33714902,alt:'An audience listening to a speaker at a workshop',credit:'Matheus Bertelli',focus:'50% 50%'},
 articleInterview:{id:5439436,alt:'An interviewer reviewing a résumé during a conversation',credit:'Tima Miroshnichenko',focus:'50% 50%'},
 articleLearning:{id:29180875,alt:'A group of adults participating in a learning workshop',credit:'Miguel González',focus:'50% 50%'}
} as const;
export type ImageKey=keyof typeof imagery;
export function photoUrl(key:ImageKey){return imageSource(imagery[key].id,key==='hero'?2000:1600)}
export function photoInfo(src:string){return Object.values(imagery).find(p=>src.includes('/'+p.id+'/'))}
