"use client";

import { AreaChart, Area, ResponsiveContainer } from "recharts";
import { ArrowUpRight, ArrowDownLeft } from "lucide-react";

const data = [
  { v: 29000 }, { v: 31500 }, { v: 28500 }, { v: 33000 },
  { v: 29500 }, { v: 34500 }, { v: 30000 }, { v: 35000 },
  { v: 31500 }, { v: 33000 }, { v: 29000 }, { v: 32678 },
];

export default function BalanceChart() {
  return (
    <div style={{ backgroundColor: "white", borderRadius: "20px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <p style={{ fontWeight: 700, fontSize: "13px", color: "#111827", margin: 0 }}>Payment Goal</p>
          <p style={{ fontSize: "10.5px", color: "#9ca3af", margin: "2px 0 0 0" }}>Total amount goal</p>
        </div>
        <button style={{ border: "none", backgroundColor: "transparent", cursor: "pointer" }}>
          <ArrowUpRight size={13} color="#9ca3af" />
        </button>
      </div>
      <div>
        <p style={{ fontSize: "10px", color: "#9ca3af", fontWeight: 500, margin: "0 0 2px 0" }}>Total Balance</p>
        <p style={{ fontSize: "22px", fontWeight: 800, color: "#111827", margin: 0, letterSpacing: "-0.6px", lineHeight: 1 }}>$32,678.90</p>
      </div>
      <div style={{ height: "58px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d1fae5" stopOpacity={0.85} />
                <stop offset="100%" stopColor="#d1fae5" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="v" stroke="#34d399" strokeWidth={2} fill="url(#balGrad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div style={{ display: "flex", gap: "8px" }}>
        <button style={{ display: "flex", alignItems: "center", gap: "5px", backgroundColor: "#276749", color: "white", border: "none", borderRadius: "999px", padding: "8px 18px", fontSize: "12px", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
          Send <ArrowUpRight size={12} />
        </button>
        <button style={{ display: "flex", alignItems: "center", gap: "5px", color: "#374151", border: "1.5px solid #e5e7eb", borderRadius: "999px", padding: "8px 18px", fontSize: "12px", fontWeight: 600, cursor: "pointer", backgroundColor: "white", fontFamily: "inherit" }}>
          Receive <ArrowDownLeft size={12} />
        </button>
      </div>
    </div>
  );
}