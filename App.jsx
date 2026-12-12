import React, { useMemo, useState } from 'react';
import { Home, Clapperboard, Users, UsersRound, Store, Radio, Compass, MessageCircle, Bell, Search, Menu, Plus, Heart, MessageSquare, Share2, Bookmark, MoreHorizontal, Image, Smile, Send, Settings, UserRound, Sun, Moon, X, Play, Sparkles, ShieldCheck } from 'lucide-react';

const initialPosts = [
 {id:1,name:'Sara Ahmed',handle:'@sara.ahmed',time:'18 min ago',avatar:'SA',text:'A little reminder: keep creating, keep learning, and keep showing up. ✨ What are you working on today?',likes:128,comments:24,tone:'pink'},
 {id:2,name:'Hamii Developer',handle:'@hamiideveloper',time:'1 hour ago',avatar:'HM',text:'Welcome to HAMII Social! A new place to connect, share ideas and build communities. ❤️',likes:86,comments:19,tone:'red'},
 {id:3,name:'Ali Raza',handle:'@ali.raza',time:'3 hours ago',avatar:'AR',text:'Weekend inspiration: learn something new, help someone, and take a moment to enjoy the little things.',likes:54,comments:8,tone:'blue'}
];
const nav = [
 ['Home',Home],['Reels',Clapperboard],['Friends',Users],['Groups',UsersRound],['Marketplace',Store],['Live',Radio],['Explore',Compass],['Messages',MessageCircle],['Notifications',Bell]
];
function Avatar({initials='HM',tone='red',small=false}){return <div className={`avatar ${tone} ${small?'small':''}`}>{initials}</div>}
function App(){
 const [active,setActive]=useState('Home'); const [posts,setPosts]=useState(initialPosts); const [liked,setLiked]=useState([]); const [saved,setSaved]=useState([]); const [draft,setDraft]=useState(''); const [showComposer,setShowComposer]=useState(false); const [query,setQuery]=useState(''); const [dark,setDark]=useState(false); const [mobileMenu,setMobileMenu]=useState(false);
 const visible=useMemo(()=>posts.filter(p=>(p.name+' '+p.text).toLowerCase().includes(query.toLowerCase())),[posts,query]);
 const publish=()=>{if(!draft.trim())return;setPosts([{id:Date.now(),name:'Hamii Developer',handle:'@hamiideveloper',time:'Just now',avatar:'HM',text:draft.trim(),likes:0,comments:0,tone:'red'},...posts]);setDraft('');setShowComposer(false);setActive('Home')};
 const navClick=(n)=>{setActive(n);setMobileMenu(false)};
 return <div className={dark?'app dark':'app'}>
  <header className="topbar"><button className="brand" onClick={()=>navClick('Home')}><span className="brand-mark">H.</span><span>HAMII <b>SOCIAL</b></span></button>
   <div className="search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search HAMII Social"/></div>
   <div className="top-actions"><button className="icon-btn theme-btn" onClick={()=>setDark(!dark)} title="Toggle theme">{dark?<Sun/>:<Moon/>}</button><button className="icon-btn" onClick={()=>navClick('Messages')}><MessageCircle/></button><button className="icon-btn notification" onClick={()=>navClick('Notifications')}><Bell/><i/></button><Avatar initials="HM" small/></div>
   <button className="icon-btn mobile-menu" onClick={()=>setMobileMenu(!mobileMenu)}><Menu/></button>
  </header>
  <div className="layout">
   <aside className={`sidebar ${mobileMenu?'open':''}`}><div className="side-profile"><Avatar initials="HM"/><div><strong>Hamii Developer</strong><span>@hamiideveloper</span></div></div>
    <button className="create-btn" onClick={()=>setShowComposer(true)}><Plus size={19}/> Create post</button>
    <div className="nav-label">MENU</div>{nav.map(([n,I])=><button key={n} className={`nav-item ${active===n?'selected':''}`} onClick={()=>navClick(n)}><I size={19}/><span>{n}</span>{n==='Notifications'&&<em>3</em>}</button>)}
    <div className="side-bottom"><button className="nav-item" onClick={()=>navClick('Profile')}><UserRound size={19}/>Profile</button><button className="nav-item" onClick={()=>navClick('Settings')}><Settings size={19}/>Settings</button><div className="side-note"><ShieldCheck size={16}/><span>Share kindly. Stay safe.</span></div></div>
   </aside>
   <main className="content">
    <div className="mobile-heading"><h2>{active}</h2><span className="beta">BETA PREVIEW</span></div>
    {active==='Home'?<><div className="welcome"><div><span className="eyebrow">YOUR COMMUNITY, YOUR SPACE</span><h1>Good to see you, <span>Hamii.</span></h1><p>Catch up with people and things that matter.</p></div><button className="primary" onClick={()=>setShowComposer(true)}><Plus size={18}/> Create post</button></div>
      <section className="stories"><div className="section-head"><h3>Stories</h3><button onClick={()=>navClick('Explore')}>See all</button></div><div className="story-row"><button className="story add-story" onClick={()=>setShowComposer(true)}><span className="story-ring"><Plus/></span><small>Add story</small></button>{[['SA','Sara','pink'],['AR','Ali','blue'],['MK','Mariam','purple'],['ZA','Zain','orange'],['FH','Fatima','green']].map(([a,n,t])=><button className="story" key={n} onClick={()=>navClick('Stories')}><span className={`story-ring ${t}`}><Avatar initials={a} tone={t}/></span><small>{n}</small></button>)}</div></section>
      <section className="composer-card"><Avatar initials="HM"/><button className="composer-input" onClick={()=>setShowComposer(true)}>What's on your mind, Hamii?</button><button className="composer-media" onClick={()=>setShowComposer(true)}><Image size={19}/><span>Photo</span></button></section>
      <div className="feed-head"><h3>For you</h3><span>Latest updates</span></div>
      <div className="feed">{visible.map(p=><article className="post" key={p.id}><div className="post-head"><Avatar initials={p.avatar} tone={p.tone}/><div className="post-author"><strong>{p.name}</strong><span>{p.handle} · {p.time}</span></div><button className="more"><MoreHorizontal/></button></div><p className="post-text">{p.text}</p><div className={`post-art ${p.tone}`}><span>{p.id===2?'WELCOME TO HAMII SOCIAL':'A SPACE TO BE YOU'}</span><b>{p.id===2?'Connect. Share. Explore.':'Create something meaningful.'}</b><small>HAMII SOCIAL</small></div><div className="post-stats"><span>❤️ {p.likes+(liked.includes(p.id)?1:0)} likes</span><span>{p.comments} comments</span></div><div className="post-actions"><button className={liked.includes(p.id)?'is-liked':''} onClick={()=>setLiked(v=>v.includes(p.id)?v.filter(x=>x!==p.id):[...v,p.id])}><Heart size={18}/><span>Like</span></button><button onClick={()=>navClick('Messages')}><MessageSquare size={18}/><span>Comment</span></button><button onClick={()=>navigator.clipboard?.writeText(location.href)}><Share2 size={18}/><span>Share</span></button><button className={saved.includes(p.id)?'is-liked':''} onClick={()=>setSaved(v=>v.includes(p.id)?v.filter(x=>x!==p.id):[...v,p.id])}><Bookmark size={18}/><span>Save</span></button></div></article>)}</div>
    </>:<section className="placeholder"><div className="placeholder-icon"><Sparkles size={30}/></div><span className="eyebrow">HAMII SOCIAL</span><h1>{active}</h1><p>This section is included in the platform plan. Its full backend-powered functionality will be built in the next development phases.</p><button className="primary" onClick={()=>navClick('Home')}>Back to Home</button></section>}
   </main>
   <aside className="rightbar"><section className="right-card"><div className="section-head"><h3>People you may know</h3><button onClick={()=>navClick('Friends')}>See all</button></div>{[['AR','Ali Raza','2 mutual friends','blue'],['MK','Mariam Khan','5 mutual friends','purple'],['ZA','Zain Ahmed','1 mutual friend','orange']].map(([a,n,m,t])=><div className="person" key={n}><Avatar initials={a} tone={t}/><div><strong>{n}</strong><span>{m}</span></div><button className="follow" onClick={e=>e.currentTarget.textContent='Requested'}>+</button></div>)}</section>
    <section className="right-card trend-card"><div className="section-head"><h3>Trending topics</h3><Compass size={17}/></div>{[['#HAMII SOCIAL','1.2K posts'],['#CreativeCommunity','845 posts'],['#WebDevelopment','620 posts']].map(([t,c])=><div className="trend" key={t}><strong>{t}</strong><span>{c}</span></div>)}</section>
    <div className="footer-links">About · Privacy · Terms · Help<br/>© 2026 HAMII Social</div>
   </aside>
  </div>
  {showComposer&&<div className="modal-backdrop" onClick={()=>setShowComposer(false)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><h3>Create a post</h3><button className="icon-btn" onClick={()=>setShowComposer(false)}><X/></button></div><div className="modal-user"><Avatar initials="HM"/><div><b>Hamii Developer</b><span>Public audience</span></div></div><textarea autoFocus value={draft} onChange={e=>setDraft(e.target.value)} placeholder="What would you like to share?"/><div className="modal-tools"><span><Image size={18}/> Photo / video (coming soon)</span><span><Smile size={18}/> Feeling</span></div><button className="primary publish" disabled={!draft.trim()} onClick={publish}><Send size={17}/> Publish</button></div></div>}
 </div>
}
export default App;