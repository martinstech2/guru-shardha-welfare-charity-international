import manifest from '../content/photography.json';
export const imagery=manifest;
export type ImageKey=keyof typeof imagery;
export function photoUrl(key:ImageKey){return '/media/'+key+'.webp'}
export function photoInfo(src:string){const key=src.match(/\/media\/([A-Za-z]+)\.webp$/)?.[1] as ImageKey|undefined;return key?imagery[key]:undefined}
