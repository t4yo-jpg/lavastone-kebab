import Navbar from "@/components/Navbar"

const mockOrders = [
  { id: "001", name: "Ahmed K.", items: "Classic Döner, Soft Drink", total: "€6.00", type: "Pickup", status: "New" },
  { id: "002", name: "Sara M.", items: "Lavastone Wrap, Side Salad", total: "€7.00", type: "Delivery", status: "Preparing" },
  { id: "003", name: "Jonas B.", items: "Mixed Box", total: "€8.50", type: "Pickup", status: "Ready" },
]

const mockReservations = [
  { id: "R01", name: "Familie Weber", date: "2026-05-02", time: "19:00", party: "4 people", notes: "Window seat please" },
  { id: "R02", name: "Lena S.", date: "2026-05-02", time: "12:30", party: "2 people", notes: "" },
  { id: "R03", name: "Marco T.", date: "2026-05-03", time: "20:00", party: "6+ people", notes: "Birthday dinner" },
]

const statusColor = {
  New: "bg-blue-900/40 text-blue-300 border-blue-700",
  Preparing: "bg-yellow-900/40 text-yellow-300 border-yellow-700",
  Ready: "bg-green-900/40 text-green-300 border-green-700",
}

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#1a1714] text-[#FAF7F2]">
      <Navbar />
      <div className="px-6 py-10 border-b border-white/10">
        <h1 className="text-5xl font-bold uppercase tracking-widest text-[#D85A30] mb-2">Admin Dashboard</h1>
        <p className="text-white/50 text-sm">All orders and reservations in one place.</p>
      </div>
      <div className="px-6 py-10 flex flex-col gap-12">
        <div>
          <h2 className="text-xs uppercase tracking-widest text-[#D85A30] font-semibold mb-4 border-b border-white/10 pb-2">Live Orders</h2>
          <div className="flex flex-col gap-3">
            {mockOrders.map((order) => (
              <div key={order.id} className="bg-white/5 border border-white/10 rounded-lg px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/30">#{order.id}</span>
                    <span className="text-sm font-semibold">{order.name}</span>
                    <span className="text-xs text-white/40">· {order.type}</span>
                  </div>
                  <p className="text-xs text-white/50">{order.items}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-orange-500 font-bold">{order.total}</span>
                  <span className={`text-xs px-3 py-1 rounded-full border ${statusColor[order.status as keyof typeof statusColor]}`}>{order.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-xs uppercase tracking-widest text-[#D85A30] font-semibold mb-4 border-b border-white/10 pb-2">Reservations</h2>
          <div className="flex flex-col gap-3">
            {mockReservations.map((res) => (
              <div key={res.id} className="bg-white/5 border border-white/10 rounded-lg px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/30">#{res.id}</span>
                    <span className="text-sm font-semibold">{res.name}</span>
                    <span className="text-xs text-white/40">· {res.party}</span>
                  </div>
                  {res.notes && <p className="text-xs text-white/50">{res.notes}</p>}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-white/50">{res.date}</span>
                  <span className="text-sm font-bold text-orange-500">{res.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
