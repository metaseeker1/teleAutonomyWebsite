import React from "react";
import { ArrowRight, Zap, Video, Brain, Bot, Activity, Cpu, Radio, Database, Store, MessageCircle, Mail } from "lucide-react";

const assets = {
  dashboard: "https://raw.githubusercontent.com/metaseeker1/barbarika_site/main/Cream%20Black%20Typography%20Loop%20Brand%20Logo%20(4).png",
  logoFull:  "https://raw.githubusercontent.com/metaseeker1/barbarika_site/main/log1.png",
  logoMark:  "https://raw.githubusercontent.com/metaseeker1/barbarika_site/main/logo2.png",
  openarm:   "https://raw.githubusercontent.com/metaseeker1/barbarika_site/main/Openarm.png",
  humanoid:  "https://raw.githubusercontent.com/metaseeker1/barbarika_site/main/Humanoid.png",
  rebot:     "https://raw.githubusercontent.com/metaseeker1/barbarika_site/main/Rebot.png",
};

function Nav() {
  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/5 bg-[#03040a]/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        
        <a href="/" className="flex items-center gap-1">
  
  <img
    src={assets.logoMark}
    alt="Tele Autonomy"
    className="h-12 md:h-14 object-contain"
  />

<span
  className="text-lg md:text-xl tracking-tight text-white"
  style={{ fontFamily: "NeueMachina" }}
>
  Tele Autonomy
</span>

</a>
        <div className="hidden items-center gap-10 text-sm text-white/70 md:flex">
          
          {/* Internal pages */}
          <a href="/about" className="hover:text-white">
            About
          </a>

          <a href="/store" className="hover:text-white">
            Store
          </a>

          {/* External links */}
          

          <a
            href="https://x.com/teleautonomy"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            X
          </a>

        </div>
      </div>
    </nav>
  );
}

function Glow() {
  return (
    <>
      <div className="pointer-events-none absolute -right-32 top-20 h-[520px] w-[520px] rounded-full bg-violet-700/30 blur-[120px]" />
      <div className="pointer-events-none absolute left-1/3 top-72 h-[300px] w-[300px] rounded-full bg-blue-700/10 blur-[100px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]" />
    </>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#03040a] pt-24">
      <Glow />
      <div className="mx-auto grid min-h-[700px] max-w-7xl items-center gap-12 px-6 pb-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-violet-300">
            Robot control layer
          </div>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-white md:text-7xl">
            The teleoperation engine for frontier robotics.
          </h1>
          <p className="mt-7 max-w-xl text-xl leading-8 text-white/55">
            Teleoperate, collect rich training data, train models, and deploy robots quickly from one unified control workspace.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contact" className="group inline-flex items-center gap-4 rounded-2xl bg-violet-600 px-7 py-4 text-lg font-medium text-white shadow-[0_0_40px_rgba(124,58,237,0.45)] transition hover:bg-violet-500">
              Start Operating
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </a>
            <a href="#robots" className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-7 py-4 text-lg font-medium text-white/80 transition hover:bg-white/[0.06] hover:text-white">
              View robots
            </a>
          </div>
        </div>
        <div className="relative z-10">
          <div className="absolute -inset-10 rounded-full bg-violet-600/25 blur-[90px]" />
          <img src={assets.dashboard} alt="Tele Autonomy dashboard" className="relative w-full rotate-[-2deg] rounded-3xl drop-shadow-[0_50px_100px_rgba(88,28,135,0.45)]" />
        </div>
      </div>
    </section>
  );
}

const features = [
  { icon: Zap,      title: "Teleoperate",              text: "Teleoperate with VR, Exo, or leader arms with precision and low latency." },
  { icon: Video,    title: "Rich training data capture", text: "Record any session as synchronized video, telemetry, and operator commands." },
  { icon: Brain,    title: "Train intelligent robots",  text: "Pull clean robot data into imitation learning and reinforcement learning pipelines." },
  { icon: Bot,      title: "Shared Autonomy",           badge: "COMING SOON", text: "AI-assisted control handles alignment, stabilization, and low-level execution." },
  { icon: Activity, title: "Low Latency",               badge: "COMING SOON", text: "End-to-end control latency as low as 50ms for responsive teleoperation." },
];

function FeatureSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#03040a] px-6 py-28 lg:px-8">
      <div className="pointer-events-none absolute left-0 top-20 h-[500px] w-[500px] rounded-full bg-violet-700/10 blur-[120px]" />
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div>
          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white md:text-6xl">Start Tele-Operating in seconds</h2>
          <div className="mt-12 divide-y divide-white/10">
            {features.map((item) => (
              <div key={item.title} className="grid grid-cols-[90px_1fr] gap-8 py-7 first:pt-0">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-violet-300/20 bg-white/[0.02] text-violet-300 shadow-[0_0_28px_rgba(124,58,237,0.12)]">
                  <item.icon className="h-9 w-9" strokeWidth={1.8} />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-4">
                    <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white">{item.title}</h3>
                    {item.badge && (
                      <span className="rounded-lg border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-semibold text-violet-200">{item.badge}</span>
                    )}
                  </div>
                  <p className="mt-2 max-w-xl text-lg leading-7 text-white/55">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-violet-600/30 blur-[70px]" />
          <div className="relative overflow-hidden rounded-[2rem] border border-violet-400 bg-[#090a12] p-3 shadow-[0_0_60px_rgba(124,58,237,0.35)]">
            <div className="aspect-[9/12] overflow-hidden rounded-[1.5rem] bg-gradient-to-b from-white/10 to-white/0">
              <video
  src="https://raw.githubusercontent.com/metaseeker1/barbarika_site/main/demo.mp4"
  autoPlay
  loop
  muted
  playsInline
  className="h-full w-full object-cover rounded-[1.5rem]"
/>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-black/50 backdrop-blur-md">
                <div className="ml-1 h-0 w-0 border-y-[15px] border-l-[24px] border-y-transparent border-l-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const robots = [
  { image: assets.openarm,  status: "NOW AVAILABLE", name: "OPENARM",       label: "6+1DOF ROBOTICS ARM",  text: "High-performance, open-source robotic arm with 6+1 DoF. Built for research, industry, and everything in between.", tags: ["6+1 DOF", "OPEN-SOURCE", "MODULAR", "ROS 2 READY"] },
  { image: assets.rebot,    status: "COMING SOON",   name: "REBOT",          label: "MODULAR RESEARCH ARM", text: "Modular research arm designed for extensibility and precision manipulation in complex environments.",              tags: ["6 DOF", "MODULAR", "RESEARCH GRADE", "SDK"] },
  { image: assets.humanoid, status: "COMING SOON",   name: "Open-Humanoid", label: "HUMANOID ROBOT",       text: "Advanced humanoid robot for education, research, and real-world applications. Programmable. Agile. Intelligent.", tags: ["23 DOF", "AI-POWERED", "2HR BATTERY", "FULL SDK"] },
];

function Robots() {
  return (
    <section id="robots" className="relative overflow-hidden border-y border-violet-500/50 bg-[#03040a] px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.35em] text-violet-400">Supported Robots</p>
        <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-white md:text-6xl">Built for control. Designed for autonomy.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-xl leading-8 text-white/50">We work with open-source robots, build yourself, or buy devkits from our store.</p>
      </div>
      <div className="mx-auto mt-16 grid max-w-7xl gap-6 lg:grid-cols-3">
        {robots.map((robot, index) => (
          <article key={robot.name} className={`group relative overflow-hidden rounded-2xl border bg-white/[0.015] p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.035] ${index === 0 ? "border-violet-500 shadow-[0_0_45px_rgba(124,58,237,0.22)]" : "border-white/10"}`}>
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/80 to-transparent opacity-0 transition group-hover:opacity-100" />
            <span className="inline-flex rounded-md border border-violet-400/50 bg-violet-500/10 px-3 py-2 font-mono text-xs font-bold uppercase tracking-widest text-violet-300">{robot.status}</span>
            <div className="mt-4 flex h-72 items-center justify-center rounded-xl bg-gradient-to-b from-violet-500/10 to-transparent">
              <img src={robot.image} alt={robot.name} className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105" />
            </div>
            <h3 className="mt-8 font-mono text-4xl font-black tracking-[-0.06em] text-white">{robot.name}</h3>
            <p className="mt-3 font-mono text-lg font-bold uppercase tracking-widest text-violet-400">{robot.label}</p>
            <p className="mt-5 min-h-[88px] text-lg leading-7 text-white/55">{robot.text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {robot.tags.map((tag) => (
                <span key={tag} className="rounded-lg border border-white/10 px-3 py-2 font-mono text-xs text-white/50">{tag}</span>
              ))}
            </div>
            <a href="#contact" className="mt-8 inline-flex items-center gap-3 font-mono text-sm font-bold uppercase tracking-widest text-violet-400 transition hover:text-violet-200">
              Learn More <ArrowRight className="h-4 w-4" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Platform() {
  const items = [
    { icon: Radio,    title: "Control", text: "Connect operators to robots over VR, exo, or leader-arm interfaces." },
    { icon: Database, title: "Record",  text: "Capture synchronized video, depth, telemetry, and command streams." },
    { icon: Cpu,      title: "Train",   text: "Turn real sessions into datasets for robot learning and autonomy." },
    { icon: Store,    title: "Deploy",  text: "Run pilots, manage robots, and scale teleoperation workflows." },
  ];
  return (
    <section className="bg-[#03040a] px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-violet-400">Platform</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-white md:text-6xl">One stack from human control to robot autonomy.</h2>
          </div>
          <p className="text-xl leading-8 text-white/55">Tele Autonomy gives robotics teams the missing control and data layer: operators can execute tasks today, while every session compounds into better training data for tomorrow's autonomy.</p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
              <item.icon className="h-9 w-9 text-violet-300" strokeWidth={1.8} />
              <h3 className="mt-6 text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 leading-7 text-white/50">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#03040a] px-6 py-28 lg:px-8">
      <div className="absolute right-20 top-20 h-80 w-80 rounded-full bg-violet-700/20 blur-[100px]" />
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_0.8fr] lg:items-center">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 shadow-2xl backdrop-blur">
          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white md:text-5xl">Contact us</h2>
          <form className="mt-8 space-y-5">
            <label className="block">
              <span className="text-sm text-white/70">Name</span>
              <input className="mt-2 w-full rounded-xl border border-white/10 bg-[#090a12] px-4 py-4 text-white outline-none transition focus:border-violet-400" />
            </label>
            <label className="block">
              <span className="text-sm text-white/70">Email address</span>
              <input className="mt-2 w-full rounded-xl border border-white/10 bg-[#090a12] px-4 py-4 text-white outline-none transition focus:border-violet-400" />
            </label>
            <label className="block">
              <span className="text-sm text-white/70">Leave a message</span>
              <textarea rows={4} className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-[#090a12] px-4 py-4 text-white outline-none transition focus:border-violet-400" />
            </label>
            <button type="button" className="w-full rounded-xl bg-white px-5 py-4 text-lg font-semibold text-black transition hover:bg-violet-200">Submit</button>
          </form>
        </div>
        <div className="flex flex-col items-center justify-center text-center">
          <img src={assets.logoMark} alt="Tele Autonomy mark" className="h-64 w-64 object-contain drop-shadow-[0_0_60px_rgba(255,255,255,0.25)]" />
          <p className="mt-10 max-w-md text-xl leading-8 text-white/55">Building the fastest path to robot autonomy through teleoperation, shared autonomy, and real-world training data.</p>
          <div className="mt-8 flex gap-4">
            
            <p className="mt-6 text-xl text-violet-300 font-medium">
  contact: pk@teleautonomy.ai
</p>
           
          </div>
        </div>
      </div>
    </section>
    
  );
}



export default function Home() {
  return (
    <main className="min-h-screen bg-[#03040a] font-sans text-white selection:bg-violet-500/40">
      <Nav />
      <Hero />
      <FeatureSection />
      <Robots />
      <Contact />

      <footer className="border-t border-white/10 bg-[#03040a] px-6 py-8 text-center text-sm text-white/40">
        © 2026 Tele Autonomy. Teleoperate. Collect data. Train robots. Deploy autonomy.
      </footer>
    </main>
  );
}