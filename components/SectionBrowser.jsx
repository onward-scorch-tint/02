'use client';
import * as Select from "@radix-ui/react-select";
import {useMemo,useState} from "react";
import StoryCard from "./StoryCard";

function SortSelect({value,onChange}) {
  return <Select.Root value={value} onValueChange={onChange}>
    <Select.Trigger className="section-sort" aria-label="Sort stories">
      <Select.Value/>
      <Select.Icon aria-hidden="true">⌄</Select.Icon>
    </Select.Trigger>
    <Select.Portal>
      <Select.Content className="sort-select-content" position="popper" sideOffset={6}>
        <Select.Viewport>
          <Select.Item className="sort-select-item" value="newest"><Select.ItemText>Newest first</Select.ItemText><Select.ItemIndicator>✓</Select.ItemIndicator></Select.Item>
          <Select.Item className="sort-select-item" value="oldest"><Select.ItemText>Oldest first</Select.ItemText><Select.ItemIndicator>✓</Select.ItemIndicator></Select.Item>
        </Select.Viewport>
      </Select.Content>
    </Select.Portal>
  </Select.Root>;
}

export default function SectionBrowser({stories}) {
  const [query,setQuery]=useState("");
  const [sort,setSort]=useState("newest");
  const filtered=useMemo(()=>stories.filter(s=>`${s.title} ${s.deck} ${s.category}`.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a,b)=>sort==="oldest"?a.isoDate.localeCompare(b.isoDate):b.isoDate.localeCompare(a.isoDate)),[stories,query,sort]);
  return <>
    <div className="section-tools">
      <label className="section-search"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.7"/><path d="m12.8 12.8 4.1 4.1"/></svg><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Filter stories in this section…" aria-label="Filter stories"/></label>
      <SortSelect value={sort} onChange={setSort}/>
    </div>
    <div className="section-all-heading"><span>{query?"SEARCH RESULTS":"ALL STORIES"}</span><span>{filtered.length} OF {stories.length} STORIES</span></div>
    <div className="section-cards">{filtered.length?filtered.map(s=><StoryCard story={s} variant="compact" key={s.slug}/>):<div className="section-empty">No stories match that filter. Try another keyword.</div>}</div>
  </>;
}
