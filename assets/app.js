/* Joseph Cell — Static Site JS */

/* ---------- Mock data with localStorage persistence ---------- */
const STORE_KEY = 'josephCellData_v1';

const seed = {
  teachings: [
    { id: 't1', title: 'Walking in Faith Daily', speaker: 'Pastor John', date: '2025-05-12', tag: 'Faith',
      excerpt: 'Faith is not a feeling, it is a daily decision to trust God.',
      notes: 'Hebrews 11:1 — Now faith is the substance of things hoped for, the evidence of things not seen.\n\nKey points:\n1. Faith is built through the Word.\n2. Faith grows when tested.\n3. Faith pleases God.' },
    { id: 't2', title: 'The Power of Prayer', speaker: 'Sister Mary', date: '2025-05-05', tag: 'Prayer',
      excerpt: 'Prayer changes things — beginning with us.',
      notes: '1 Thess 5:17 — Pray without ceasing.\n\nTypes of prayer: thanksgiving, intercession, supplication, warfare.' },
    { id: 't3', title: 'Joseph: Dreams and Destiny', speaker: 'Pres. David', date: '2025-04-28', tag: 'Identity',
      excerpt: 'God uses our pits to prepare us for palaces.',
      notes: 'Genesis 37–50 — Joseph endured rejection, slavery, false accusation, prison… yet God was with him at every stage.' },
  ],
  questions: [
    { id: 'q1', text: 'How do I hear God’s voice clearly?', author: 'Anonymous', upvotes: 12, approved: true, answer: 'Spend time daily in the Word and quiet prayer. God speaks loudest in a still heart.', replies: [] },
    { id: 'q2', text: 'Is it okay to doubt sometimes?', author: 'Grace', upvotes: 7, approved: true, answer: '', replies: [{ author:'Pastor John', text:'Yes — bring your doubts to God honestly (Mark 9:24).'}] },
    { id: 'q3', text: 'How do I forgive someone who keeps hurting me?', author: 'Anonymous', upvotes: 5, approved: false, answer: '', replies: [] },
  ],
  testimonies: [
    { id: 'te1', author: 'Daniel', date: '2025-05-20', text: 'God answered my prayer for my mother’s healing. Glory to Jesus!' },
    { id: 'te2', author: 'Anonymous', date: '2025-05-18', text: 'I passed my exams after praying with the cell — thank you Joseph Cell!' },
    { id: 'te3', author: 'Esther', date: '2025-05-15', text: 'I found peace after the last sermon on forgiveness. God is faithful.' },
  ],
  announcements: [
    { id: 'a1', title: 'Cell Meeting — Friday 4PM', date: '2025-05-30', body: 'Join us this Friday for worship, the Word, and fellowship in Hall B.' },
    { id: 'a2', title: 'Testimony Night', date: '2025-06-07', body: 'Bring a friend — open mic testimony night next Saturday.' },
  ],
  upvoted: {}, // qid -> true
};

function loadStore(){
  try{ const raw = localStorage.getItem(STORE_KEY); if(raw) return JSON.parse(raw); }catch(e){}
  return JSON.parse(JSON.stringify(seed));
}
function saveStore(s){ localStorage.setItem(STORE_KEY, JSON.stringify(s)); }
let store = loadStore();

/* ---------- Helpers ---------- */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
function fmtDate(d){ try{ return new Date(d).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'});}catch(e){return d;} }
function toast(msg){
  let t = $('#toast');
  if(!t){ t=document.createElement('div'); t.id='toast'; t.style.cssText='position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#0b1e3f;color:#fff;padding:.7rem 1.1rem;border-radius:10px;box-shadow:0 10px 30px -10px rgba(0,0,0,.4);z-index:200;font-size:.9rem;opacity:0;transition:opacity .2s'; document.body.appendChild(t);}
  t.textContent = msg; t.style.opacity='1';
  clearTimeout(t._h); t._h=setTimeout(()=>t.style.opacity='0',2200);
}
function uid(p='id'){return p+'_'+Math.random().toString(36).slice(2,9)}

/* ---------- Nav (mobile toggle + active link) ---------- */
function initNav(){
  const toggle = $('.nav-toggle'); const links = $('.nav-links');
  if(toggle){ toggle.addEventListener('click',()=>links.classList.toggle('open')); }
  const path = location.pathname.split('/').pop() || 'index.html';
  $$('.nav-links a').forEach(a=>{
    if(a.getAttribute('href')===path) a.classList.add('active');
  });
  if(window.lucide) lucide.createIcons();
}

/* ---------- Verse of the Day ---------- */
const verses = [
  { quote:'The Lord is my shepherd; I shall not want.', ref:'Psalm 23:1' },
  { quote:'I can do all things through Christ who strengthens me.', ref:'Philippians 4:13' },
  { quote:'Be still, and know that I am God.', ref:'Psalm 46:10' },
  { quote:'For I know the plans I have for you, declares the Lord.', ref:'Jeremiah 29:11' },
  { quote:'Trust in the Lord with all your heart.', ref:'Proverbs 3:5' },
];
function renderVerse(target){
  const el = $(target); if(!el) return;
  const v = verses[new Date().getDate() % verses.length];
  el.innerHTML = `
    <div class="verse animate-up">
      <div class="badge badge-gold" style="margin-bottom:.75rem">Verse of the Day</div>
      <div class="quote">“${v.quote}”</div>
      <div class="ref">— ${v.ref}</div>
      <div class="mt"><button class="btn btn-gold btn-sm" id="shareVerse"><i data-lucide="share-2" class="icon-sm"></i> Share</button></div>
    </div>`;
  if(window.lucide) lucide.createIcons();
  $('#shareVerse').addEventListener('click', async ()=>{
    const text = `"${v.quote}" — ${v.ref}`;
    try{
      if(navigator.share){ await navigator.share({title:'Verse of the Day', text}); }
      else { await navigator.clipboard.writeText(text); toast('Verse copied!'); }
    }catch(e){}
  });
}

/* ---------- Home stats ---------- */
function renderStats(target){
  const el = $(target); if(!el) return;
  const items = [
    {label:'Members', value: 84, icon:'users'},
    {label:'Teachings', value: store.teachings.length, icon:'book-open'},
    {label:'Testimonies', value: store.testimonies.length, icon:'heart'},
    {label:'Questions', value: store.questions.length, icon:'message-circle-question'},
  ];
  el.innerHTML = items.map((k,i)=>`
    <div class="kpi animate-up delay-${i%4}">
      <i data-lucide="${k.icon}" class="icon icon-md"></i>
      <div class="label">${k.label}</div>
      <div class="value">${k.value}</div>
    </div>`).join('');
  if(window.lucide) lucide.createIcons();
}

/* ---------- Teachings ---------- */
function renderTeachings(target, search=''){
  const el = $(target); if(!el) return;
  const q = search.trim().toLowerCase();
  const list = store.teachings.filter(t => !q || (t.title+t.speaker+t.tag+t.excerpt).toLowerCase().includes(q));
  if(!list.length){ el.innerHTML = `<div class="empty">No teachings match your search.</div>`; return; }
  el.innerHTML = list.map((t,i)=>`
    <article class="card animate-up delay-${i%3}">
      <div class="flex between center wrap" style="margin-bottom:.4rem">
        <span class="badge badge-gold">${t.tag}</span>
        <span class="meta"><i data-lucide="calendar" class="icon-sm"></i> ${fmtDate(t.date)}</span>
      </div>
      <h3>${t.title}</h3>
      <div class="meta"><i data-lucide="mic" class="icon-sm"></i> ${t.speaker}</div>
      <p class="body">${t.excerpt}</p>
      <button class="btn btn-ghost btn-sm" data-open-teaching="${t.id}">Read notes <i data-lucide="arrow-right" class="icon-sm"></i></button>
    </article>`).join('');
  if(window.lucide) lucide.createIcons();
  $$('[data-open-teaching]').forEach(b=>b.addEventListener('click',()=>openTeaching(b.dataset.openTeaching)));
}
function openTeaching(id){
  const t = store.teachings.find(x=>x.id===id); if(!t) return;
  const m = $('#modal'); const body = $('#modalBody');
  body.innerHTML = `
    <button class="close" data-close>&times;</button>
    <span class="badge badge-gold">${t.tag}</span>
    <h2 style="margin-top:.5rem">${t.title}</h2>
    <div class="meta mb"><i data-lucide="mic" class="icon-sm"></i> ${t.speaker} · ${fmtDate(t.date)}</div>
    <div class="divider"></div>
    <pre style="white-space:pre-wrap;font-family:inherit;color:#334155;line-height:1.6;margin:0">${t.notes}</pre>`;
  m.classList.add('open');
  if(window.lucide) lucide.createIcons();
}

/* ---------- Q&A ---------- */
function renderQA(target){
  const el = $(target); if(!el) return;
  const list = store.questions.filter(q=>q.approved).sort((a,b)=>b.upvotes-a.upvotes);
  if(!list.length){ el.innerHTML = `<div class="empty">No questions yet — be the first to ask!</div>`; return; }
  el.innerHTML = list.map((q,i)=>`
    <article class="card animate-up delay-${i%3}">
      <div class="flex between center wrap" style="margin-bottom:.4rem">
        <span class="badge badge-navy"><i data-lucide="user" class="icon-sm"></i> ${q.author}</span>
        ${q.answer ? '<span class="badge badge-green">Answered</span>' : '<span class="badge badge-gold">New</span>'}
      </div>
      <h3>${q.text}</h3>
      ${q.answer ? `<p class="body"><strong>Answer:</strong> ${q.answer}</p>` : ''}
      ${q.replies.map(r=>`<div class="reply"><strong>${r.author}:</strong> ${r.text}</div>`).join('')}
      <div class="flex gap mt wrap">
        <button class="upvote" data-upvote="${q.id}"><i data-lucide="arrow-big-up" class="icon-sm"></i> ${q.upvotes}</button>
        <form class="row right" data-reply="${q.id}" style="flex:1;min-width:240px">
          <input class="input" name="text" placeholder="Reply with encouragement…" required>
          <button class="btn btn-primary btn-sm" type="submit">Reply</button>
        </form>
      </div>
    </article>`).join('');
  if(window.lucide) lucide.createIcons();
  $$('[data-upvote]').forEach(b=>b.addEventListener('click',()=>{
    const id=b.dataset.upvote;
    if(store.upvoted[id]){ toast('Already upvoted'); return; }
    const q = store.questions.find(x=>x.id===id); q.upvotes++; store.upvoted[id]=true; saveStore(store); renderQA(target);
  }));
  $$('[data-reply]').forEach(f=>f.addEventListener('submit',e=>{
    e.preventDefault();
    const id=f.dataset.reply; const text=f.text.value.trim(); if(!text) return;
    store.questions.find(x=>x.id===id).replies.push({author:'You', text});
    saveStore(store); renderQA(target); toast('Reply posted');
  }));
}
function bindQAForm(formSel){
  const f = $(formSel); if(!f) return;
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const text=f.text.value.trim(); const anon=f.anon.checked; const name=f.name.value.trim()||'Anonymous';
    if(!text) return;
    store.questions.push({ id:uid('q'), text, author: anon?'Anonymous':name, upvotes:0, approved:false, answer:'', replies:[] });
    saveStore(store); f.reset(); toast('Submitted — awaiting leader approval');
  });
}

/* ---------- Testimonies ---------- */
function renderTestimonies(target){
  const el = $(target); if(!el) return;
  const list = [...store.testimonies].reverse();
  if(!list.length){ el.innerHTML = `<div class="empty">No testimonies yet.</div>`; return; }
  el.innerHTML = list.map((t,i)=>`
    <article class="card animate-up delay-${i%3}">
      <div class="flex between center wrap" style="margin-bottom:.4rem">
        <span class="badge badge-gold"><i data-lucide="heart" class="icon-sm"></i> Praise</span>
        <span class="meta">${fmtDate(t.date)}</span>
      </div>
      <p class="body" style="font-size:1.02rem">“${t.text}”</p>
      <div class="meta">— ${t.author}</div>
    </article>`).join('');
  if(window.lucide) lucide.createIcons();
}
function bindTestimonyForm(formSel){
  const f = $(formSel); if(!f) return;
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const text=f.text.value.trim(); const author=f.author.value.trim()||'Anonymous';
    if(!text) return;
    store.testimonies.push({ id:uid('te'), author, text, date: new Date().toISOString().slice(0,10) });
    saveStore(store); f.reset(); toast('Testimony shared — God is good!');
    renderTestimonies('#testimoniesList');
  });
}

/* ---------- Announcements ---------- */
function renderAnnouncements(target){
  const el = $(target); if(!el) return;
  el.innerHTML = store.announcements.map((a,i)=>`
    <article class="card animate-up delay-${i%3}">
      <span class="badge badge-navy"><i data-lucide="megaphone" class="icon-sm"></i> Announcement</span>
      <h3 style="margin-top:.4rem">${a.title}</h3>
      <div class="meta">${fmtDate(a.date)}</div>
      <p class="body">${a.body}</p>
    </article>`).join('');
  if(window.lucide) lucide.createIcons();
}

/* ---------- Admin ---------- */
function renderAdmin(){
  // KPIs
  const k = $('#adminStats');
  if(k){
    const pending = store.questions.filter(q=>!q.approved).length;
    const items = [
      {label:'Total Members',value:84,icon:'users'},
      {label:'Teachings',value:store.teachings.length,icon:'book-open'},
      {label:'Testimonies',value:store.testimonies.length,icon:'heart'},
      {label:'Pending Questions',value:pending,icon:'clock'},
    ];
    k.innerHTML = items.map(i=>`<div class="kpi"><i data-lucide="${i.icon}" class="icon icon-md"></i><div class="label">${i.label}</div><div class="value">${i.value}</div></div>`).join('');
  }
  // pending Q list
  const p = $('#pendingQuestions');
  if(p){
    const pending = store.questions.filter(q=>!q.approved);
    p.innerHTML = pending.length ? pending.map(q=>`
      <article class="card">
        <div class="flex between center wrap"><span class="badge badge-gold">Pending</span><span class="meta">by ${q.author}</span></div>
        <h3 style="margin-top:.4rem">${q.text}</h3>
        <div class="flex gap mt">
          <button class="btn btn-primary btn-sm" data-approve="${q.id}"><i data-lucide="check" class="icon-sm"></i> Approve</button>
          <button class="btn btn-ghost btn-sm" data-reject="${q.id}"><i data-lucide="x" class="icon-sm"></i> Reject</button>
        </div>
      </article>`).join('') : `<div class="empty">No pending questions 🎉</div>`;
    $$('[data-approve]').forEach(b=>b.addEventListener('click',()=>{
      store.questions.find(x=>x.id===b.dataset.approve).approved=true; saveStore(store); renderAdmin(); toast('Approved');
    }));
    $$('[data-reject]').forEach(b=>b.addEventListener('click',()=>{
      store.questions = store.questions.filter(x=>x.id!==b.dataset.reject); saveStore(store); renderAdmin(); toast('Removed');
    }));
  }
  // forms
  const ft = $('#newTeachingForm');
  if(ft) ft.addEventListener('submit',e=>{
    e.preventDefault();
    store.teachings.unshift({id:uid('t'),title:ft.title.value,speaker:ft.speaker.value,tag:ft.tag.value||'Word',date:new Date().toISOString().slice(0,10),excerpt:ft.excerpt.value,notes:ft.notes.value||ft.excerpt.value});
    saveStore(store); ft.reset(); toast('Sermon posted'); renderAdmin();
  });
  const fa = $('#newAnnouncementForm');
  if(fa) fa.addEventListener('submit',e=>{
    e.preventDefault();
    store.announcements.unshift({id:uid('a'),title:fa.title.value,body:fa.body.value,date:new Date().toISOString().slice(0,10)});
    saveStore(store); fa.reset(); toast('Announcement posted'); renderAdmin();
  });
  if(window.lucide) lucide.createIcons();
}

/* ---------- Modal close ---------- */
document.addEventListener('click',e=>{
  if(e.target.matches('[data-close]') || e.target.classList.contains('modal-backdrop')){
    $('#modal')?.classList.remove('open');
  }
});

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded',()=>{
  initNav();
  renderVerse('#verse');
  renderStats('#stats');
  renderAnnouncements('#announcements');
  const search = $('#teachingSearch');
  renderTeachings('#teachingsList', search?.value||'');
  if(search) search.addEventListener('input',()=>renderTeachings('#teachingsList', search.value));
  renderQA('#qaList');
  bindQAForm('#qaForm');
  renderTestimonies('#testimoniesList');
  bindTestimonyForm('#testimonyForm');
  renderAdmin();
});
