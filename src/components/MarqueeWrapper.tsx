"use client";

import Link from "next/link";
import MarqueeText from "react-marquee-text";
import "react-marquee-text/dist/styles.css";
import { formatUnit, toBengali } from "@/lib/format";
import type { Product } from "@/lib/types";

export function MarqueeWrapper({ items = [] }: { items?: Product[] }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <MarqueeText direction="right" duration={25}>
      {items.map((item, index) => {
        const key = item.id ?? item._id ?? index;
        const productId = item.slug || item.id || item._id;
        const direction = item.change?.dir;
        const pct = item.change?.pct ?? 0;

        return (
          <span
            key={key}
            className="inline-flex items-center text-sm font-medium text-gray-800"
          >
            <Link
              href={`/product/${productId}`}
              className="inline-flex items-center hover:opacity-80 hover:underline transition-all cursor-pointer"
            >
              {item.image && <span className="mr-1.5">{item.image}</span>}
              <span className="font-semibold">{item.nameBn}</span>

              <span className="ml-1.5 font-bold text-[#0f8a42]">
                {toBengali(item.today)} টাকা/{formatUnit(item.unit)}
              </span>

              {direction && (
                <span
                  className={`ml-2 inline-flex items-center text-xs font-semibold ${
                    direction === "up"
                      ? "text-red-600"
                      : direction === "down"
                      ? "text-green-600"
                      : "text-gray-500"
                  }`}
                >
                  {direction === "up" && `▲ +${toBengali(pct)}%`}
                  {direction === "down" && `▼ -${toBengali(pct)}%`}
                  {direction === "same" && "● ০%"}
                </span>
              )}
            </Link>

            <span className="mx-4 text-xs text-gray-400">●</span>
          </span>
        );
      })}
    </MarqueeText>
  );
}
