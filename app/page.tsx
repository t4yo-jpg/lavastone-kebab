import Navbar from "@/components/Navbar"

export default function Home() {

  return (
    <main className="min-h-screen bg-[#1a1714] text-[#FAF7F2] font-sans">

      <Navbar />

      {/* HERO */}
      <section className="flex flex-col items-start justify-center px-6 py-20 max-w-2xl">
        <div className="flex items-center gap-2 bg-[#D85A30]/15 border border-[#D85A30]/40 px-3 py-1 rounded text-[#D85A30] text-xs tracking-widest uppercase mb-6">
          ★★★★½ · 4.5 · 113 Reviews
        </div>
        <h1 className="text-6xl font-bold tracking-tight leading-none mb-4 uppercase">
          Fired on <span className="text-[#D85A30] block">Lavastone</span>
        </h1>
        <p className="text-white/50 text-base leading-relaxed max-w-md mb-8">
          Authentic döner kebab grilled on natural lavastone. Dine-in, takeaway,
          or direct delivery — Zeppelinstraße 3, Mülheim an der Ruhr.
        </p>
        <div className="flex gap-3 flex-wrap">
          <a href="/order" className="bg-[#D85A30] hover:bg-[#993C1D] text-white font-semibold px-6 py-3 rounded transition-colors">
            Order Online
          </a>
          <a href="/reservation" className="border border-white/30 hover:border-white/70 text-white px-6 py-3 rounded transition-colors">
            Reserve a Table
          </a>
        </div>
      </section>

      {/* INFO BAR */}
      <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-b border-white/10">
        {[
          { icon: "🍽", title: "Dine-in", sub: "Table service available" },
          { icon: "🛍", title: "Takeaway", sub: "Ready in minutes" },
          { icon: "🚴", title: "Delivery", sub: "No-contact available" },
          { icon: "📍", title: "Mülheim a.d. Ruhr", sub: "Zeppelinstraße 3" },
        ].map((item) => (
          <div key={item.title} className="flex items-center gap-3 px-4 py-4 border-r border-white/10 last:border-r-0">
            <span className="text-xl">{item.icon}</span>
            <div>
              <p className="text-sm font-medium">{item.title}</p>
              <p className="text-xs text-white/40">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* MENU PREVIEW */}
      <section id="menu" className="px-6 py-12">
        <div className="flex justify-between items-baseline mb-6">
          <h2 className="text-3xl font-bold uppercase tracking-widest">Popular Items</h2>
          <a href="/menu" className="text-[#D85A30] text-xs uppercase tracking-widest hover:underline">
            Full menu →
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { emoji: "🥙", name: "Classic Döner", desc: "Chicken or beef, fresh bread, house salad & garlic sauce", price: "€4.50" },
            { emoji: "🌯", name: "Lavastone Wrap", desc: "Signature wrap with grilled meat, chilli & tzatziki", price: "€5.00" },
            { emoji: "🍟", name: "Döner Box", desc: "Meat over rice or fries with two sauces of your choice", price: "€7.50" },
          ].map((item) => (
            <div key={item.name} className="bg-white/[0.03] border border-white/10 rounded-lg p-4 hover:border-[#D85A30]/40 transition-colors">
              <span className="text-3xl mb-3 block">{item.emoji}</span>
              <p className="text-sm font-semibold mb-1">{item.name}</p>
              <p className="text-xs text-white/40 leading-relaxed mb-4">{item.desc}</p>
              <div className="flex justify-between items-center">
                <span className="text-[#D85A30] font-bold text-lg">{item.price}</span>
                <button className="bg-[#D85A30] hover:bg-[#993C1D] text-white w-7 h-7 rounded flex items-center justify-center text-lg transition-colors">
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ORDER BANNER */}
      <section className="mx-6 mb-12 bg-[#D85A30]/10 border border-[#D85A30]/20 rounded-lg px-6 py-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="font-semibold text-base">Skip the queue. Order direct.</p>
          <p className="text-white/50 text-sm">No platform fees — you pay less, we earn more.</p>
        </div>
        <a href="/order" className="bg-[#D85A30] hover:bg-[#993C1D] text-white font-semibold px-5 py-2 rounded text-sm transition-colors whitespace-nowrap">
          Order Now →
        </a>
      </section>

      {/* FOOTER */}
      <footer className="flex flex-col sm:flex-row justify-between items-start sm:items-center px-6 py-6 border-t border-white/10 gap-4">
        <div>
          <p className="text-[#D85A30] font-bold tracking-widest uppercase text-sm">Lavastone Kebab</p>
          <p className="text-white/30 text-xs mt-1">Zeppelinstraße 3 · 45470 Mülheim an der Ruhr</p>
        </div>
        <div className="flex gap-4 text-xs text-white/30">
          <a href="#" className="hover:text-white/60">Impressum</a>
          <a href="#" className="hover:text-white/60">Privacy</a>
          <a href="#" className="hover:text-white/60">Contact</a>
        </div>
      </footer>

      {/* CHAT BUBBLE */}
      <button className="fixed bottom-6 right-6 bg-[#D85A30] hover:bg-[#993C1D] text-white w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-lg transition-colors">
        💬
      </button>

    </main>
  );

}