import React from "react";


function Nav() {
  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/5 bg-[#03040a]/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <a href="/">
          <img src="https://raw.githubusercontent.com/metaseeker1/barbarika_site/main/logo2.png" className="h-12 md:h-14 object-contain" />
        </a>
        <div className="hidden items-center gap-10 text-sm text-white/70 md:flex">
          <a href="/about">About</a>
          <a href="/store">Store</a>
        
          <a href="https://x.com/..." target="_blank">X</a>
        </div>
      </div>
    </nav>
  );
}

export default function About() {
  return (
    <main className="min-h-screen bg-[#03040a] text-white">
      
      {/* Same Navbar */}
      <Nav />

      {/* Center Content */}
      <section className="flex min-h-screen items-center justify-center px-6 pt-32 text-center">
        
        <div className="max-w-3xl">
          
          <h1 className="text-4xl md:text-6xl font-semibold tracking-[-0.04em]">
            About Tele Autonomy
          </h1>

          <p className="mt-8 text-xl leading-8 text-white/60">

      We are a team of engineers and roboticists who believe autonomous robot

      deployment will make the world fundamentally safer and more productive.

      Hardware has never been more advanced, but real-world deployment requires

      something deeper—judgment, adaptability, and the ability to learn from

      unpredictable environments that no simulation can fully capture.

    </p>

    <p className="mt-6 text-xl leading-8 text-white/60">

      Our experience in the field has shown that teleoperation is not a temporary

      workaround—it is the foundation of autonomy. Every session where a human

      controls a robot becomes training data for future models. The safety systems

      built for human operators become essential when AI takes over. Over time,

      robots learn from these interactions, make fewer mistakes, and move

      naturally toward autonomy.

    </p>

    <p className="mt-6 text-xl leading-8 text-white/60">

      Tele Autonomy builds high-performance teleoperation tools, services, and a

      global network of skilled operators. We enable our partners to deploy robots

      in the real world today—while continuously training the systems that will

      power fully autonomous robots tomorrow.

    </p>

        </div>

      </section>

    </main>
  );
}