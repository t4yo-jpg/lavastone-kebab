export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 border-b border-white/10 bg-[#1a1714]">
      <a href="/" className="text-[#D85A30] text-xl font-bold tracking-widest uppercase">
        Lavastone Kebab
      </a>
      <div className="hidden sm:flex gap-6 text-xs tracking-widest uppercase text-white/60">
        <a href="/menu" className="hover:text-[#D85A30] transition-colors">Menu</a>
        <a href="/order" className="hover:text-[#D85A30] transition-colors">Order</a>
        <a href="/reservation" className="hover:text-[#D85A30] transition-colors">Reserve</a>
      </div>
      <a href="/order" className="bg-[#D85A30] hover:bg-[#993C1D] text-white text-xs font-semibold px-4 py-2 rounded transition-colors tracking-wide uppercase">
        Order Now
      </a>
    </nav>
  )
}