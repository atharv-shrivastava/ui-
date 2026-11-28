import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Activity, ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUpRight, Bell, BookOpen,
  BriefcaseBusiness, Check, CheckCircle2, ChevronDown, ChevronRight, CircleHelp,
  Clock3, CloudUpload, Command, CreditCard, FileBadge, FileCheck2, FileImage,
  FilePlus2, FileSearch, FileText, Fingerprint, FolderClosed, FolderOpen, Gauge,
  Globe2, Home, IdCard, KeyRound, LayoutDashboard, LockKeyhole, LogOut, Menu,
  MoreHorizontal, Plus, ScanLine, Search, Settings2, Shield, ShieldCheck,
  Sparkles, Upload, UserRound, UserRoundCheck, Users, X, Zap
} from 'lucide-react';

const NAV = [
  { label: 'WORKSPACE', items: [
    { id: 'Overview', icon: LayoutDashboard },
    { id: 'Documents', icon: FolderOpen, badge: '05' },
    { id: 'My profile', icon: UserRound },
  ]},
  { label: 'INTELLIGENCE', items: [
    { id: 'Smart autofill', icon: Sparkles, accent: true },
    { id: 'Scan a form', icon: ScanLine },
    { id: 'Applications', icon: BriefcaseBusiness, badge: '3' },
  ]},
  { label: 'PREFERENCES', items: [
    { id: 'Privacy & security', icon: ShieldCheck },
    { id: 'Settings', icon: Settings2 },
  ]}
];

const INITIAL_DOCS = [
  { id: 1, name: 'Aadhaar card', type: 'Identity', detail: 'Identity proof', date: 'Updated 12 Nov 2026', icon: IdCard, color: 'violet', status: 'Verified' },
  { id: 2, name: 'PAN card', type: 'Identity', detail: 'Tax identity', date: 'Updated 08 Nov 2026', icon: CreditCard, color: 'cyan', status: 'Verified' },
  { id: 3, name: 'Class XII marksheet', type: 'Education', detail: 'Education record', date: 'Updated 02 Nov 2026', icon: FileBadge, color: 'amber', status: 'Verified' },
  { id: 4, name: 'Domicile certificate', type: 'Address', detail: 'Residence proof', date: 'Updated 29 Oct 2026', icon: FileCheck2, color: 'pink', status: 'Review' },
  { id: 5, name: 'Income certificate', type: 'Financial', detail: 'Income proof', date: 'Updated 20 Oct 2026', icon: FileText, color: 'green', status: 'Verified' }
];

const INITIAL_APPS = [
  { id: 'APP-2026-1048', name: 'Scholarship application', org: 'National Scholarship Portal', date: '24 Nov 2026', status: 'In review', progress: 72, color: 'violet' },
  { id: 'APP-2026-1031', name: 'Domicile certificate', org: 'MP e-District', date: '18 Nov 2026', status: 'Documents needed', progress: 48, color: 'amber' },
  { id: 'APP-2026-0982', name: 'Student profile update', org: 'University Services', date: '12 Nov 2026', status: 'Submitted', progress: 100, color: 'green' }
];

function ThreeBackdrop() {
  const host = useRef(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return undefined;
    let renderer;
    let frame = 0;
    let observer;
    let disposed = false;
    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
      camera.position.set(0, 0, 10.5);
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(el.clientWidth, el.clientHeight);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.35;
      el.appendChild(renderer.domElement);

      scene.add(new THREE.HemisphereLight(0xffffff, 0xdce5df, 2.15));
      const key = new THREE.DirectionalLight(0xfff8e9, 3.2);
      key.position.set(4, 7, 8);
      scene.add(key);
      const mintLight = new THREE.PointLight(0xa5d8c8, 28, 26);
      mintLight.position.set(-5, -2, 3);
      scene.add(mintLight);
      const warmLight = new THREE.PointLight(0xf0dfc0, 19, 24);
      warmLight.position.set(2, 5, -3);
      scene.add(warmLight);

      const world = new THREE.Group();
      scene.add(world);
      const documentGroup = new THREE.Group();
      documentGroup.position.set(3.45, 0.15, -2.5);
      documentGroup.rotation.set(-0.12, -0.27, -0.12);
      world.add(documentGroup);

      const paperMaterials = [
        new THREE.MeshPhysicalMaterial({ color: 0xf4f1e9, roughness: 0.34, metalness: 0.03, clearcoat: 0.5 }),
        new THREE.MeshPhysicalMaterial({ color: 0xe8eee7, roughness: 0.38, metalness: 0.02, clearcoat: 0.35 }),
        new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.29, metalness: 0.02, clearcoat: 0.6 })
      ];
      for (let i = 0; i < 3; i++) {
        const sheet = new THREE.Mesh(new THREE.BoxGeometry(2.25, 2.95, 0.075), paperMaterials[i]);
        sheet.position.set((i - 1) * 0.13, (1 - i) * 0.1, -i * 0.12);
        sheet.rotation.z = (i - 1) * -0.035;
        documentGroup.add(sheet);
      }

      const topSheet = new THREE.Group();
      topSheet.position.set(0.02, 0.02, 0.13);
      documentGroup.add(topSheet);
      const lineMat = new THREE.MeshStandardMaterial({ color: 0xa8b8ae, roughness: 0.8 });
      const accentMat = new THREE.MeshStandardMaterial({ color: 0x75998a, roughness: 0.52 });
      for (let i = 0; i < 6; i++) {
        const width = i === 0 ? 1.1 : (i === 5 ? 1.35 : 1.65);
        const line = new THREE.Mesh(new THREE.BoxGeometry(width, 0.035, 0.018), i === 0 ? accentMat : lineMat);
        line.position.set(-0.08, 0.86 - i * 0.27, 0.05);
        topSheet.add(line);
      }
      const seal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.31, 0.31, 0.1, 48),
        new THREE.MeshPhysicalMaterial({ color: 0xc9ad7d, roughness: 0.28, metalness: 0.28, clearcoat: 0.9 })
      );
      seal.rotation.x = Math.PI / 2;
      seal.position.set(0.65, -0.98, 0.1);
      topSheet.add(seal);
      const sealCore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.105, 48),
        new THREE.MeshStandardMaterial({ color: 0x789b8d, roughness: 0.4 })
      );
      sealCore.rotation.x = Math.PI / 2;
      sealCore.position.set(0.65, -0.98, 0.16);
      topSheet.add(sealCore);

      const orbMat = new THREE.MeshPhysicalMaterial({
        color: 0xb4d5ca, metalness: 0.12, roughness: 0.22, transparent: true,
        opacity: 0.5, transmission: 0.38, thickness: 1.2, clearcoat: 1
      });
      const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1.28, 3), orbMat);
      orb.position.set(-4.5, -1.9, -3.8);
      world.add(orb);
      const orbWire = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.38, 2),
        new THREE.MeshBasicMaterial({ color: 0x90b9aa, wireframe: true, transparent: true, opacity: 0.24 })
      );
      orbWire.position.copy(orb.position);
      world.add(orbWire);

      const ringGroup = new THREE.Group();
      ringGroup.position.set(3.45, 0.15, -2.6);
      world.add(ringGroup);
      [2.15, 2.55, 2.95].forEach((radius, i) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(radius, 0.012, 8, 160),
          new THREE.MeshBasicMaterial({ color: i === 1 ? 0x9abdaf : 0xc7b38e, transparent: true, opacity: 0.34 - i * 0.05 })
        );
        ring.rotation.set(0.56 + i * 0.16, 0.22, i * 0.58);
        ringGroup.add(ring);
      });

      const count = 170;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 22;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const particles = new THREE.Points(
        particleGeo,
        new THREE.PointsMaterial({ color: 0x9ebbb0, size: 0.018, transparent: true, opacity: 0.38, sizeAttenuation: true })
      );
      scene.add(particles);

      let targetX = 0;
      let targetY = 0;
      let smoothX = 0;
      let smoothY = 0;
      let drag = false;
      let lastX = 0;
      let lastY = 0;
      let dragX = 0;
      let dragY = 0;
      const onMove = (event) => {
        targetX = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 0.42;
        targetY = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * -0.32;
        if (drag) {
          dragY += (event.clientX - lastX) * 0.004;
          dragX += (event.clientY - lastY) * 0.003;
          lastX = event.clientX;
          lastY = event.clientY;
        }
      };
      const onDown = (event) => {
        if (event.target?.closest?.('button,a,input,textarea,select,label')) return;
        drag = true;
        lastX = event.clientX;
        lastY = event.clientY;
      };
      const onUp = () => { drag = false; };
      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerdown', onDown, { passive: true });
      window.addEventListener('pointerup', onUp, { passive: true });
      window.addEventListener('pointercancel', onUp, { passive: true });

      const resize = () => {
        if (!el.clientWidth || !el.clientHeight) return;
        camera.aspect = el.clientWidth / el.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(el.clientWidth, el.clientHeight);
      };
      observer = new ResizeObserver(resize);
      observer.observe(el);
      const clock = new THREE.Clock();
      const animate = () => {
        if (disposed) return;
        frame = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        smoothX += (targetX - smoothX) * 0.025;
        smoothY += (targetY - smoothY) * 0.025;
        camera.position.x = smoothX;
        camera.position.y = smoothY;
        camera.lookAt(0, 0, 0);
        if (!drag) {
          documentGroup.rotation.y += (0.48 + dragY - documentGroup.rotation.y) * 0.012;
          documentGroup.rotation.x += (-0.12 + dragX - documentGroup.rotation.x) * 0.012;
        } else {
          documentGroup.rotation.y = 0.48 + dragY;
          documentGroup.rotation.x = -0.12 + dragX;
        }
        documentGroup.position.y = 0.15 + Math.sin(t * 0.58) * 0.09;
        orb.rotation.y = t * 0.055;
        orb.rotation.x = Math.sin(t * 0.2) * 0.08;
        orbWire.rotation.y = -t * 0.04;
        ringGroup.rotation.z = t * 0.018;
        particles.rotation.y = t * 0.004;
        renderer.render(scene, camera);
      };
      animate();
      return () => {
        disposed = true;
        cancelAnimationFrame(frame);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        observer?.disconnect();
        particleGeo.dispose();
        renderer?.dispose();
        if (renderer?.domElement?.parentNode === el) el.removeChild(renderer.domElement);
      };
    } catch (error) {
      console.warn('3D background could not initialise.', error);
      return () => {
        disposed = true;
        cancelAnimationFrame(frame);
        observer?.disconnect();
        renderer?.dispose();
      };
    }
  }, []);
  return <div className="three-backdrop" ref={host} aria-hidden="true" />;
}

function TiltCard({ children, className = '', onClick }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    setTilt({ x: (0.5 - y) * 5, y: (x - 0.5) * 6 });
  };
  return (
    <div
      className={'tilt-card ' + className}
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      onClick={onClick}
      style={{ transform: 'perspective(1100px) translateZ(8px) rotateX(' + tilt.x + 'deg) rotateY(' + tilt.y + 'deg)' }}
    >
      {children}
    </div>
  );
}

function Brand() {
  return <div className="brand"><span className="brand-symbol"><Command size={17} strokeWidth={2.3} /></span><span>saral form<span className="brand-dot">.</span></span></div>;
}

function Status({ children, tone = 'success' }) {
  return <span className={'status status-' + tone}><i />{children}</span>;
}

function SectionTitle({ eyebrow, title, subtitle, action }) {
  return (
    <div className="section-title">
      <div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
      {action && <div className="section-action">{action}</div>}
    </div>
  );
}

function MiniDoc({ doc, onClick }) {
  const Icon = doc.icon || FileText;
  return (
    <button className="mini-doc" onClick={onClick}>
      <span className={'doc-icon ' + (doc.color || 'violet')}><Icon size={19} /></span>
      <span className="mini-doc-copy"><b>{doc.name}</b><small>{doc.detail || doc.type}</small></span>
      <span className={'doc-status ' + (doc.status === 'Review' ? 'warning' : '')}>{doc.status || 'Added'}</span>
      <ChevronRight size={16} className="muted-icon" />
    </button>
  );
}

function Overview({ docs, apps, setPage, setModal }) {
  const verified = docs.filter((doc) => doc.status === 'Verified').length;
  return (
    <>
      <div className="welcome-row">
        <div><div className="eyebrow"><span className="eyebrow-pulse" /> YOUR PERSONAL WORKSPACE</div><h1>Paperwork, <span>under control.</span></h1><p>Your documents are organised. Your next application is one step closer.</p></div>
        <div className="welcome-date"><span>YOUR SPACE</span><b>Saturday, 28 Nov 2026</b><small><span className="pulse-dot" /> All systems ready</small></div>
      </div>

      <div className="hero-dashboard">
        <div className="hero-dash-copy">
          <span className="ai-chip"><Sparkles size={13} /> SARAL FORM INTELLIGENCE</span>
          <h2>Less retyping.<br /><em>More moving forward.</em></h2>
          <p>Let your personal profile and documents do the repetitive work. AI helps understand form fields, while you stay in control of every value.</p>
          <button className="btn-primary" onClick={() => setPage('Smart autofill')}>Start smart autofill <ArrowUpRight size={16} /></button>
          <div className="hero-trust"><ShieldCheck size={15} /> You review every suggested value</div>
        </div>
        <div className="hero-dash-art">
          <div className="holo-orbit orbit-a" /><div className="holo-orbit orbit-b" /><div className="holo-orbit orbit-c" />
          <div className="holo-core"><div className="core-inner"><Command size={35} /></div><span className="core-glint" /></div>
          <div className="orbit-node node-a"><FileText size={17} /></div>
          <div className="orbit-node node-b"><Fingerprint size={17} /></div>
          <div className="orbit-node node-c"><Sparkles size={17} /></div>
          <div className="float-label float-label-a"><span className="tiny-led" /> PROFILE CONNECTED</div>
          <div className="float-label float-label-b">AI FIELD MATCH <b>98%</b></div>
        </div>
        <div className="hero-dash-bottom"><span>YOUR WORKFLOW, CONNECTED</span><div><i /> DOCUMENTS <b>→</b> PROFILE <b>→</b> FORMS <b>→</b> YOU APPROVE</div></div>
      </div>

      <div className="stats-grid">
        <TiltCard className="stat-card"><div className="stat-top"><span>DOCUMENTS STORED</span><span className="stat-icon purple"><FolderOpen size={16} /></span></div><strong>{String(docs.length).padStart(2, '0')}</strong><div className="stat-foot"><span><b>{verified} verified</b> and ready to use</span><span className="stat-spark">⌁</span></div></TiltCard>
        <TiltCard className="stat-card"><div className="stat-top"><span>PROFILE COMPLETENESS</span><span className="stat-icon aqua"><UserRoundCheck size={16} /></span></div><strong>86<span className="stat-percent">%</span></strong><div className="progress-track"><span style={{ width: '86%' }} /></div><div className="stat-foot"><span>Two details could be added</span><span className="up-note">+12%</span></div></TiltCard>
        <TiltCard className="stat-card"><div className="stat-top"><span>ACTIVE APPLICATIONS</span><span className="stat-icon orange"><BriefcaseBusiness size={16} /></span></div><strong>{String(apps.length).padStart(2, '0')}</strong><div className="stat-foot"><span><b>1 action</b> needs your attention</span><span className="stat-spark">↗</span></div></TiltCard>
        <TiltCard className="stat-card"><div className="stat-top"><span>TIME SAVED</span><span className="stat-icon pink"><Zap size={16} /></span></div><strong>4.5<span className="stat-unit"> hrs</span></strong><div className="stat-foot"><span>Across your recent forms</span><span className="up-note">This month</span></div></TiltCard>
      </div>

      <div className="content-grid">
        <section className="glass-panel recent-panel">
          <div className="panel-heading"><div><span className="eyebrow">YOUR DOCUMENT VAULT</span><h3>Recently added</h3></div><button className="text-action" onClick={() => setPage('Documents')}>View all <ArrowRight size={14} /></button></div>
          <div className="doc-list">
            {docs.slice(0, 4).map((doc) => <MiniDoc key={doc.id} doc={doc} onClick={() => setPage('Documents')} />)}
          </div>
          <button className="add-doc-row" onClick={() => setModal('upload')}><span><Plus size={16} /></span> Add another document</button>
        </section>
        <section className="glass-panel activity-panel">
          <div className="panel-heading"><div><span className="eyebrow">STAY IN THE LOOP</span><h3>Recent activity</h3></div><button className="icon-button tiny" aria-label="More activity"><MoreHorizontal size={18} /></button></div>
          <div className="activity-list">
            <div className="activity-item"><span className="activity-icon aqua"><CheckCircle2 size={16} /></span><div><b>Profile details matched</b><p>Scholarship form · 4 fields mapped</p><small>Today, 11:42 AM</small></div></div>
            <div className="activity-item"><span className="activity-icon purple"><CloudUpload size={16} /></span><div><b>Document added to vault</b><p>Income certificate</p><small>Yesterday, 05:18 PM</small></div></div>
            <div className="activity-item"><span className="activity-icon orange"><Clock3 size={16} /></span><div><b>Application status changed</b><p>Scholarship application · In review</p><small>24 Nov 2026</small></div></div>
          </div>
          <button className="activity-link" onClick={() => setPage('Privacy & security')}>Explore your activity history <ArrowUpRight size={14} /></button>
        </section>
      </div>

      <div className="bottom-banner">
        <div className="banner-icon"><ScanLine size={22} /></div><div><b>Have a paper form?</b><p>Scan it, let Saral Form understand the fields, then review the filled result.</p></div>
        <button className="btn-secondary" onClick={() => setPage('Scan a form')}>Scan a form <ArrowRight size={15} /></button>
      </div>
    </>
  );
}

function Documents({ docs, setDocs, setModal, query }) {
  const [filter, setFilter] = useState('All files');
  const filters = ['All files', 'Identity', 'Education', 'Address', 'Financial'];
  const visible = docs.filter((doc) => (filter === 'All files' || doc.type === filter) && (doc.name + ' ' + doc.type).toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <SectionTitle eyebrow="YOUR PRIVATE LIBRARY" title="Document vault" subtitle="One organised place for the documents you use again and again."
        action={<button className="btn-primary" onClick={() => setModal('upload')}><Plus size={16} /> Add document</button>} />
      <div className="vault-summary">
        <div><span className="summary-icon purple"><FolderOpen size={19} /></span><div><b>{docs.length} documents</b><small>Stored in your personal vault</small></div></div>
        <div><span className="summary-icon aqua"><ShieldCheck size={19} /></span><div><b>{docs.filter((d) => d.status === 'Verified').length} ready to use</b><small>Reviewed and available for matching</small></div></div>
        <div><span className="summary-icon orange"><FileSearch size={19} /></span><div><b>{docs.filter((d) => d.status === 'Review').length} needs review</b><small>Check extracted details</small></div></div>
      </div>
      <div className="filter-row">
        <div className="tabs">{filters.map((f) => <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>{f}</button>)}</div>
        <span className="subtle-count">SHOWING {visible.length} FILES</span>
      </div>
      <div className="vault-grid">
        {visible.map((doc) => {
          const Icon = doc.icon || FileText;
          return <TiltCard className="vault-card" key={doc.id}>
            <div className="vault-card-top"><span className={'doc-icon large ' + (doc.color || 'violet')}><Icon size={23} /></span><button className="icon-button tiny" aria-label="Document options"><MoreHorizontal size={17} /></button></div>
            <h3>{doc.name}</h3><p>{doc.detail || doc.type}</p>
            <div className="vault-card-meta"><Status tone={doc.status === 'Review' ? 'warning' : 'success'}>{doc.status || 'Added'}</Status><span>{doc.date || 'Just added'}</span></div>
            <div className="vault-card-bottom"><span>Private document</span><LockKeyhole size={13} /></div>
          </TiltCard>;
        })}
        <button className="vault-add-card" onClick={() => setModal('upload')}><span><Plus size={22} /></span><b>Add a document</b><small>PDF, JPG or PNG</small></button>
      </div>
      {visible.length === 0 && <div className="empty-state"><FileSearch size={28} /><b>No matching documents</b><span>Try another search or category.</span></div>}
    </>
  );
}

function Profile({ profile, setProfile, docs }) {
  const [editing, setEditing] = useState(false);
  const fields = [
    ['Full name', 'fullName'], ['First name', 'firstName'], ['Last name', 'lastName'],
    ['Date of birth', 'dob'], ['Email address', 'email'], ['Phone number', 'phone'],
    ['Current address', 'address'], ['PIN code', 'pin']
  ];
  return (
    <>
      <SectionTitle eyebrow="YOUR INFORMATION, YOUR RULES" title="My profile" subtitle="Keep general information separate from facts extracted from individual documents."
        action={<button className={editing ? 'btn-secondary' : 'btn-primary'} onClick={() => setEditing(!editing)}>{editing ? <><Check size={16} /> Save changes</> : <><Settings2 size={16} /> Edit profile</>}</button>} />
      <div className="profile-hero glass-panel">
        <div className="profile-avatar">AS<span className="avatar-check"><Check size={11} /></span></div>
        <div className="profile-identity"><span className="eyebrow">PERSONAL PROFILE</span><h2>{profile.fullName}</h2><p>{profile.email} <i /> {profile.phone}</p></div>
        <div className="profile-completion"><div className="completion-ring"><strong>86<small>%</small></strong></div><span>PROFILE COMPLETE</span></div>
      </div>
      <div className="profile-columns">
        <section className="glass-panel profile-section">
          <div className="panel-heading"><div><span className="eyebrow">LAYER 01</span><h3>General information</h3><p>Reusable details that can be suggested across different forms.</p></div><span className="layer-tag"><UserRound size={14} /> PROFILE DATA</span></div>
          <div className="field-grid">
            {fields.map(([label, key]) => <label className="profile-field" key={key}><span>{label}</span>{editing ? <input value={profile[key] || ''} onChange={(e) => setProfile({ ...profile, [key]: e.target.value })} /> : <b>{profile[key] || 'Not added'}</b>}</label>)}
          </div>
        </section>
        <section className="glass-panel profile-section">
          <div className="panel-heading"><div><span className="eyebrow">LAYER 02</span><h3>Document-specific details</h3><p>Facts that belong to a source document, not your general profile.</p></div><span className="layer-tag aqua-tag"><FileText size={14} /> SOURCE DATA</span></div>
          <div className="source-records">
            <div className="source-record"><span className="doc-icon violet"><IdCard size={17} /></span><div><b>Aadhaar card</b><small>Masked ID ·  XXXX XXXX 4821</small></div><Status>Source linked</Status></div>
            <div className="source-record"><span className="doc-icon cyan"><CreditCard size={17} /></span><div><b>PAN card</b><small>PAN ·  XXXXX1234X</small></div><Status>Source linked</Status></div>
            <div className="source-record"><span className="doc-icon amber"><FileBadge size={17} /></span><div><b>Class XII marksheet</b><small>Board · MPBSE · 2025</small></div><Status>Source linked</Status></div>
          </div>
          <div className="source-note"><Shield size={15} /> Saral Form keeps extracted document facts tied to their source so conflicting values can be reviewed.</div>
        </section>
      </div>
    </>
  );
}

function Autofill() {
  const [formType, setFormType] = useState('Scholarship application');
  const [mapped, setMapped] = useState(false);
  const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState([true, true, true, true, false]);
  const fields = [
    { label: 'Applicant full name', value: 'Aarav Mehta', source: 'General profile', confidence: 99, method: 'Exact match' },
    { label: 'First name', value: 'Atharv', source: 'Split from full name', confidence: 98, method: 'Name normalisation' },
    { label: 'Last name', value: 'Shrivastava', source: 'Split from full name', confidence: 98, method: 'Name normalisation' },
    { label: 'Date of birth', value: '18 Aug 2006', source: 'Aadhaar card', confidence: 96, method: 'Document source' },
    { label: 'Annual family income', value: '₹1,68,000', source: 'Income certificate', confidence: 91, method: 'Document source' }
  ];
  const runMapping = () => {
    setBusy(true);
    setMapped(false);
    window.setTimeout(() => { setBusy(false); setMapped(true); }, 1350);
  };
  return (
    <>
      <SectionTitle eyebrow="AI-ASSISTED FORM UNDERSTANDING" title="Smart autofill" subtitle="Detected fields are compared with your profile and document records. You approve what gets used."
        action={<span className="prototype-chip"><span /> INTERACTIVE PROTOTYPE</span>} />
      <div className="autofill-intro glass-panel">
        <div className="autofill-copy"><span className="ai-chip"><Sparkles size={13} /> FIELD INTELLIGENCE</span><h2>Different labels.<br /><em>One clear meaning.</em></h2><p>AI reads the form's detected fields, understands naming differences, then checks your profile, document vault and previous verified details for the best match.</p>
          <div className="engine-pills"><span><Zap size={12} /> AI reasoning</span><span><BookOpen size={12} /> Profile RAG</span><span><Gauge size={12} /> Regex checks</span></div>
        </div>
        <div className="mapping-visual">
          <div className="mapping-node node-form"><FileText size={20} /><b>Web form</b><small>Detected fields</small></div>
          <div className="mapping-path"><span /><span /><span /></div>
          <div className="mapping-brain"><div><Sparkles size={25} /></div><b>AI MATCH</b><small>Context + rules</small></div>
          <div className="mapping-path second-path"><span /><span /><span /></div>
          <div className="mapping-node node-profile"><UserRound size={20} /><b>Your data</b><small>Profile + vault</small></div>
        </div>
      </div>
      <div className="autofill-layout">
        <section className="glass-panel mapping-panel">
          <div className="panel-heading"><div><span className="eyebrow">STEP 01 / INPUT</span><h3>Choose a form</h3></div><span className="step-index">01</span></div>
          <label className="select-label">FORM TYPE</label>
          <div className="select-wrap"><select value={formType} onChange={(e) => { setFormType(e.target.value); setMapped(false); }}><option>Scholarship application</option><option>Student registration</option><option>Income certificate request</option><option>Domicile certificate request</option></select><ChevronDown size={16} /></div>
          <div className="detected-form-card"><div className="detected-form-top"><span className="file-mini"><FileText size={18} /></span><span><b>{formType}</b><small>portal form · detected 5 fields</small></span><Status>Ready</Status></div><div className="form-lines"><i /><i /><i /><i /></div><div className="detected-form-bottom"><span><ScanLine size={13} /> FIELD SCAN COMPLETE</span><span>5 FIELDS FOUND</span></div></div>
          <button className="btn-primary full-width" onClick={runMapping} disabled={busy}>{busy ? <><span className="spinner" /> Analysing fields...</> : <><Sparkles size={16} /> {mapped ? 'Run mapping again' : 'Run smart mapping'}</>}</button>
          <div className="mapping-footnote"><LockKeyhole size={13} /> Demo data only. No form is submitted.</div>
        </section>
        <section className="glass-panel fields-panel">
          <div className="panel-heading"><div><span className="eyebrow">STEP 02 / REVIEW</span><h3>Suggested field matches</h3><p>{mapped ? 'Analysis complete. Review each suggestion before use.' : 'Preview of how the mapping results will be presented.'}</p></div><span className="match-score"><b>{mapped ? '96' : '—'}%</b><small>MATCH SCORE</small></span></div>
          <div className="field-table">
            {fields.map((field, i) => <div className="match-row" key={field.label}><label className="check-wrap"><input type="checkbox" checked={selected[i]} onChange={() => setSelected(selected.map((v, idx) => idx === i ? !v : v))} /><span><Check size={11} /></span></label><div className="match-field"><b>{field.label}</b><small>{field.method}</small></div><div className="match-value"><b>{field.value}</b><small><span className="source-dot" /> {field.source}</small></div><div className="confidence"><b>{field.confidence}%</b><span><i style={{ width: field.confidence + '%' }} /></span></div></div>)}
          </div>
          <div className="review-footer"><span><ShieldCheck size={14} /> {selected.filter(Boolean).length} of 5 fields selected for review</span><button className="btn-secondary" onClick={() => setMapped(true)} disabled={!mapped}>Approve selected <ArrowRight size={14} /></button></div>
        </section>
      </div>
      <div className="mapping-disclaimer"><CircleHelp size={15} /> AI suggestions can be wrong. Always verify values and source documents before entering them into an official form.</div>
    </>
  );
}

function ScanForm() {
  const [file, setFile] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const onFile = (f) => { if (f) { setFile(f); setScanned(false); } };
  const analyse = () => {
    setBusy(true); setScanned(false);
    window.setTimeout(() => { setBusy(false); setScanned(true); }, 1250);
  };
  return (
    <>
      <SectionTitle eyebrow="PAPER TO DIGITAL" title="Scan a form" subtitle="Add a photo or PDF of a physical form and preview the fields Saral Form detects." action={<span className="prototype-chip"><span /> LOCAL DEMO</span>} />
      <div className="scan-layout">
        <section className="glass-panel scan-upload-panel">
          <div className="panel-heading"><div><span className="eyebrow">STEP 01 / UPLOAD</span><h3>Bring your paper form</h3></div><span className="step-index">01</span></div>
          <label className={'drop-zone ' + (dragging ? 'dragging' : '')} onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(e) => { e.preventDefault(); setDragging(false); onFile(e.dataTransfer.files[0]); }}>
            <input type="file" accept=".pdf,image/*" onChange={(e) => onFile(e.target.files[0])} />
            <div className="drop-visual"><CloudUpload size={27} /></div><b>{file ? file.name : 'Drop your form right here'}</b><span>{file ? (Math.max(1, Math.round(file.size / 1024)) + ' KB · ready to scan') : 'or click to browse from your device'}</span><small>PDF, JPG or PNG · Max 15 MB</small>
          </label>
          <div className="scan-options"><span><CheckCircle2 size={14} /> Multi-page ready</span><span><ShieldCheck size={14} /> Private preview</span></div>
          <button className="btn-primary full-width" disabled={!file || busy} onClick={analyse}>{busy ? <><span className="spinner" /> Reading document...</> : <><ScanLine size={16} /> Detect form fields</>}</button>
          <p className="demo-note">This prototype simulates the scan result. OCR and backend processing are not connected here.</p>
        </section>
        <section className="glass-panel scan-result-panel">
          <div className="panel-heading"><div><span className="eyebrow">STEP 02 / DETECTION</span><h3>Field detection preview</h3></div><span className={'scan-state ' + (scanned ? 'done' : '')}>{scanned ? 'DETECTED' : 'AWAITING FILE'}</span></div>
          {scanned ? <div className="scan-detected"><div className="scan-success"><CheckCircle2 size={20} /><span>5 fields detected in your sample form</span></div>{['Applicant name','Date of birth','Residential address','Mobile number','Annual income'].map((f, i) => <div className="scan-field" key={f}><span className="field-number">0{i + 1}</span><b>{f}</b><span className="field-type">{i === 1 ? 'DATE' : i === 3 ? 'PHONE' : 'TEXT'}</span><CheckCircle2 size={15} /></div>)}<button className="btn-secondary full-width" onClick={() => { setScanned(false); setFile(null); }}>Clear preview <X size={14} /></button></div> : <div className="scan-placeholder"><div className="scan-paper"><div className="paper-title" /><i /><i /><i /><i /><i /><div className="paper-scan-line" /></div><div className="scan-placeholder-copy"><b>Your detected fields will appear here</b><span>Upload a document to see the field map, extraction confidence and next steps.</span></div></div>}
        </section>
      </div>
      <div className="scan-bottom"><div className="scan-bottom-icon"><ShieldCheck size={19} /></div><div><b>You stay in control</b><p>Detected fields are suggestions. Review the extracted data before using it to fill any official application.</p></div></div>
    </>
  );
}

function Applications({ apps, setApps }) {
  const [filter, setFilter] = useState('All');
  const statuses = ['All', 'In review', 'Documents needed', 'Submitted'];
  const visible = apps.filter((a) => filter === 'All' || a.status === filter);
  return (
    <>
      <SectionTitle eyebrow="KEEP EVERY STEP VISIBLE" title="Applications" subtitle="Follow your submissions, spot missing documents and keep the next action clear." action={<button className="btn-primary" onClick={() => setApps([...apps, { id: 'APP-2026-' + (1100 + apps.length), name: 'New application draft', org: 'Personal workspace', date: '28 Nov 2026', status: 'Draft', progress: 12, color: 'violet' }])}><Plus size={16} /> New tracker</button>} />
      <div className="application-overview">
        <div className="glass-panel app-overview-card"><span className="overview-icon purple"><BriefcaseBusiness size={17} /></span><div><b>{apps.length}</b><small>Tracked applications</small></div></div>
        <div className="glass-panel app-overview-card"><span className="overview-icon aqua"><Activity size={17} /></span><div><b>{apps.filter((a) => a.status === 'In review').length}</b><small>Currently in review</small></div></div>
        <div className="glass-panel app-overview-card"><span className="overview-icon orange"><FileSearch size={17} /></span><div><b>{apps.filter((a) => a.status === 'Documents needed').length}</b><small>Need your attention</small></div></div>
      </div>
      <div className="filter-row"><div className="tabs">{statuses.map((s) => <button key={s} className={filter === s ? 'active' : ''} onClick={() => setFilter(s)}>{s}</button>)}</div><span className="subtle-count">{visible.length} APPLICATIONS</span></div>
      <div className="application-list">
        {visible.map((app) => <TiltCard className="application-card" key={app.id}>
          <div className="app-card-main"><span className={'app-symbol ' + app.color}><BriefcaseBusiness size={20} /></span><div><h3>{app.name}</h3><p>{app.org}</p><small>{app.id} <i /> Updated {app.date}</small></div></div>
          <div className="app-card-progress"><div><span>PROGRESS</span><b>{app.progress}%</b></div><div className="progress-track"><span style={{ width: app.progress + '%' }} /></div></div>
          <div className="app-card-status"><Status tone={app.status === 'Documents needed' ? 'warning' : app.status === 'Draft' ? 'neutral' : 'success'}>{app.status}</Status><button className="icon-button tiny"><ArrowUpRight size={16} /></button></div>
        </TiltCard>)}
      </div>
    </>
  );
}

function Privacy() {
  const [toggles, setToggles] = useState({ face: true, session: true, suggestions: true });
  const change = (key) => setToggles({ ...toggles, [key]: !toggles[key] });
  return (
    <>
      <SectionTitle eyebrow="YOU ARE IN THE DRIVER'S SEAT" title="Privacy & security" subtitle="See what is stored, understand what AI can access and keep control of your information." />
      <div className="security-hero glass-panel"><div className="security-orb"><div><ShieldCheck size={32} /></div><i /><i /><i /></div><div><span className="eyebrow">PERSONAL DATA CONTROL</span><h2>Your information is <em>not a shortcut.</em></h2><p>Saral Form should make paperwork easier without taking ownership away from you. Review access, control permissions and remove information when you need to.</p><Status>Security controls active</Status></div><div className="security-score"><b>Protected</b><span>Workspace status</span><div className="security-bars"><i /><i /><i /><i /><i /></div></div></div>
      <div className="security-grid">
        <section className="glass-panel security-panel"><div className="panel-heading"><div><span className="eyebrow">ACCESS CONTROL</span><h3>Workspace permissions</h3></div><LockKeyhole size={18} className="muted-icon" /></div>
          {[['face','Require confirmation before using saved values','You approve mapped form values before they are applied.'],['session','Show active session alerts','Keep an eye on where your workspace is open.'],['suggestions','Allow AI-assisted suggestions','Use profile and document context to suggest matching values.']].map(([key,title,desc]) => <div className="permission-row" key={key}><div><b>{title}</b><small>{desc}</small></div><button className={'toggle ' + (toggles[key] ? 'on' : '')} onClick={() => change(key)} aria-label={'Toggle ' + title}><i /></button></div>)}
        </section>
        <section className="glass-panel security-panel"><div className="panel-heading"><div><span className="eyebrow">RECENT ACCESS</span><h3>Activity history</h3></div><Clock3 size={18} className="muted-icon" /></div>
          <div className="access-row"><span className="access-device"><Globe2 size={16} /></span><div><b>Current browser session</b><small>Windows · Chrome · This device</small></div><Status>Active</Status></div>
          <div className="access-row"><span className="access-device"><FileSearch size={16} /></span><div><b>Profile data reviewed</b><small>Smart autofill prototype · Today</small></div><span className="access-time">11:42 AM</span></div>
          <div className="access-row"><span className="access-device"><CloudUpload size={16} /></span><div><b>Document vault opened</b><small>Personal workspace · Yesterday</small></div><span className="access-time">05:18 PM</span></div>
        </section>
      </div>
      <div className="danger-zone glass-panel"><div><b>Data lifecycle</b><p>Download your information or remove your workspace data. These controls are visual placeholders in this prototype.</p></div><div><button className="btn-secondary"><ArrowDownToLine size={14} /> Export my data</button><button className="btn-danger"><LogOut size={14} /> Delete account</button></div></div>
    </>
  );
}

function SettingsPage() {
  return (
    <>
      <SectionTitle eyebrow="MAKE THE SPACE YOURS" title="Settings" subtitle="Set how Saral Form looks, communicates and assists you." />
      <div className="settings-grid">
        <section className="glass-panel security-panel"><span className="settings-icon purple"><Globe2 size={19} /></span><h3>Language & region</h3><p>Choose the language used in your workspace and generated reports.</p><label className="select-label">PREFERRED LANGUAGE</label><div className="select-wrap"><select defaultValue="English"><option>English</option><option>हिन्दी</option><option>मराठी</option></select><ChevronDown size={16} /></div></section>
        <section className="glass-panel security-panel"><span className="settings-icon aqua"><Bell size={19} /></span><h3>Notifications</h3><p>Choose what updates deserve your attention.</p><div className="setting-choice"><span>Application status updates</span><Status>On</Status></div><div className="setting-choice"><span>Document review reminders</span><Status>On</Status></div><div className="setting-choice"><span>Product announcements</span><Status tone="neutral">Off</Status></div></section>
        <section className="glass-panel security-panel"><span className="settings-icon orange"><Sparkles size={19} /></span><h3>AI assistance</h3><p>Control how suggestions appear while matching form fields.</p><div className="setting-choice"><span>Explain why a field matched</span><Status>On</Status></div><div className="setting-choice"><span>Show confidence indicators</span><Status>On</Status></div><div className="setting-choice"><span>Auto-apply without review</span><Status tone="warning">Always off</Status></div></section>
      </div>
    </>
  );
}

function Modal({ type, onClose, onAdd }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Identity');
  const [file, setFile] = useState(null);
  if (!type) return null;
  return (
    <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-card glass-panel">
        <button className="icon-button modal-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
        <span className="modal-icon"><CloudUpload size={22} /></span><span className="eyebrow">DOCUMENT VAULT</span><h2>Add a document</h2><p>Give your file a clear name and choose where it belongs.</p>
        <label className="modal-label">DOCUMENT NAME<input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Driving licence" /></label>
        <label className="modal-label">CATEGORY<select value={category} onChange={(e) => setCategory(e.target.value)}><option>Identity</option><option>Education</option><option>Address</option><option>Financial</option><option>Other</option></select></label>
        <label className="modal-file"><input type="file" accept=".pdf,image/*" onChange={(e) => setFile(e.target.files[0])} /><FilePlus2 size={17} /><span>{file ? file.name : 'Choose file from device'}</span><small>PDF, JPG or PNG</small></label>
        <button className="btn-primary full-width" disabled={!name.trim()} onClick={() => onAdd({ name: name.trim(), type: category, detail: category + ' document', date: 'Added just now', status: 'Review', color: 'violet', fileName: file?.name })}>Add to vault <ArrowRight size={15} /></button>
        <small className="modal-disclaimer">Prototype only. File contents are not uploaded or stored.</small>
      </div>
    </div>
  );
}

function App() {
  const [active, setActive] = useState('Overview');
  const [mobileNav, setMobileNav] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [modal, setModal] = useState(null);
  const [docs, setDocs] = useState(INITIAL_DOCS);
  const [apps, setApps] = useState(INITIAL_APPS);
  const [profile, setProfile] = useState({
    fullName: 'Aarav Mehta', firstName: 'Aarav', lastName: 'Mehta',
    dob: '18 Aug 2006', email: 'aarav@example.com', phone: '+91 98XXX 21XXX',
    address: 'Bhopal, Madhya Pradesh', pin: '4620XX'
  });
  const title = active === 'Overview' ? 'Overview' : active;
  const setPage = (page) => { setActive(page); setMobileNav(false); setQuery(''); };
  const addDocument = (data) => { setDocs([{ ...data, id: Date.now() }, ...docs]); setModal(null); setActive('Documents'); };

  useEffect(() => {
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setSearchOpen(true); }
      if (event.key === 'Escape') { setModal(null); setNotifications(false); setSearchOpen(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="app-shell">
      <ThreeBackdrop />
      <div className="ambient-vignette" />
      <aside className={'sidebar ' + (mobileNav ? 'sidebar-open' : '')}>
        <div className="sidebar-brand-row"><Brand /><button className="mobile-close" onClick={() => setMobileNav(false)}><X size={18} /></button></div>
        <div className="workspace-switch"><span className="workspace-mark">A</span><span><b>Personal workspace</b><small>Free plan · Prototype</small></span><ChevronDown size={14} /></div>
        <nav className="side-nav">
          {NAV.map((group) => <div className="nav-group" key={group.label}><span className="nav-label">{group.label}</span>{group.items.map((item) => { const Icon = item.icon; return <button key={item.id} className={'nav-item ' + (active === item.id ? 'active' : '') + (item.accent ? ' nav-ai' : '')} onClick={() => setPage(item.id)}><Icon size={17} strokeWidth={1.8} /><span>{item.id}</span>{item.badge && <small>{item.badge}</small>}{item.accent && <Sparkles size={13} className="nav-spark" />}</button>; })}</div>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-help"><span><CircleHelp size={16} /></span><div><b>Need a hand?</b><small>Explore the quick guide</small></div><ArrowUpRight size={14} /></div>
          <div className="sidebar-user"><div className="user-avatar">AS</div><div><b>Aarav M.</b><small>Personal account</small></div><MoreHorizontal size={18} /></div>
        </div>
      </aside>

      <div className="main-shell">
        <header className="topbar">
          <div className="topbar-left"><button className="mobile-menu-btn" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu size={20} /></button><span className="breadcrumb">Workspace</span><ChevronRight size={14} /><b>{title}</b></div>
          <div className="topbar-actions">
            {searchOpen ? <div className="search-box open"><Search size={15} /><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search documents..." onKeyDown={(e) => { if (e.key === 'Escape') { setSearchOpen(false); setQuery(''); } }} /><button onClick={() => { setSearchOpen(false); setQuery(''); }}><X size={14} /></button></div> : <button className="top-search" onClick={() => setSearchOpen(true)}><Search size={15} /><span>Search anything</span><kbd>⌘ K</kbd></button>}
            <span className="topbar-divider" />
            <div className="notification-wrap"><button className={'icon-button notification-button ' + (notifications ? 'selected' : '')} onClick={() => setNotifications(!notifications)} aria-label="Notifications"><Bell size={17} /><i /></button>{notifications && <div className="notification-popover"><div><b>Notifications</b><small>2 updates</small></div><p><span className="notice-dot aqua-dot" /> Scholarship application moved to review.</p><p><span className="notice-dot orange-dot" /> Domicile certificate needs a document check.</p><button onClick={() => setNotifications(false)}>Mark as viewed</button></div>}</div>
            <div className="top-avatar">AS</div>
          </div>
        </header>

        <main className="page-content">
          {active === 'Overview' && <Overview docs={docs} apps={apps} setPage={setPage} setModal={setModal} />}
          {active === 'Documents' && <Documents docs={docs} setDocs={setDocs} setModal={setModal} query={query} />}
          {active === 'My profile' && <Profile profile={profile} setProfile={setProfile} docs={docs} />}
          {active === 'Smart autofill' && <Autofill />}
          {active === 'Scan a form' && <ScanForm />}
          {active === 'Applications' && <Applications apps={apps} setApps={setApps} />}
          {active === 'Privacy & security' && <Privacy />}
          {active === 'Settings' && <SettingsPage />}
          <footer className="app-footer"><span>SARAL FORM <i>·</i> YOUR PAPERWORK, IN ORBIT.</span><span>Prototype workspace <b>v0.2</b></span><span><ShieldCheck size={12} /> Human review stays in control</span></footer>
        </main>
      </div>
      <Modal type={modal} onClose={() => setModal(null)} onAdd={addDocument} />
      {mobileNav && <button className="mobile-scrim" onClick={() => setMobileNav(false)} aria-label="Close navigation" />}
    </div>
  );
}

export default App;
