import type { ImgHTMLAttributes } from 'react'
import widths from './imageWidths.json'
const widthMap: Record<string,number> = widths
const originals = import.meta.glob('../assets/**/*.webp', {eager:true, import:'default',query:'?url'}) as Record<string,string>
const smallByLarge = new Map<string,{url:string;smallWidth:number;largeWidth:number}>()
for(const name of Object.keys(originals)){
  if(name.endsWith('-640.webp')){
    const large=originals[name.replace('-640.webp','.webp')]
    if(large)smallByLarge.set(large,{url:originals[name],smallWidth:widthMap[name],largeWidth:widthMap[name.replace('-640.webp','.webp')]})
  }
}
export default function ResponsiveImage({src,alt,loading,sizes,...rest}:ImgHTMLAttributes<HTMLImageElement>){
 const small=src ? smallByLarge.get(src) : undefined
 return <img src={src} alt={alt ?? ''} loading={loading ?? 'lazy'} decoding='async' srcSet={small && small.smallWidth && small.largeWidth ? small.url+' '+small.smallWidth+'w, '+src+' '+small.largeWidth+'w':undefined} sizes={small ? (sizes ?? '(max-width: 767px) 100vw, 50vw') : undefined} {...rest}/>
}
