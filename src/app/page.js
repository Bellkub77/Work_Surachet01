import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import Footer from "@/components/Footer";

const menu = [
  { name: "น้ำแม่ไอโอ๊ต", price: 60 },
  { name: "น้ำใจ", price: 75 },
  { name: "น้ำดี", price: 80 },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50 text-stone-800">
      <Navbar shopName="ชายขายน้ำ" />
      <Hero title="ชายขายน้ำ" owner="ไม่บอก" />
      <MenuSection title="เมนูแนะนำ" items={menu} />
      <Footer owner="ไม่บอก" />
    </div>
  );
}
