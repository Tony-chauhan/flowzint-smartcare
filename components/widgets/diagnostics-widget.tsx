"use client";

import React, { useState, useEffect } from "react";
import { useSimulator } from "@/hooks/use-simulator";
import { Terminal, Activity, RefreshCw, Cpu, Server, Wifi } from "lucide-react";

export const DiagnosticsWidget: React.FC = () => {
  const { systemState, rebootSystem } = useSimulator();
  const [rebooting, setRebooting] = useState(false);

  const handleReboot = () => {
    setRebooting(true);
    rebootSystem();
  };

  useEffect(() => {
    if (rebooting) {
      const timer = setTimeout(() => {
        setRebooting(false);
      }, 2100);
      return () => clearTimeout(timer);
    }
  }, [rebooting]);

  return (
    <div className="glass-card animate-fade-in" style={{ padding: "20px", marginTop: "12px", borderLeft: "4px solid var(--color-accent)", background: "rgba(255, 255, 255, 0.7)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Terminal color="var(--color-accent)" size={20} />
          <div>
            <h4 style={{ fontSize: "1.05rem", fontFamily: "var(--font-title)", fontWeight: "700", color: "var(--text-primary)" }}>Helix Diagnostics Panel</h4>
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: "500" }}>Cluster node: flowzint-core-3</p>
          </div>
        </div>
        <span 
          style={{ 
            fontSize: "0.72rem", 
            padding: "4px 8px", 
            borderRadius: "99px",
            background: rebooting ? "rgba(239, 68, 68, 0.1)" : "rgba(16, 185, 129, 0.1)",
            color: rebooting ? "var(--color-warning)" : "var(--color-success)",
            fontWeight: "700"
          }}
          className={rebooting ? "pulse-warning" : ""}
        >
          {rebooting ? "🔴 REBOOTING" : "🟢 ONLINE"}
        </span>
      </div>

      {/* Visual System Metrics Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", marginBottom: "16px" }}>
        <div style={{ background: "rgba(0,0,0,0.03)", padding: "10px", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", fontSize: "0.78rem", marginBottom: "4px", fontWeight: "600" }}>
            <Cpu size={12} /> CPU Load
          </div>
          <div style={{ fontSize: "1.2rem", fontWeight: "800", fontFamily: "var(--font-title)", color: "var(--text-primary)" }}>
            {systemState.cpuUsage}%
          </div>
          <div style={{ width: "100%", height: "4px", background: "rgba(0,0,0,0.06)", borderRadius: "2px", marginTop: "6px", overflow: "hidden" }}>
            <div style={{ 
              width: `${systemState.cpuUsage}%`, 
              height: "100%", 
              background: systemState.cpuUsage > 80 ? "var(--color-warning)" : "var(--color-accent)",
              transition: "width 0.5s ease"
            }} />
          </div>
        </div>

        <div style={{ background: "rgba(0,0,0,0.03)", padding: "10px", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", fontSize: "0.78rem", marginBottom: "4px", fontWeight: "600" }}>
            <Activity size={12} /> RAM Usage
          </div>
          <div style={{ fontSize: "1.2rem", fontWeight: "800", fontFamily: "var(--font-title)", color: "var(--text-primary)" }}>
            {systemState.memoryUsage}%
          </div>
          <div style={{ width: "100%", height: "4px", background: "rgba(0,0,0,0.06)", borderRadius: "2px", marginTop: "6px", overflow: "hidden" }}>
            <div style={{ 
              width: `${systemState.memoryUsage}%`, 
              height: "100%", 
              background: "var(--color-secondary)",
              transition: "width 0.5s ease"
            }} />
          </div>
        </div>

        <div style={{ background: "rgba(0,0,0,0.03)", padding: "10px", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", fontSize: "0.78rem", marginBottom: "4px", fontWeight: "600" }}>
            <Wifi size={12} /> Ping
          </div>
          <div style={{ fontSize: "1.2rem", fontWeight: "800", fontFamily: "var(--font-title)", color: "var(--text-primary)" }}>
            {systemState.pingTime}ms
          </div>
          <div style={{ width: "100%", height: "4px", background: "rgba(0,0,0,0.06)", borderRadius: "2px", marginTop: "6px", overflow: "hidden" }}>
            <div style={{ 
              width: `${Math.min(100, (systemState.pingTime / 200) * 100)}%`, 
              height: "100%", 
              background: systemState.pingTime > 200 ? "var(--color-warning)" : "var(--color-success)",
              transition: "width 0.5s ease"
            }} />
          </div>
        </div>
      </div>

      {/* Services List */}
      <div style={{ background: "rgba(0,0,0,0.02)", border: "1px solid rgba(0,0,0,0.04)", borderRadius: "8px", padding: "10px", marginBottom: "14px" }}>
        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "8px", textTransform: "uppercase", fontWeight: "600" }}>
          Core Microservice Endpoints
        </span>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {systemState.services.map(srv => (
            <div 
              key={srv.name} 
              style={{ 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "space-between", 
                fontSize: "0.82rem",
                padding: "4px 0",
                borderBottom: "1px solid rgba(0,0,0,0.03)"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-secondary)" }}>
                <Server size={12} color="var(--text-muted)" />
                <span style={{ fontWeight: "500" }}>{srv.name}</span>
                <span style={{ color: "var(--text-muted)", fontSize: "0.7rem" }}>(Port:{srv.port})</span>
              </div>
              <span 
                style={{ 
                  fontWeight: "700",
                  color: srv.status === "OPERATIONAL" 
                    ? "var(--color-success)" 
                    : srv.status === "CRITICAL"
                      ? "var(--color-warning)"
                      : "hsl(0, 100%, 40%)"
                }}
              >
                {srv.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        disabled={rebooting}
        onClick={handleReboot}
        className="btn-premium"
        style={{
          width: "100%",
          padding: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          background: "linear-gradient(135deg, var(--color-accent), #0891b2)",
          color: "#ffffff",
          fontWeight: "700",
          border: "none",
          borderRadius: "8px",
          boxShadow: "0 4px 10px rgba(6, 182, 212, 0.2)"
        }}
      >
        <RefreshCw size={15} className={rebooting ? "animate-spin" : ""} style={{ animation: rebooting ? "spin 1s linear infinite" : "none" }} />
        {rebooting ? "Deploying Reboot Clusters..." : "Execute Self-Healing System Reboot"}
      </button>

      {/* CSS Spin Helper */}
      <style jsx global>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
};
