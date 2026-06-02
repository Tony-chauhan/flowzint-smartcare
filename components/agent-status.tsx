"use client";

import React from "react";
import { useSimulator } from "@/hooks/use-simulator";
import { AGENT_PERSONAS } from "@/lib/agents";
import { Smile, Frown, Meh, AlertTriangle } from "lucide-react";

export const AgentStatus: React.FC = () => {
  const { activeAgent, sentiment, slaActive, slaCountdown } = useSimulator();

  const persona = AGENT_PERSONAS[activeAgent];

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${remainingSecs.toString().padStart(2, "0")}`;
  };

  const getSentimentIcon = () => {
    if (sentiment >= 70) return <Smile size={18} color="var(--color-success)" />;
    if (sentiment >= 40) return <Meh size={18} color="hsl(40, 95%, 45%)" />;
    return <Frown size={18} color="var(--color-warning)" />;
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {/* SLA Breach Alert Banner */}
      {slaActive && (
        <div 
          className="glass-panel pulse-warning animate-fade-in"
          style={{
            background: "rgba(239, 68, 68, 0.12)",
            border: "1px solid rgba(239, 68, 68, 0.25)",
            borderRadius: "12px",
            padding: "10px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <AlertTriangle color="var(--color-warning)" size={18} />
            <div>
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: "700", letterSpacing: "0.05em" }}>
                Active SLA Escalation
              </span>
              <p style={{ fontSize: "0.85rem", color: "var(--text-primary)", fontWeight: "800" }}>
                Breach Level: CRITICAL PRIORITY
              </p>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <span style={{ fontSize: "0.65rem", color: "var(--text-muted)", fontWeight: "600" }}>TIME REMAINING</span>
            <span style={{ 
              fontSize: "1.3rem", 
              fontWeight: "800", 
              fontFamily: "var(--font-mono)", 
              color: slaCountdown < 300 ? "hsl(0, 100%, 45%)" : "var(--color-warning)",
              textShadow: "0 0 10px rgba(239, 68, 68, 0.15)"
            }}>
              {slaCountdown === 0 ? "BREACHED" : formatTime(slaCountdown)}
            </span>
          </div>
        </div>
      )}

      {/* Main Agent Status Bar */}
      <div 
        className="glass-panel" 
        style={{ 
          padding: "12px 18px", 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "space-between",
          borderLeft: `4px solid ${persona.color}`,
          background: "rgba(255, 255, 255, 0.65)"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Glowing pulse indicator */}
          <div 
            style={{ 
              width: "42px", 
              height: "42px", 
              borderRadius: "12px", 
              background: `linear-gradient(135deg, ${persona.color}25, rgba(255,255,255,0.75))`,
              border: `1px solid ${persona.color}35`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.5rem",
              boxShadow: `0 4px 10px ${persona.color}15`,
              position: "relative"
            }}
          >
            {persona.icon}
            <div 
              style={{
                position: "absolute",
                bottom: "-2px",
                right: "-2px",
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "var(--color-success)",
                border: "2px solid #ffffff"
              }}
              className="pulse-indicator"
            />
          </div>
          
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <h3 style={{ fontSize: "1rem", fontWeight: "800", color: "var(--text-primary)" }}>{persona.name}</h3>
              <span style={{ fontSize: "0.68rem", color: "var(--text-muted)", textTransform: "uppercase", background: "rgba(0,0,0,0.04)", padding: "2px 6px", borderRadius: "4px", fontWeight: "700" }}>
                {persona.role}
              </span>
            </div>
            <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", fontWeight: "500" }}>
              {persona.description}
            </p>
          </div>
        </div>

        {/* Sentiment Meter */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            {getSentimentIcon()}
            <span style={{ fontSize: "0.85rem", fontWeight: "700", color: "var(--text-primary)" }}>
              Sentiment: {sentiment}%
            </span>
          </div>
          <div 
            style={{ 
              width: "100px", 
              height: "5px", 
              background: "rgba(0, 0, 0, 0.05)", 
              borderRadius: "10px", 
              overflow: "hidden" 
            }}
          >
            <div 
              style={{ 
                width: `${sentiment}%`, 
                height: "100%", 
                background: sentiment >= 70 
                  ? "var(--color-success)" 
                  : sentiment >= 40 
                    ? "hsl(40, 95%, 45%)" 
                    : "var(--color-warning)",
                transition: "width 0.4s ease"
              }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};
