"use client";

import { useState } from "react";

export default function QuantityPicker() {
  // TODO C2-1: สร้าง state ชื่อ qty ค่าเริ่มต้น 0 (และ setQty)
  const [qty, setQty] = useState(0);
  return (
    
    <div className="mt-3 flex items-center gap-3">
      {/* TODO C2-2: ปุ่ม − : กดแล้วลด qty ทีละ 1 แต่ต้องไม่ต่ำกว่า 0 */}
      <button
        className="h-8 w-8 rounded-full border border-brand-600 text-brand-600 hover:bg-brand-50"
        onClick={() => setQty(Math.max(0, qty - 1))}
      >
        −
      </button>
      <span className="w-6 text-center font-medium">{qty}</span>
      {/* TODO C2-4: ปุ่ม + : กดแล้วเพิ่ม qty ทีละ 1 */}
      <button
        className="h-8 w-8 rounded-full border border-brand-600 text-brand-600 hover:bg-brand-50"
        onClick={() => setQty(qty + 1)}
      >
        +
      </button>
    </div>
  );
}
