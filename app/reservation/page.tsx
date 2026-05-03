import Navbar from "@/components/Navbar"

export default function ReservationPage() {
  return (
    <main className="min-h-screen bg-[#1a1714] text-[#FAF7F2]">
      <Navbar />
      <div className="px-6 py-10 border-b border-white/10">
        <h1 className="text-5xl font-bold uppercase tracking-widest text-[#D85A30] mb-2">Reserve a Table</h1>
        <p className="text-white/50 text-sm">Book your spot — we will have it ready for you.</p>
      </div>
      <div className="px-6 py-10 max-w-lg">
        <form className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-white/50">Full Name</label>
            <input type="text" placeholder="Your name" className="bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-orange-500"/>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-white/50">Phone Number</label>
            <input type="tel" placeholder="+49 000 000000" className="bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-orange-500"/>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-white/50">Date</label>
            <input type="date" className="bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500"/>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-white/50">Time</label>
            <select className="bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500">
              <option value="">Select a time</option>
              <option>11:00</option>
              <option>11:30</option>
              <option>12:00</option>
              <option>12:30</option>
              <option>13:00</option>
              <option>13:30</option>
              <option>18:00</option>
              <option>18:30</option>
              <option>19:00</option>
              <option>19:30</option>
              <option>20:00</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-white/50">Party Size</label>
            <select className="bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500">
              <option>1 person</option>
              <option>2 people</option>
              <option>3 people</option>
              <option>4 people</option>
              <option>5 people</option>
              <option>6+ people</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-white/50">Notes (optional)</label>
            <textarea placeholder="Any special requests?" rows={3} className="bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-orange-500 resize-none"/>
          </div>
          <button type="submit" className="bg-orange-600 hover:bg-orange-800 text-white font-semibold py-3 rounded transition-colors uppercase tracking-widest text-sm">
            Book Table
          </button>
        </form>
      </div>
    </main>
  )
}
