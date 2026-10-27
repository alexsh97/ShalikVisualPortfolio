'use client';
import {useEffect,useState} from 'react';
export default function PartnersNav({items}:{items:{id:string;label:string}[]}){
 const [active,setActive]=useState('about');
 useEffect(()=>{
  const update=()=>{let current=items[0].id;for(const item of items){const el=document.getElementById(item.id);if(el&&el.getBoundingClientRect().top<=160)current=item.id;}setActive(current);};
  update();window.addEventListener('scroll',update,{passive:true});
  return ()=>window.removeEventListener('scroll',update);
 },[items]);
 return <nav className="partner-nav" aria-label={items[0].label==='O nas'?'Sekcje podstrony':'Page sections'}>{items.map(item=><a key={item.id} href={'#'+item.id} aria-current={active===item.id?'location':undefined}>{item.label}</a>)}</nav>;
}
