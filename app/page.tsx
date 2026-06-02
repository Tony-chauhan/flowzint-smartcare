"use client";

import React from "react";
import { SimulatorProvider } from "@/hooks/use-simulator";
import { AgentStatus } from "@/components/agent-status";
import { ChatPane } from "@/components/chat-pane";
import { SimulatorPane } from "@/components/simulator-pane";
import { Sparkles, Activity, Code } from "lucide-react";

export default function Home() {
  return (
    <SimulatorProvider>
      <div 
        style={{ 
          display: "flex", 
          flexDirection: "column", 
          height: "100vh", 
          width: "100vw", 
          overflow: "hidden" 
        }}
      >
        {/* Apple-style Frosted Navbar */}
        <header 
          style={{ 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "space-between", 
            padding: "14px 28px", 
            borderBottom: "1px solid rgba(0, 0, 0, 0.05)",
            background: "rgba(255, 255, 255, 0.55)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            zIndex: 10
          }}
        >
          {/* Brand Logo & Title */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div 
              style={{ 
                width: "36px", 
                height: "36px", 
                borderRadius: "10px", 
                background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 12px rgba(99, 102, 241, 0.25)"
              }}
            >
              <Sparkles color="#ffffff" size={16} />
            </div>
            <div>
              <h1 style={{ fontSize: "1.15rem", fontFamily: "var(--font-title)", fontWeight: "800", color: "var(--text-primary)" }}>
                FlowZint SmartCare
              </h1>
              <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
                <Code size={10} /> AI Agent Hackathon 2026 Submission
              </p>
            </div>
          </div>

          {/* Core Status Overlay */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div 
              style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "6px", 
                fontSize: "0.82rem", 
                color: "var(--text-secondary)",
                background: "rgba(255, 255, 255, 0.6)",
                padding: "6px 14px",
                borderRadius: "20px",
                border: "1px solid rgba(0,0,0,0.04)"
              }}
            >
              <Activity size={12} color="var(--color-success)" className="pulse-indicator" style={{ width: "8px", height: "8px" }} />
              <span>Simulated Latency: <strong style={{ color: "var(--text-primary)", fontWeight: "700" }}>600ms</strong></span>
            </div>
          </div>
        </header>

        {/* Dashboard Spaced Multi-Pane Layout */}
        <main 
          style={{ 
            flex: 1, 
            display: "grid", 
            gridTemplateColumns: "1.1fr 1fr", 
            overflow: "hidden",
            padding: "20px",
            gap: "20px",
            background: "transparent"
          }}
        >
          {/* Left Column: AI Helpdesk Workspace */}
          <section 
            style={{ 
              display: "flex", 
              flexDirection: "column", 
              overflow: "hidden",
              gap: "16px",
              height: "100%"
            }}
          >
            {/* Active Department Header */}
            <AgentStatus />

            {/* Frosted Chat Console */}
            <div 
              className="glass-panel" 
              style={{ 
                flex: 1, 
                overflow: "hidden", 
                borderRadius: "18px",
                display: "flex",
                flexDirection: "column"
              }}
            >
              <ChatPane />
            </div>
          </section>

          {/* Right Column: Systems Database & Email Simulation Dashboard */}
          <section 
            className="glass-panel"
            style={{ 
              overflow: "hidden",
              borderRadius: "18px",
              height: "100%"
            }}
          >
            <SimulatorPane />
          </section>
        </main>
      </div>
    </SimulatorProvider>
  );
}
