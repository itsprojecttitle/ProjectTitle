import React, { useState, useRef } from "react";
const catalog = [{"title": "EHSI - Y.B (feat. Brooklyn Lodovico & Ceebo)", "id": "VhwKddvwxAk"}, {"title": "PROJECTTITLE | ELZ LAURENT", "id": "lINkDzNWKIs"}, {"title": "Hawsa - DOUBLE AGENT / AMAZON (Dir. ProjectTitle)", "id": "YvkWl7kLLEA"}, {"title": "Reekz - INCH vs MILE (Dir. ProjectTitle)", "id": "DhI3eWrMNLI"}, {"title": "18k.Santana - New Foreign (OFFICIAL MUSIC VIDEO)", "id": "nNdP0E6SGG8"}, {"title": "DON'T STUTTER | PASSIVE", "id": "FiCyTmv6XRI"}, {"title": "SYST7M | DON'T STUTTER", "id": "ydjeCVvDOO0"}, {"title": "RINSA MALONE x BAKEZ x KRXZE x YS - CAUGHT IN THE MIX (PROD by KLEO)", "id": "s5Z0xc2Dtak"}, {"title": "PROJECTTITLE | KEKOTO", "id": "WIX7eP3in0M"}, {"title": "PROJECTTITLE | 2BITFLAWLESS", "id": "2UmsNEwMaQ4"}, {"title": "raychi - jane norman music video", "id": "c7l0qwc1lhQ"}];
// Private films remain documented, not presented as playable portfolio work.
const films = catalog.filter(film => film.id !== "YvkWl7kLLEA");
export default function Media(){
 const [active,setActive]=useState(films[0]); const player=useRef(null);
 const embed="https://www.youtube-nocookie.com/embed/"+active.id+"?rel=0&autoplay=1&mute=1";
 return <section className="pt-media"><div className="pt-media-inner">
 <div className="pt-media-top"><a className="pt-media-back" href="/">← All stories</a><p className="pt-media-kicker">PROJECTTITLE PRODUCTIONS</p><h1>Media<span>.</span></h1></div>
 <div className="pt-media-player" ref={player}><div className="pt-media-frame"><iframe src={embed} title={active.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div><div className="pt-media-player-info"><h2>{active.title}</h2><a href={"https://www.youtube.com/watch?v="+active.id} target="_blank" rel="noopener noreferrer">YouTube →</a></div></div>
 <div className="pt-media-headline"><h2>Films &amp; music videos</h2><span>{films.length} videos</span></div>
 <div className="pt-media-grid">{films.map(film=><button className="pt-media-card" key={film.id} type="button" aria-pressed={active.id===film.id} onClick={()=>{setActive(film);player.current?.scrollIntoView({block:"start",behavior:"smooth"})}}><img src={"https://img.youtube.com/vi/"+film.id+"/hqdefault.jpg"} alt={film.title} loading="lazy"/><strong>{film.title}</strong></button>)}</div></div></section>;
}
