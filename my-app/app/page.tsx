"use client";

import Topbar from "@/components/Topbar";
import Sidebar from "@/components/Sidebar";
import PaymentGoalCard from "@/components/PaymentGoalCard";
import EngagementChart from "@/components/EngagementChart";
import BalanceChart from "@/components/BalanceChart";
import PaymentHistory from "@/components/PaymentHistory";
import { AmountOfCredit, MandatoryPayments } from "@/components/RightCards";
import { CalendarDays, Plus, ChevronDown } from "lucide-react";

export default function DashboardPage() {
  return (
    <div style={{
      height: "100vh",
      overflow: "hidden",
      backgroundColor: "#e8eaed",
      fontFamily: "'Inter', -apple-system, sans-serif",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* TOPBAR */}
      <div style={{ padding: "10px 16px 0 16px", flexShrink: 0 }}>
        <Topbar />
      </div>

      {/* BODY */}
      <div style={{
        display: "flex",
        flex: 1,
        minHeight: 0,
        padding: "10px 16px 10px 16px",
        gap: "10px",
      }}>
        {/* SIDEBAR */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "20px",
          width: "58px",
          flexShrink: 0,
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}>
          <Sidebar />
        </div>

        {/* MAIN */}
        <div style={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}>

          {/* HEADER */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
            <h1 style={{ margin: 0, fontSize: "24px", letterSpacing: "-0.5px", lineHeight: 1 }}>
              <span style={{ fontWeight: 800, color: "#111827" }}>Welcome Back, </span>
              <span style={{ fontWeight: 400, color: "#9ca3af" }}>Sujon</span>
            </h1>
            <div style={{ display: "flex", gap: "8px" }}>
              <button style={{ display: "flex", alignItems: "center", gap: "6px", backgroundColor: "white", border: "none", borderRadius: "999px", padding: "7px 14px", cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.1)", fontSize: "11.5px", fontWeight: 500, color: "#374151", whiteSpace: "nowrap", fontFamily: "inherit" }}>
                <CalendarDays size={12} color="#6b7280" />
                29 Jun, 2025 - 29 August, 2025
                <ChevronDown size={11} color="#9ca3af" />
              </button>
              <button style={{ display: "flex", alignItems: "center", gap: "5px", backgroundColor: "white", border: "none", borderRadius: "999px", padding: "7px 14px", cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.1)", fontSize: "11.5px", fontWeight: 600, color: "#111827", whiteSpace: "nowrap", fontFamily: "inherit" }}>
                <Plus size={12} strokeWidth={2.5} />
                Add New Wallet
              </button>
            </div>
          </div>

          {/* GRID PRINCIPAL — mismo sistema que el diseño: col1 angosta, col2 ancha, col3 angosta */}
          {/* 2 filas: fila1 = cards principales, fila2 = payment history (altura fija) */}
          <div style={{
            flex: 1,
            minHeight: 0,
            display: "grid",
            gridTemplateColumns: "5fr 7fr 5fr",
            gridTemplateRows: "1fr 168px",
            gap: "10px",
          }}>

            {/* Fila 1 Col 1 — PaymentGoalCard */}
            <div style={{ gridColumn: "1", gridRow: "1", minHeight: 0 }}>
              <PaymentGoalCard />
            </div>

            {/* Fila 1 Col 2 — EngagementChart */}
            <div style={{ gridColumn: "2", gridRow: "1", minHeight: 0 }}>
              <EngagementChart />
            </div>

            {/* Col 3 — span fila 1+2 — 3 cards apiladas */}
            <div style={{ gridColumn: "3", gridRow: "1 / 3", display: "flex", flexDirection: "column", gap: "9px" }}>
              <BalanceChart />
              <AmountOfCredit />
              <MandatoryPayments />
            </div>

            {/* Fila 2 Col 1+2 — PaymentHistory */}
            <div style={{ gridColumn: "1 / 3", gridRow: "2" }}>
              <PaymentHistory />
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}