"use client";

import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from "recharts";
import { ArrowUpRight, CreditCard } from "lucide-react";

const data = [
  { month: "JAN", value: 1800 },
  { month: "FEB", value: 4200 },
  { month: "MAR", value: 2800 },
  { month: "APR", value: 5100 },
  { month: "MAY", value: 4400 },
  { month: "JUN", value: 4300 },
];

export default function EngagementChart() {
  const [tab, setTab] = useState<"Monthly" | "Annually">("Annually");

  return (
    <div style={{ backgroundColor: "white", borderRadius: "20px", padding: "16px 18px", display: "flex", flexDirection: "column", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", height: "100%" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
          <div style={{ width: 32, height: 32, borderRadius: "10px", backgroundColor: "#f3f4f6", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <CreditCard size={15} color="#6b7280" />
          </div>
          <span style={{ fontWeight: 700, fontSize: "13.5px", color: "#111827" }}>Engagement Rate</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ display: "flex", backgroundColor: "#f3f4f6", borderRadius: "999px", padding: "3px", gap: "2px" }}>
            {(["Monthly", "Annually"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} style={{ padding: "5px 13px", borderRadius: "999px", border: "none", cursor: "pointer", fontSize: "11.5px", fontWeight: 600, backgroundColor: tab === t ? "#276749" : "transparent", color: tab === t ? "white" : "#6b7280", transition: "all 0.15s" }}>
                {t}
              </button>
            ))}
          </div>
          <button style={{ border: "none", backgroundColor: "transparent", cursor: "pointer" }}>
            <ArrowUpRight size={14} color="#9ca3af" />
          </button>
        </div>
      </div>

      {/* Chart */}
      <div style={{ flex: 1, position: "relative", minHeight: 0 }}>
        <div style={{ position: "absolute", top: 2, left: "62%", transform: "translateX(-50%)", backgroundColor: "#276749", color: "white", fontSize: "10.5px", fontWeight: 700, padding: "3px 9px", borderRadius: "999px", zIndex: 10, pointerEvents: "none", whiteSpace: "nowrap" }}>
          +17.8%
        </div>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={40} barCategoryGap="22%" margin={{ top: 24, right: 4, left: -24, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#f0f0f0" strokeDasharray="0" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: "#9ca3af", fontFamily: "Inter" }} />
            <YAxis axisLine={false} tickLine={false} tickFormatter={(v) => v === 0 ? "0" : `${v / 1000}k`} tick={{ fontSize: 10.5, fill: "#9ca3af", fontFamily: "Inter" }} ticks={[0, 1000, 2000, 3000, 4000, 5000]} domain={[0, 5500]} />
            <Bar dataKey="value" radius={[12, 12, 12, 12]}>
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.month === "APR" ? "#276749" : "#bbf7d0"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}