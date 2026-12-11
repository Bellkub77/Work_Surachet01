import Footer from "@/components/Footer";
import Button from "@/components/Button";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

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
          ชายขายน้ำ
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-stone-600">
          นี่คือร้านขายน้ำชายที่ทำมาเพื่อสนองตันหาของผู้ใช้ที่อยากได้ร้านขายน้ำชาย 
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
        <div className="grid grid-cols-1 gap-4">
          
          {/* TODO A3: เพิ่มการ์ดใบที่ 2–6 */}
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              description={product.description}
              price={product.price}
              category={product.category}
              calories={product.calories}
              inStock={product.inStock}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      {/* TODO A4: เพิ่ม footer */}
      <Footer owner="วีรวุฒิ พัวพันธ์พงษ์" />
      
    </div>
  );
}
