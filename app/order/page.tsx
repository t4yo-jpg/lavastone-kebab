import Navbar from "@/components/Navbar"

const menuItems = [
  { emoji: "🥙", name: "Classic Döner", price: 4.50 },
  { emoji: "🥙", name: "XL Döner", price: 6.50 },
  { emoji: "🥙", name: "Veggie Döner", price: 4.00 },
  { emoji: "🌯", name: "Lavastone Wrap", price: 5.00 },
  { emoji: "🌯", name: "Chicken Wrap", price: 5.00 },
  { emoji: "🌯", name: "Veggie Wrap", price: 4.50 },
  { emoji: "🍟", name: "Döner Box", price: 7.50 },
  { emoji: "🍟", name: "Chicken Box", price: 7.50 },
  { emoji: "🍟", name: "Mixed Box", price: 8.50 },
  { emoji: "🧆", name: "Falafel (4pcs)", price: 2.50 },
  { emoji: "🥗", name: "Side Salad", price: 2.00 },
  { emoji: "🥤", name: "Soft Drink", price: 1.50 },
]

export default function OrderPage() {
  return (
    <main className="min-h-screen bg-[#1a1714] text-[#FAF7F2]">
      <Navbar />
      <div className="px-6 py-10 border-b border-white/10">
        <h1 className="text-5xl font-bold uppercase tracking-widest text-[#D85A30] mb-2">Order Online</h1>
        <p className="text-white/50 text-sm">Pick your items — pay direct — no platform fees.</p>
      </div>
      <div className="px-6 py-10 grid grid-cols-1 sm:grid-cols-2 gap-10">

        {/* LEFT — ITEM SELECTION */}
        <div>
          <h2 className="text-xs uppercase tracking-widest text-white/50 mb-4">Choose your items</h2>
          <div className="flex flex-col gap-3">
            {menuItems.map((item) => (
              <div key={item.name} className="flex justify-between items-center bg-white/5 border border-white/10 rounded-lg px-4 py-3 hover:border-orange-500/40 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{item.emoji}</span>
                  <span className="text-sm font-medium">{item.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-orange-500 font-bold text-sm">€{item.price.toFixed(2)}</span>
                  <button className="bg-orange-600 hover:bg-orange-800 text-white w-7 h-7 rounded flex items-center justify-center transition-colors">+</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — CUSTOMER DETAILS */}
        <div>
          <h2 className="text-xs uppercase tracking-widest text-white/50 mb-4">Your details</h2>
          <form className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Full Name</label>
              <input type="text" placeholder="Your name" className="bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-orange-500"/>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Phone</label>
              <input type="tel" placeholder="+49 000 000000" className="bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-orange-500"/>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Order Type</label>
              <select className="bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500">
                <option>Pickup</option>
                <option>Delivery</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Delivery Address (if delivery)</label>
              <input type="text" placeholder="Street, house number, city" className="bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-orange-500"/>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-white/50">Notes</label>
              <textarea placeholder="No onions, extra sauce..." rows={3} className="bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-orange-500 resize-none"/>
            </div>
            <div className="bg-white/5 border border-white/10 rounded px-4 py-3 flex justify-between items-center">
              <span className="text-sm text-white/50">Total</span>
              <span className="text-orange-500 font-bold text-lg">€0.00</span>
            </div>
            <button type="submit" className="bg-orange-600 hover:bg-orange-800 text-white font-semibold py-3 rounded transition-colors uppercase tracking-widest text-sm">
              Place Order
            </button>
          </form>
        </div>

      </div>
    </main>
  )
}
