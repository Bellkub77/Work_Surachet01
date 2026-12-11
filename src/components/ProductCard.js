import Button from "@/components/Button";
import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";

export default function ProductCard({ name, description, price, category, calories, inStock }) {
  const categoryLabel = category === "coffee" ? "กาแฟ" : "ชา";

  return (
    <article className="flex flex-col justify-between gap-5 rounded-2xl border border-brand-100 bg-white p-5 shadow-md transition duration-200 hover:-translate-y-0.5 hover:shadow-xl sm:flex-row sm:items-center sm:px-7">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-lg font-semibold text-brand-900">{name}</h3>
          <span className="inline-flex rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-900">
            {categoryLabel}
          </span>
        </div>
        <p className="mt-1 text-sm text-stone-600">{description}</p>
        <p className="mt-2 text-sm text-stone-500">พลังงาน {calories} kcal</p>
      </div>
      <div className="flex shrink-0 flex-col border-t border-brand-100 pt-4 sm:items-end sm:border-0 sm:pt-0">
        <div className="flex items-center justify-between gap-5 sm:justify-end">
          <span className="text-lg font-bold text-brand-900">{price} บาท</span>
          {inStock ? (
            <Button>สั่งเลย</Button>
          ) : (
            <span className="rounded-md border border-red-300 bg-red-50 px-3 py-1.5 text-sm font-bold text-red-700">
              สินค้าหมดชั่วคราว
            </span>
          )}
        </div>
        {inStock && <QuantityPicker />}
        <LikeButton />
      </div>
    </article>
  );
}
