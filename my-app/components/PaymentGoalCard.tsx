"use client";

import { ArrowUpRight, Wifi } from "lucide-react";

export default function PaymentGoalCard() {
  return (
    <div style={{ backgroundColor: "white", borderRadius: "20px", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "0", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", height: "100%" }}>
      
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "12px" }}>
        <div>
          <p style={{ fontWeight: 700, fontSize: "13.5px", color: "#111827", margin: 0 }}>Payment Goal</p>
          <p style={{ fontSize: "11px", color: "#9ca3af", margin: "2px 0 0 0" }}>Total amount goal</p>
        </div>
        <button style={{ border: "none", backgroundColor: "transparent", cursor: "pointer" }}>
          <ArrowUpRight size={14} color="#9ca3af" />
        </button>
      </div>

      {/* VISA Card — flex 1 para ocupar espacio disponible */}
      <div style={{ backgroundColor: "#276749", borderRadius: "16px", padding: "14px 16px", color: "white", position: "relative", overflow: "hidden", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 0 }}>
        <div style={{ position: "absolute", top: -20, right: -20, width: 90, height: 90, borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.07)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -30, left: -10, width: 110, height: 110, borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.04)", pointerEvents: "none" }} />
        
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative" }}>
          <span style={{ fontWeight: 800, fontSize: "15px", letterSpacing: "2.5px" }}>VISA</span>
          <Wifi size={15} color="rgba(255,255,255,0.8)" style={{ transform: "rotate(90deg)" }} />
        </div>

        <div style={{ position: "relative" }}>
          <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.7)", margin: "0 0 3px 0", fontWeight: 500 }}>Credit Card</p>
          <p style={{ fontSize: "22px", fontWeight: 700, margin: 0, letterSpacing: "-0.5px", lineHeight: 1.1 }}>$ 78,989.09</p>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative" }}>
          <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.85)", letterSpacing: "2.5px" }}>•••• 909090</span>
          <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.7)" }}>EXP 09/26</span>
        </div>
      </div>

      {/* Weekly Revenue */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "12px" }}>
        <div>
          <p style={{ fontSize: "11px", color: "#9ca3af", margin: "0 0 3px 0", fontWeight: 500 }}>Weekly Revenue</p>
          <p style={{ fontSize: "19px", fontWeight: 700, color: "#111827", margin: 0, letterSpacing: "-0.3px" }}>+3,945 USD</p>
        </div>
        <span style={{ backgroundColor: "#dcfce7", color: "#15803d", fontSize: "11px", fontWeight: 700, padding: "5px 10px", borderRadius: "999px" }}>+12.8%</span>
      </div>
    </div>
  );
}