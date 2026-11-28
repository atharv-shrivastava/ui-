import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowUpRight, ShieldCheck, ScanLine, FolderOpen, FileCheck2, Menu, X, ArrowRight, Sparkles, Check, LockKeyhole, Command } from 'lucide-react';

function DocumentScene(){
 const host=useRef(null);
 useEffect(()=>{
  const el=host.current; if(!el) return;
  let renderer, frame, observer; let disposed=false;
  try {
   const scene=new THREE.Scene(); const camera=new THREE.PerspectiveCamera(34,1,.1,100); camera.position.set(0,0,8);
   renderer=new THREE.WebGLRenderer({alpha:true,antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setSize(el.clientWidth,el.clientHeight); renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.shadowMap.enabled=true; el.appendChild(renderer.domElement);
   scene.add(new THREE.AmbientLight(0xffffff,2.2)); const key=new THREE.DirectionalLight(0xffe5b4,3.2); key.position.set(3,5,6); scene.add(key); const rim=new THREE.PointLight(0x6d927b,30); rim.position.set(-4,-2,3); scene.add(rim);
   const group=new THREE.Group(); scene.add(group);
   const mat=(color,roughness=.65)=>new THREE.MeshStandardMaterial({color,roughness,metalness:.04});
   const paper=mat('#fffdf6'), green=mat('#244f3d'), pale=mat('#e7eee5'), gold=mat('#c39a58',.3);
   function roundedCard(w,h,d,material,x,y,z,rot=0){const geo=new THREE.BoxGeometry(w,h,d,1,1,1); const mesh=new THREE.Mesh(geo,material); mesh.position.set(x,y,z); mesh.rotation.z=rot; group.add(mesh); return mesh;}
   roundedCard(3.05,4.05,.12,paper,.18,0,0,-.13); roundedCard(2.95,3.95,.1,pale,-.08,.04,-.2,.08); roundedCard(2.85,3.82,.12,green,-.18,.02,.06,.12);
   // document details as raised bars and status seal
   for(let i=0;i<5;i++){const bar=new THREE.Mesh(new THREE.BoxGeometry(i===0?1.3:1.85,.055,.025),i===0?gold:mat('#d6e0d7'));bar.position.set(-.22,1.15-i*.34,.15);bar.rotation.z=.12;group.add(bar);}
   const seal=new THREE.Mesh(new THREE.CylinderGeometry(.43,.43,.12,64),gold);seal.rotation.x=Math.PI/2;seal.position.set(.78,-1.05,.24);group.add(seal);
   const sealInner=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,.13,64),green);sealInner.rotation.x=Math.PI/2;sealInner.position.set(.78,-1.05,.32);group.add(sealInner);
   const ring=new THREE.Mesh(new THREE.TorusGeometry(2.5,.012,8,120),new THREE.MeshBasicMaterial({color:0x9aa995,transparent:true,opacity:.7})); ring.rotation.x=.28; ring.rotation.y=.2; group.add(ring);
   const dots=new THREE.Group(); for(let i=0;i<42;i++){const a=i/42*Math.PI*2;const p=new THREE.Mesh(new THREE.SphereGeometry(.025,8,8),new THREE.MeshBasicMaterial({color:i%3?0xb6a17b:0x6e927b}));p.position.set(Math.cos(a)*2.8,Math.sin(a)*2.8,Math.sin(a*2)*.12);dots.add(p);} group.add(dots);
   const resize=()=>{if(!el.clientWidth)return;camera.aspect=el.clientWidth/el.clientHeight;camera.updateProjectionMatrix();renderer.setSize(el.clientWidth,el.clientHeight);}; observer=new ResizeObserver(resize);observer.observe(el);
   let tx=0,ty=0,px=0,py=0,drag=false,lastX=0,lastY=0;
   const move=e=>{const r=el.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.45;ty=((e.clientY-r.top)/r.height-.5)*-.3;if(drag){group.rotation.y+=(e.clientX-lastX)*.008;group.rotation.x+=(e.clientY-lastY)*.008;}lastX=e.clientX;lastY=e.clientY;};
   const down=e=>{drag=true;lastX=e.clientX;lastY=e.clientY;el.setPointerCapture?.(e.pointerId);}; const up=()=>drag=false;
   el.addEventListener('pointermove',move);el.addEventListener('pointerdown',down);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
   const clock=new THREE.Clock(); const animate=()=>{if(disposed)return;frame=requestAnimationFrame(animate);const t=clock.getElapsedTime();px+=(tx-px)*.035;py+=(ty-py)*.035;if(!drag){group.rotation.y=Math.sin(t*.32)*.12+px;group.rotation.x=Math.cos(t*.27)*.055+py;}group.position.y=Math.sin(t*.8)*.09;ring.rotation.z=t*.045;dots.rotation.z=-t*.025;renderer.render(scene,camera);};animate();
   return ()=>{disposed=true;cancelAnimationFrame(frame);observer?.disconnect();el.removeEventListener('pointermove',move);el.removeEventListener('pointerdown',down);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);renderer.dispose();el.innerHTML='';};
  } catch(e){console.warn('3D scene unavailable',e);return ()=>{disposed=true;renderer?.dispose();};}
 },[]);
 return <div className="scene-wrap"><div className="scene-glow"/><div className="scene-canvas" ref={host}/><div className="scene-caption"><span className="live-dot"/> YOUR PAPERWORK, IN GOOD HANDS <span className="drag-note">DRAG TO EXPLORE ↗</span></div></div>;
}
const features=[
 {n:'01',icon:FolderOpen,title:'A home for every document',desc:'Keep your important documents and extracted details organised in one private vault.'},
 {n:'02',icon:Sparkles,title:'Forms that understand you',desc:'Recognise form fields and map them to the right information, even when labels differ.'},
 {n:'03',icon:ScanLine,title:'Paper to ready-to-review',desc:'Scan a physical form, review suggested placements, and approve before anything is final.'},
 {n:'04',icon:FileCheck2,title:'Know where you stand',desc:'Keep track of applications, required documents, and the next step.'}
];
function App(){
 const [menu,setMenu]=useState(false);
 return <main>
  <nav className="nav"><a className="brand" href="#"><span className="brand-mark"><Command size={17}/></span> formsaathi<span className="brand-period">.</span></a><div className="nav-links"><a href="#why">Why FormSaathi</a><a href="#how">How it works</a><a href="#privacy">Privacy</a></div><a className="nav-cta" href="https://formsaathi-web.vercel.app" target="_blank" rel="noreferrer">Open FormSaathi <ArrowUpRight size={15}/></a><button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button></nav>
  {menu&&<div className="mobile-menu"><a href="#why" onClick={()=>setMenu(false)}>Why FormSaathi</a><a href="#how" onClick={()=>setMenu(false)}>How it works</a><a href="#privacy" onClick={()=>setMenu(false)}>Privacy</a><a href="https://formsaathi-web.vercel.app">Open app ↗</a></div>}
  <section className="hero"><div className="hero-copy"><div className="eyebrow"><span/> A calmer way to handle paperwork</div><h1>Life has enough<br/>forms. <em>Make them</em><br/><em>feel simpler.</em></h1><p className="hero-sub">Your documents, personal details, and applications. Together in one thoughtful workspace, ready when you need them.</p><div className="hero-actions"><a className="button-primary" href="https://formsaathi-web.vercel.app">Explore FormSaathi <ArrowUpRight size={17}/></a><a className="text-link" href="#how">See how it works <ArrowRight size={16}/></a></div><div className="hero-proof"><div className="proof-icon"><ShieldCheck size={17}/></div><span>Private by design</span><i/> <span>Human-reviewed actions</span></div></div><div className="hero-art"><div className="art-index">FIG. 01 <span>THE DOCUMENT, REIMAGINED</span></div><DocumentScene/><div className="floating-tag tag-one"><span className="tag-icon"><FileCheck2 size={15}/></span><span><b>Document ready</b><small>Identity · verified</small></span><Check size={15} className="tag-check"/></div><div className="floating-tag tag-two"><span className="tag-icon tag-icon-green"><ScanLine size={15}/></span><span><b>Smart form scan</b><small>Review before approval</small></span></div></div></section>
  <div className="ticker"><span>LESS REPETITION</span><b>✳</b><span>MORE CLARITY</span><b>✳</b><span>YOUR DETAILS, IN ONE PLACE</span><b>✳</b><span>LESS REPETITION</span></div>
  <section className="intro" id="why"><div className="section-kicker">A LITTLE MORE CONTROL</div><div className="intro-grid"><h2>Paperwork shouldn't<br/>feel like <em>starting over.</em></h2><p>Every application asks for the same details. Every portal has a different idea of what to call them. FormSaathi brings your information together, so you can spend less time repeating yourself and more time moving forward.</p></div></section>
  <section className="features" id="how"><div className="features-head"><div><div className="section-kicker">THE WORKSPACE</div><h2>Small steps. <em>Less friction.</em></h2></div><span>FOUR WAYS TO MAKE IT EASIER</span></div><div className="feature-grid">{features.map(f=><article className="feature" key={f.n}><div className="feature-top"><span>{f.n} / 04</span><f.icon size={21}/></div><h3>{f.title}</h3><p>{f.desc}</p><div className="feature-line"/></article>)}</div></section>
  <section className="manifesto" id="privacy"><div className="manifesto-left"><div className="section-kicker">BUILT AROUND YOU</div><h2>Your information.<br/><em>Your say.</em></h2><p>Automation should assist, not take over. Review extracted details, check suggested form values, and approve actions yourself. Your documents stay yours.</p><a href="https://formsaathi-web.vercel.app" className="manifesto-link">See the workspace <ArrowUpRight size={16}/></a></div><div className="privacy-card"><div className="privacy-orbit"><div className="privacy-core"><LockKeyhole size={28}/></div><span className="orbit-dot dot-a"/><span className="orbit-dot dot-b"/><span className="orbit-dot dot-c"/></div><div className="privacy-card-bottom"><span>DESIGNED WITH CARE</span><ShieldCheck size={19}/></div></div></section>
  <footer><a className="brand" href="#"><span className="brand-mark"><Command size={17}/></span> formsaathi<span className="brand-period">.</span></a><span>Paperwork, with a little less friction.</span><a href="https://formsaathi-web.vercel.app">Go to the app <ArrowUpRight size={14}/></a><small>© 2026 FormSaathi</small></footer>
 </main>
}
export default App;