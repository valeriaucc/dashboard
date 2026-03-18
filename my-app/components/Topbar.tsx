"use client";

import { Search, Bell, ChevronDown } from "lucide-react";

const navItems = ["Dashboard", "Reports", "Documents", "History", "Contacts"];

export default function Topbar() {
  return (
    <div style={{
      backgroundColor: "white",
      borderRadius: "20px",
      height: "66px",
      display: "flex",
      alignItems: "center",
      padding: "0 28px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      position: "relative",
    }}>
      {/* Logo — left */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
        <div style={{
          width: 38, height: 38, borderRadius: "50%",
          backgroundColor: "#276749",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}>
          {/* Q ring icon */}
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <circle cx="11" cy="11" r="4" fill="white"/>
            <circle cx="11" cy="11" r="8.5" stroke="white" strokeWidth="1.8" strokeOpacity="0.45" fill="none"/>
          </svg>
        </div>
        <span style={{ fontWeight: 700, fontSize: "16px", color: "#111827", letterSpacing: "-0.2px" }}>Quixotic</span>
      </div>

      {/* Nav — absolutely centered */}
      <nav style={{
        position: "absolute",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        alignItems: "center",
        gap: "2px",
      }}>
        {navItems.map((item) => (
          <button key={item} style={{
            padding: "8px 22px",
            borderRadius: "999px",
            border: "none",
            cursor: "pointer",
            fontSize: "13.5px",
            fontWeight: item === "Dashboard" ? 600 : 400,
            backgroundColor: item === "Dashboard" ? "#f3f4f6" : "transparent",
            color: item === "Dashboard" ? "#111827" : "#6b7280",
            letterSpacing: "-0.1px",
          }}>
            {item}
          </button>
        ))}
      </nav>

      {/* Right — search, bell, avatar */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginLeft: "auto" }}>
        <button style={{
          width: 38, height: 38, borderRadius: "50%",
          backgroundColor: "#f3f4f6", border: "none",
          display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
        }}>
          <Search size={16} color="#6b7280" />
        </button>
        <button style={{
          width: 38, height: 38, borderRadius: "50%",
          border: "none", backgroundColor: "transparent",
          display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
        }}>
          <Bell size={18} color="#6b7280" />
        </button>
        <button style={{
          display: "flex", alignItems: "center", gap: "4px",
          border: "none", backgroundColor: "transparent", cursor: "pointer",
        }}>
          <img
            src="https://i.pravatar.cc/38?img=12"
            alt="avatar"
            style={{ width: 38, height: 38, borderRadius: "50%", objectFit: "cover" }}
          />
          <ChevronDown size={14} color="#9ca3af" />
        </button>
      </div>
    </div>
  );
}