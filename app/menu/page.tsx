import Navbar from "@/components/Navbar"

const menuItems = [
  { category: "Döner", items: [
    { emoji: "🥙", name: "Classic Döner", desc: "Chicken or beef, fresh bread, house salad & garlic sauce", price: "€4.50" },
    { emoji: "🥙", name: "XL Döner", desc: "Double meat, extra salad, two sauces of your choice", price: "€6.50" },
    { emoji: "🥙", name: "Veggie Döner", desc: "Falafel, fresh salad, tzatziki & house sauce", price: "€4.00" },
  ]},
  { category: "Wraps", items: [
    { emoji: "🌯", name: "Lavastone Wrap", desc: "Signature wrap with grilled meat, chilli & tzatziki", price: "€5.00" },
    { emoji: "🌯", name: "Chicken Wrap", desc: "Grilled chicken, lettuce, tomato & garlic sauce", price: "€5.00" },
    { emoji: "🌯", name: "Veggie Wrap", desc: "Falafel, roasted peppers, hummus & fresh herbs", price: "€4.50" },
  ]},
  { category: "Boxes", items: [
    { emoji: "🍟", name: "Döner Box", desc: "Meat over rice or fries with two sauces", price: "€7.50" },
    { emoji: "🍟", name: "Chicken Box", desc: "Grilled chicken over rice with salad & garlic sauce", price: "€7.50" },
    { emoji: "🍟", name: "Mixed Box", desc: "Chicken & beef over rice with all sauces", price: "€8.50" },
  ]},
  { category: "Extras", items: [
    { emoji: "🧆", name: "Falafel (4pcs)", desc: "Crispy fried falafel with dipping sauce", price: "€2.50" },
    { emoji: "🥗", name: "Side Salad", desc: "Fresh house salad with lemon dressing", price: "€2.00" },
    { emoji: "🥤", name: "Soft Drink", desc: "Cola, Fanta, Sprite or Water", price: "€1.50" },
  ]},
]

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-[#1a1714] text-[#FAF7F2]">
      <Navbar />
      <div className="px-6 py-10 border-b border-white/10">
        <h1 className="text-5xl font-bold uppercase tracking-widest text-[#D85A30] mb-2">Our Menu</h1>
        <p className="text-white/50 text-sm">Fresh ingredients. Grilled on lavastone. Every day.</p>
      </div>
      <div className="px-6 py-10 flex flex-col gap-12">
        {menuItems.map((section) => (
          <div key={section.category}>
            <h2 className="text-xs uppercase tracking-widest text-[#D85A30] font-semibold mb-4 border-b border-white/10 pb-2">{section.category}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {section.items.map((item) => (
                <div key={item.name} className="bg-white/5 border border-white/10 rounded-lg p-4 hover:border-orange-500/40 transition-colors">
                  <span className="text-3xl mb-3 block">{item.emoji}</span>
                  <p className="text-sm font-semibold mb-1">{item.name}</p>
                  <p className="text-xs text-white/40 leading-relaxed mb-4">{item.desc}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-orange-500 font-bold text-lg">{item.price}</span>
                    <button className="bg-orange-600 hover:bg-orange-800 text-white w-7 h-7 rounded flex items-center justify-center text-lg">+</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mx-6 mb-12 bg-orange-900/20 border border-orange-800/30 rounded-lg px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <p className="font-semibold">Ready to order?</p>
          <p className="text-white/50 text-sm">Order direct — no platform fees.</p>
        </div>
        <a href="/order" className="bg-orange-600 hover:bg-orange-800 text-white font-semibold px-5 py-2 rounded text-sm">Order Now</a>
      </div>
    </main>
  )
}
