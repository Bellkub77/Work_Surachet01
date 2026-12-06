import Footer from "@/components/Footer";
import Button from "@/components/Button";
const menu = [
  {
    name: "Espresso",
    description: "เข้มข้น หอมกลิ่นคั่ว",
    price: 60,
  },
  {
    name: "Americano",
    description: "ดื่มง่าย ชื่นใจ",
    price: 55,
  },
  {
    name: "Latte",
    description: "นมนุ่ม กาแฟละมุน",
    price: 75,
  },
  {
    name: "Cappuccino",
    description: "ฟองนมหนานุ่ม",
    price: 75,
  },
  {
    name: "Mocha",
    description: "กาแฟผสมช็อกโกแลต",
    price: 80,
  },
  {
    name: "Matcha Latte",
    description: "ชาเขียวนมหอมละมุน",
    price: 85,
  },
];

function MenuCard({ name, description, price }) {
  return (
    <article className="rounded-xl border border-brand-100 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-semibold">{name}</h3>
      <p className="mt-1 text-sm text-stone-600">{description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-bold text-brand-900">{price} บาท</span>
        <Button>สั่งเลย</Button>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-50 text-stone-800">
      {/* Navbar */}
      <nav className="sticky top-0 z-10 border-b border-brand-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <span className="text-xl font-bold text-brand-900">ชายขายน้ำ</span>
          <div className="hidden gap-6 text-sm font-medium sm:flex">
            <a href="#menu" className="hover:text-brand-600">
              เมนู
            </a>
            <a href="#contact" className="hover:text-brand-600">
              ติดต่อ
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="mx-auto max-w-5xl px-4 py-16 text-center sm:py-24">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          ชายขายน้ำ เริ่มต้นวันดี ๆ
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-stone-600">
          ชายขายน้ำ ร้านกาแฟสมมติสำหรับฝึกทำเว็บ
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button>ดูเมนู</Button>
          <a
            href="#contact"
            className="rounded-full border border-brand-600 px-5 py-2 font-medium text-brand-600 transition-colors hover:bg-brand-100"
          >
            เกี่ยวกับร้าน
          </a>
        </div>
      </header>

      {/* Menu */}
      <main id="menu" className="mx-auto max-w-5xl px-4 pb-16">
        <h2 className="mb-6 text-2xl font-bold">เมนูแนะนำ</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          
          {/* TODO A3: เพิ่มการ์ดใบที่ 2–6 */}
          {menu.map((item) => (
            <MenuCard key={item.name} {...item} />
          ))}
        </div>
      </main>

      {/* Footer */}
      {/* TODO A4: เพิ่ม footer */}
      <Footer owner="วีรวุฒิ พัวพันธ์พงษ์" />
      
    </div>
  );
}
