"use client";

import { ArrowUpRight } from "lucide-react";

const payments = [
  { name: "Dribbble Design",  sub: "+18.67%", bg: "#fce7f3", emoji: "🏀",  date: "16 Jun 2025", time: "10: 30 PM", amount: "89, 345. 23 USD" },
  { name: "Google Pay",       sub: "+9.34%",  bg: "#eff6ff", letter: "G",  letterColor: "#2563eb", date: "15 Jun 2025", time: "11: 45 PM", amount: "12, 345. 89 USD" },
  { name: "Amazon Shopping",  sub: "+12.23%", bg: "#fffbeb", letter: "a",  letterColor: "#d97706", date: "14 Jun 2025", time: "10: 15 PM", amount: "32, 123. 67 USD" },
];

export default function PaymentHistory() {
  return (
    <div style={{ backgroundColor: "white", borderRadius: "20px", padding: "13px 18px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "9px", flexShrink: 0 }}>
        <div>
          <p style={{ fontWeight: 700, fontSize: "13px", color: "#111827", margin: 0 }}>Payment History</p>
          <p style={{ fontSize: "10.5px", color: "#9ca3af", margin: "2px 0 0 0" }}>Recent payments history</p>
        </div>
        <button style={{ border: "none", backgroundColor: "transparent", cursor: "pointer" }}>
          <ArrowUpRight size={14} color="#9ca3af" />
        </button>
      </div>

      {/* Table */}
      <table style={{ width: "100%", borderCollapse: "collapse", flex: 1 }}>
        <thead>
          <tr>
            {["Name", "Date", "Time", "Status", "Amount"].map((h) => (
              <th key={h} style={{ textAlign: "left", fontSize: "10.5px", color: "#9ca3af", fontWeight: 500, paddingBottom: "7px" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {payments.map((p: any, i) => (
            <tr key={i} style={{ borderTop: "1px solid #f3f4f6" }}>
              <td style={{ padding: "8px 0" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", backgroundColor: p.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {p.emoji
                      ? <span style={{ fontSize: "14px", lineHeight: 1 }}>{p.emoji}</span>
                      : <span style={{ fontWeight: 800, fontSize: "12.5px", color: p.letterColor }}>{p.letter}</span>
                    }
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: "12px", color: "#111827", margin: 0 }}>{p.name}</p>
                    <p style={{ fontSize: "10px", color: "#22c55e", fontWeight: 600, margin: "1px 0 0 0" }}>{p.sub}</p>
                  </div>
                </div>
              </td>
              <td style={{ fontSize: "12px", color: "#6b7280", padding: "8px 0" }}>{p.date}</td>
              <td style={{ fontSize: "12px", color: "#6b7280", padding: "8px 0" }}>{p.time}</td>
              <td style={{ padding: "8px 0" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: "#22c55e", display: "inline-block", flexShrink: 0 }} />
                  <span style={{ fontSize: "12px", color: "#374151" }}>Successful</span>
                </div>
              </td>
              <td style={{ fontSize: "12px", fontWeight: 600, color: "#111827", padding: "8px 0" }}>{p.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}