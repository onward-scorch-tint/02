'use client';
import * as Dialog from "@radix-ui/react-dialog";
import {useMemo,useState} from "react";
import Link from "next/link";

export default function SearchPanel({stories,onClose}) {
  const [query,setQuery]=useState("");
  const matches=useMemo(()=>{
    const terms=query.trim().toLowerCase().split(/\\s+/).filter(Boolean);
    if(!terms.length)return [];
    return stories.map(s=>({...s,score:terms.reduce((n,t)=>n+([s.title,s.category].join(" ").toLowerCase().includes(t)?3:0)+(s.deck.toLowerCase().includes(t)?1:0),0)}))
      .filter(s=>s.score>0).sort((a,b)=>b.score-a.score).slice(0,8);
  },[query,stories]);

  return <Dialog.Root open onOpenChange={open=>{if(!open)onClose();}}>
    <Dialog.Portal>
      <Dialog.Overlay className="search-overlay"/>
      <Dialog.Content className="search-panel" id="site-search-panel">
        <div className="search-panel-inner">
          <div className="search-panel-heading">
            <Dialog.Title>Search Dayline</Dialog.Title>
            <Dialog.Description>Search stories, topics and desks</Dialog.Description>
          </div>
          <div className="search-input-wrap">
            <input id="site-search" type="search" autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="What do you want to understand?"/>
            <Dialog.Close asChild><button type="button" aria-label="Close search">×</button></Dialog.Close>
          </div>
          <div className="search-hint">PRESS ESC TO CLOSE · CTRL / ⌘ + K TO SEARCH</div>
          {query.trim()&&<div className="search-results" aria-live="polite">{matches.length?matches.map(s=><Link href={`/story/${s.slug}/`} key={s.slug} onClick={onClose}><span>{s.category}</span><strong>{s.title}</strong><span className="search-result-arrow">↗</span></Link>):<p>No stories found. Try a broader topic or another keyword.</p>}</div>}
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}
