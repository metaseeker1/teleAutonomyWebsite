import React, { useState } from "react";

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

const products = [
  {
    name: "OpenArm Devkit",
    status: "PREORDER",
    price: "$25,000 Full Kit",
    image:
      "https://raw.githubusercontent.com/metaseeker1/barbarika_site/main/Openarm.png",
    desc: "Included 1 Follower Arm, Exo, VR, Devmachine,3 Depth cameras, Wheeled base, lights",
  },
  {
    name: "Rebot",
    status: "COMING SOON",
    price: "Preorder",
    image:
      "https://raw.githubusercontent.com/metaseeker1/barbarika_site/main/Rebot.png",
    desc: "Modular research robot for manipulation experiments and shared autonomy workflows.",
  },
  {
    name: "Humanoid Devkit",
    status: "COMING SOON",
    price: "Preorder",
    image:
      "https://raw.githubusercontent.com/metaseeker1/barbarika_site/main/Humanoid.png",
    desc: "Humanoid robot devkit for teleoperation, training data, and autonomy pilots.",
  },
];

export default function Store() {
  const [showContact, setShowContact] = useState(false);

  return (
    <main className="min-h-screen bg-[#03040a] text-white">
      <Nav />

      <section className="px-6 pt-40 pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.35em] text-violet-400">
            Tele Autonomy Store
          </p>

          <h1 className="mt-5 text-5xl font-semibold tracking-[-0.04em] md:text-7xl">
            Robot devkits for builders.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-xl leading-8 text-white/55">
            Preorder open-source robots, teleoperation devices, and development
            kits for real-world robotics.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl gap-6 md:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.name}
              className="rounded-2xl border border-white/10 bg-white/[0.025] p-6"
            >
              <span className="rounded-md border border-violet-400/40 bg-violet-500/10 px-3 py-2 text-xs font-bold tracking-widest text-violet-300">
                {product.status}
              </span>

              <div className="mt-6 flex h-72 items-center justify-center rounded-xl bg-gradient-to-b from-violet-500/10 to-transparent">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-full object-contain"
                />
              </div>

              <h2 className="mt-8 text-3xl font-semibold">{product.name}</h2>

              <p className="mt-3 text-lg text-violet-300">{product.price}</p>

              <p className="mt-4 min-h-[90px] leading-7 text-white/55">
                {product.desc}
              </p>

              <button
                onClick={() => setShowContact(true)}
                className="mt-6 w-full rounded-xl bg-white px-5 py-4 font-semibold text-black hover:bg-violet-200"
              >
                Preorder
              </button>
            </article>
          ))}
        </div>

        {showContact && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6 backdrop-blur">
            <div className="max-w-md rounded-3xl border border-white/10 bg-[#090a12] p-8 text-center shadow-2xl">
              <h2 className="text-3xl font-semibold">Preorder Contact</h2>

              <p className="mt-4 text-lg text-white/60">
                Please contact:
              </p>

              <p className="mt-3 text-xl font-semibold text-violet-300">
                pk@teleautonomy.ai
              </p>

              <button
                onClick={() => setShowContact(false)}
                className="mt-8 rounded-xl bg-white px-6 py-3 font-semibold text-black"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}