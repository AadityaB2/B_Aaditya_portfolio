"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { playerData } from "../data/playerData";
import { videos } from "../data/videos";

const nav = [["Home", "home"], ["Highlights", "highlights"], ["About", "about"], ["Career", "career"], ["Stats", "stats"], ["Videos", "videos"], ["Contact", "contact"]];

function ArrowIcon() { return <span aria-hidden="true">↗</span>; }
function BallIcon() { return <span className="ball-icon" aria-hidden="true"><i /></span>; }

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .65, delay }}>{children}</motion.div>;
}

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0; const duration = 1200; const tick = performance.now();
    const run = (now: number) => { const p = Math.min((now - tick) / duration, 1); setCount(Math.round(value * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(run); };
    requestAnimationFrame(run);
  }, [inView, value]);
  return <span ref={ref}>{count}{suffix}</span>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><a href="#home" className="brand" aria-label="Aaditya Balasubramanian home"><span>AB</span><b>AADITYA</b></a><nav className={open ? "open" : ""}>{nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}</nav><button className="menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation"><i /><i /></button></header>;
}

function Hero() {
  return <section id="home" className="hero"><div className="flood flood-a" /><div className="flood flood-b" /><div className="pitch-lines" /><div className="hero-content"><motion.div initial={{ opacity: 0, x: -25 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7 }}><p className="eyebrow"><span /> Tamil Nadu · Chennai</p><h1><span>AADITYA</span><span>BALASUBRAMANIAN</span></h1><p className="hero-role">LEFT-ARM SPINNER <em>/</em> RIGHT-HAND BATSMAN</p><div className="hero-actions"><a className="button gold" href="#stats">View performance <ArrowIcon /></a><a className="button ghost" href="#videos">Watch highlights <span>▶</span></a></div></motion.div><motion.div className="player-visual" initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .15 }}><span className="outline-name">AADI</span><div className="player-number">93<small>STATE<br/>WICKETS</small></div><img className="aadi-photo" src="./images/aadi.jpg" alt="Aaditya in his Lyca Kovai Kings jersey" /><BallIcon /></motion.div></div><div className="hero-ticker">{playerData.headlineStats.map((item, i) => <div key={item.label}><strong>{item.value}</strong><span>{item.label}</span>{i < 2 && <b>•</b>}</div>)}</div><a className="scroll-hint" href="#highlights">SCROLL TO EXPLORE <span>↓</span></a></section>;
}

function SectionHeading({ index, kicker, title, copy }: { index: string; kicker: string; title: string; copy?: string }) {
  return <div className="section-heading"><div><p className="eyebrow"><span /> {index} / {kicker}</p><h2>{title}</h2></div>{copy && <p>{copy}</p>}</div>;
}

function Highlights() {
  return <section id="highlights" className="highlights"><div className="marquee"><div>{[...playerData.highlights, ...playerData.highlights].map((h, i) => <span key={i}><b>✦</b>{h}</span>)}</div></div><Reveal className="award-grid"><div className="award-feature"><p>RECOGNITION / NOV 2022</p><h3>TNCA RAMAN<br/>AWARD</h3><span>Deserving Young Cricketer</span></div><div className="achievement-stack"><div><b>02</b><p>NATIONAL CRICKET<br/>ACADEMY SELECTIONS</p><small>U16 · U19</small></div><div><b>03</b><p>TAMIL NADU<br/>AGE-GROUP TEAMS</p><small>U16 · U19 · U23</small></div></div></Reveal></section>;
}

function About() {
  return <section id="about" className="section about"><SectionHeading index="01" kicker="Player profile" title="THE QUIET THREAT." copy="Built on control. Proven by wickets."/><div className="about-grid"><Reveal className="profile-frame"><img className="aadi-photo" src="./images/aadi.jpg" alt="Aaditya in his Lyca Kovai Kings jersey" /></Reveal><Reveal className="profile-copy" delay={.12}><p className="lead">{playerData.bio}</p><div className="facts"><div><small>FULL NAME</small><b>{playerData.name}</b></div><div><small>DATE OF BIRTH</small><b>{playerData.dob}</b></div><div><small>BASE</small><b>{playerData.location}</b></div><div><small>PLAYING ROLE</small><b>{playerData.role}</b></div></div></Reveal></div></section>;
}

function Career() {
  return <section id="career" className="section career"><SectionHeading index="02" kicker="Representation" title="THE CLIMB." copy="From Tamil Nadu’s pathways to the first-division arena."/><div className="timeline">{playerData.timeline.map((item, i) => <Reveal key={`${item.year}-${item.title}`} className="timeline-item" delay={(i % 3) * .05}><span className="timeline-index">{String(i + 1).padStart(2, "0")}</span><time>{item.year}</time><h3>{item.title}</h3><b>{item.type}</b></Reveal>)}</div></section>;
}

const tooltipStyle = { background: "#121a20", border: "1px solid #344047", borderRadius: 0, color: "#f5f5f0" };
function Stats() {
  const [tab, setTab] = useState<"state" | "league">("state");
  const rows = tab === "state" ? playerData.stateStats : playerData.leagueStats;
  const totals = useMemo(() => ({ wickets: rows.reduce((a, b) => a + b.wickets, 0), matches: rows.reduce((a, b) => a + b.matches, 0), best: Math.max(...rows.map(x => x.wickets)) }), [rows]);
  return <section id="stats" className="section stats"><SectionHeading index="03" kicker="Performance" title="Through the seasons" copy="The record across state tournaments and Chennai league cricket."/><div className="stats-tabs" role="tablist"><button className={tab === "state" ? "active" : ""} onClick={() => setTab("state")}>State level</button><button className={tab === "league" ? "active" : ""} onClick={() => setTab("league")}>League level</button></div><div className="big-stats"><div><small>{tab === "state" ? "STATE WICKETS" : "LEAGUE WICKETS"}</small><strong><CountUp value={totals.wickets}/></strong><p>{tab === "state" ? "Across 31 matches" : `Across ${totals.matches} matches`}</p></div><div><small>BEST CAMPAIGN</small><strong><CountUp value={totals.best}/></strong><p>Wickets in one season</p></div><div><small>SCOUTING SIGNAL</small><strong>{tab === "state" ? "2×" : "7W"}</strong><p>{tab === "state" ? "NCA selections" : "Best innings haul"}</p></div></div><div className="chart-table-grid"><Reveal className="chart-card"><div className="chart-title"><b>WICKETS BY CAMPAIGN</b><span>● WICKETS</span></div><ResponsiveContainer width="100%" height={330}><BarChart data={rows} margin={{ top: 25, right: 5, left: -25, bottom: 10 }}><CartesianGrid stroke="#253038" vertical={false}/><XAxis dataKey="short" stroke="#7d8a91" tick={{ fontSize: 10 }} interval={0}/><YAxis stroke="#7d8a91" tick={{ fontSize: 11 }}/><Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(244,180,0,.06)" }}/><Bar dataKey="wickets" fill="#f4b400" radius={[2,2,0,0]}/></BarChart></ResponsiveContainer></Reveal><Reveal className="table-card" delay={.1}><div className="table-head"><span>CAMPAIGN</span><span>M</span><span>W</span><span>SIGNAL</span></div>{rows.map(row => <div className="table-row" key={`${row.year}-${row.name}`}><span><small>{row.year}</small><b>{row.name}</b></span><span>{row.matches}</span><strong>{row.wickets}</strong><span>{row.achievement && <em>{row.achievement}</em>}</span></div>)}</Reveal></div><div className="callout"><span>✦</span><p>{tab === "state" ? "40 WICKETS · VIJAY MERCHANT TROPHY" : "FOUR MAJOR HAULS · TWO FIRST-DIVISION SEASONS"}</p><small>{tab === "state" ? "2nd highest wicket-taker · Selected for NCA" : "One 7W · one 6W · two 5W hauls"}</small></div></section>;
}

function Videos() {
  return <section id="videos" className="section videos"><SectionHeading index="04" kicker="Highlights" title="SEE THE CRAFT." copy="Seven silent clips. Select a clip to watch in full screen using the player controls."/>
    <div className="video-grid">{videos.map(id => (
      <video key={id} aria-label={`Cricket highlight ${id}`} controls playsInline preload="none"
        poster={`./clips/${id}.jpg`} src={`./clips/${id}.mp4`} />
    ))}</div></section>;
}

function Contact() {
  const submit = (e: React.FormEvent) => { e.preventDefault(); alert("Thanks — this form is ready to connect to an email service in Phase 2."); };
  return <section id="contact" className="contact"><Reveal><p className="eyebrow"><span/> 05 / For agents & scouts</p><h2>LET’S TALK<br/><em>CRICKET.</em></h2><p>Interested in scouting or representation? Get in touch.</p><a className="phone" href={`tel:${playerData.phoneLink}`}>{playerData.phone} <ArrowIcon/></a><a style={{display:"block", color:"var(--gold)"}} href="mailto:aadi.ckt@gmail.com">aadi.ckt@gmail.com</a><span className="location">CHENNAI · TAMIL NADU · INDIA</span></Reveal><Reveal className="contact-form" delay={.12}><form onSubmit={submit}><label>Name<input name="name" required placeholder="Your name"/></label><label>Email<input name="email" type="email" required placeholder="you@club.com"/></label><label>Message<textarea name="message" required placeholder="Tell us about the opportunity"/></label><button className="button gold" type="submit">Send enquiry <ArrowIcon/></button></form><button className="resume" onClick={() => alert("Player resume PDF will be added here shortly.")}>↓ Download player résumé <small>PDF · COMING SOON</small></button></Reveal></section>;
}

export default function PortfolioClient() {
  return <main><Header/><Hero/><Highlights/><About/><Career/><Stats/><Videos/><Contact/><footer><div className="brand"><span>AB</span><b>AADITYA</b></div><p>LEFT-ARM SPINNER · CHENNAI, INDIA</p><a href="#home">BACK TO TOP ↑</a></footer></main>;
}
