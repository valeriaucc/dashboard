"use client";

import { ArrowUpRight, CreditCard } from "lucide-react";

const avatars = [
  "https://i.pravatar.cc/32?img=15",
  "https://i.pravatar.cc/32?img=18",
  "https://i.pravatar.cc/32?img=52",
  "https://i.pravatar.cc/32?img=57",
];

export function AmountOfCredit() {
  return (
    <div style={{ backgroundColor: "white", borderRadius: "20px", padding: "14px 16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "8px" }}>
        <div style={{ width: 34, height: 34, borderRadius: "10px", backgroundColor: "#f3f4f6", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <CreditCard size={15} color="#6b7280" />
        </div>
        <div style={{ paddingTop: "1px" }}>
          <p style={{ fontWeight: 700, fontSize: "13px", color: "#111827", margin: 0 }}>Amount of credit</p>
          <p style={{ fontSize: "10.5px", color: "#9ca3af", margin: "2px 0 0 0" }}>Total refund amount with fee</p>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: "8px" }}>
        <p style={{ fontSize: "24px", fontWeight: 800, color: "#111827", margin: 0, letterSpacing: "-0.6px", lineHeight: 1 }}>$8,945.89</p>
        <span style={{ backgroundColor: "#dcfce7", color: "#15803d", fontSize: "11px", fontWeight: 700, padding: "3px 9px", borderRadius: "999px", marginBottom: "2px" }}>+12.8%</span>
      </div>
    </div>
  );
}

export function MandatoryPayments() {
  return (
    <div style={{ backgroundColor: "white", borderRadius: "20px", padding: "14px 16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "12px" }}>
        <div>
          <p style={{ fontWeight: 700, fontSize: "13px", color: "#111827", margin: 0 }}>Mandatory Payments</p>
          <p style={{ fontSize: "10.5px", color: "#9ca3af", margin: "2px 0 0 0" }}>Recent payments</p>
        </div>
        <button style={{ border: "none", backgroundColor: "transparent", cursor: "pointer" }}>
          <ArrowUpRight size={13} color="#9ca3af" />
        </button>
      </div>
      <div style={{ display: "flex", alignItems: "center" }}>
        {avatars.map((src, i) => (
          <img key={i} src={src} alt="" style={{ width: 34, height: 34, borderRadius: "50%", border: "2.5px solid white", objectFit: "cover", marginLeft: i === 0 ? 0 : -10, position: "relative", zIndex: avatars.length - i }} />
        ))}
        <div style={{ width: 34, height: 34, borderRadius: "50%", backgroundColor: "#276749", border: "2.5px solid white", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: "11px", fontWeight: 700, marginLeft: -10, position: "relative", zIndex: 0 }}>
          +2
        </div>
      </div>
    </div>
  );
}