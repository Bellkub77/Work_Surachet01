"use client";

import { useState } from "react";

export default function QuantityPicker() {
  const [qty, setQty] = useState(0);

  return (
    <div className="mt-3 flex items-center gap-3">
      <button
        type="button"
        aria-label="ลดจำนวน"
        onClick={() => setQty((currentQty) => Math.max(0, currentQty - 1))}
        className="h-8 w-8 rounded-full border border-brand-600 text-brand-600 transition-colors hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
      >
        −
      </button>
      <span className="w-6 text-center font-medium" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        aria-label="เพิ่มจำนวน"
        onClick={() => setQty((currentQty) => currentQty + 1)}
        className="h-8 w-8 rounded-full border border-brand-600 text-brand-600 transition-colors hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
      >
        +
      </button>
    </div>
  );
}
