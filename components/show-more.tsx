"use client";

import { useState, type ReactNode } from "react";
import { PAGE_SIZE } from "@/lib/constants";

export function ShowMore({ children }: { children: ReactNode[] }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  return (
    <>
      {children.map((child, index) => (
        <div key={index} hidden={index >= visibleCount}>
          {child}
        </div>
      ))}
      {children.length > visibleCount && (
        <p style={{ textAlign: "center" }}>
          <button
            className="tlb-btn"
            type="button"
            onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
          >
            Voir plus
          </button>
        </p>
      )}
    </>
  );
}
