export type Article={slug:string;title:string;category:string;description:string;image:string;date?:string;sections:{heading:string;body:string}[]};
export const articles:Article[]=[];
export const categories=['All articles'];
