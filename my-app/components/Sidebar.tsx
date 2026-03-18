"use client";

import { BarChart2, Wallet, CreditCard, ArrowLeftRight, Mail, Slash, Settings, LogOut } from "lucide-react";

// 9-dot grid icon (matches the design)
const DotsGrid = ({ color = "white" }: { color?: string }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <circle cx="4"  cy="4"  r="2" fill={color}/>
    <circle cx="10" cy="4"  r="2" fill={color}/>
    <circle cx="16" cy="4"  r="2" fill={color}/>
    <circle cx="4"  cy="10" r="2" fill={color}/>
    <circle cx="10" cy="10" r="2" fill={color}/>
    <circle cx="16" cy="10" r="2" fill={color}/>
    <circle cx="4"  cy="16" r="2" fill={color}/>
    <circle cx="10" cy="16" r="2" fill={color}/>
    <circle cx="16" cy="16" r="2" fill={color}/>
  </svg>
);

const btn = (active = false) => ({
  width: 44,
  height: 44,
  borderRadius: "14px",
  border: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  backgroundColor: active ? "#276749" : "transparent",
  boxShadow: active ? "0 4px 14px rgba(39,103,73,0.35)" : "none",
} as React.CSSProperties);

export default function Sidebar() {
  return (
    <aside style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "18px 0", height: "100%", width: "62px",
    }}>
      {/* Top group */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", flex: 1 }}>
        <button style={btn(true)}><DotsGrid color="white" /></button>
        <button style={btn()}><BarChart2 size={19} color="#c4c9d4" /></button>
        <button style={btn()}><Wallet size={19} color="#c4c9d4" /></button>
        <button style={btn()}><CreditCard size={19} color="#c4c9d4" /></button>

        {/* Divider */}
        <div style={{ width: 28, height: 1, backgroundColor: "#ebebeb", margin: "8px 0" }} />

        <button style={btn()}><ArrowLeftRight size={19} color="#c4c9d4" /></button>
        <button style={btn()}><Mail size={19} color="#c4c9d4" /></button>
        <button style={btn()}><Slash size={19} color="#c4c9d4" /></button>
      </div>

      {/* Bottom group */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", paddingBottom: "6px" }}>
        <button style={btn()}><Settings size={19} color="#c4c9d4" /></button>
        <button style={btn()}><LogOut size={19} color="#c4c9d4" /></button>
      </div>
    </aside>
  );
}