"use client";

import React, { useState } from "react";
import { useSimulator } from "@/hooks/use-simulator";
import { Database, Webhook, Mail, Check, X, Cpu } from "lucide-react";

export const SimulatorPane: React.FC = () => {
  const { 
    disputes, 
    bookings, 
    systemState, 
    webhooks, 
    emails, 
    resolveDispute
  } = useSimulator();

  const [activeTab, setActiveTab] = useState<"db" | "webhook" | "email">("db");
  const [dbSubTab, setDbSubTab] = useState<"disputes" | "bookings" | "services">("disputes");
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(null);

  const selectedEmail = emails.find(e => e.id === selectedEmailId);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "rgba(255, 255, 255, 0.35)" }}>
      {/* Simulator Navigation Bar */}
      <div 
        style={{ 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "space-between", 
          padding: "12px 20px", 
          borderBottom: "1px solid rgba(0, 0, 0, 0.05)",
          background: "rgba(255, 255, 255, 0.6)"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Cpu color="var(--color-primary)" size={16} className="pulse-indicator" style={{ background: "rgba(99, 102, 241, 0.1)", width: "10px", height: "10px" }} />
          <h3 style={{ fontSize: "0.95rem", fontFamily: "var(--font-title)", fontWeight: "800", color: "var(--text-primary)" }}>
            FlowZint Infrastructure Simulator
          </h3>
        </div>

        {/* Tab Buttons */}
        <div style={{ display: "flex", gap: "6px" }}>
          <button
            onClick={() => setActiveTab("db")}
            style={{
              padding: "6px 12px",
              borderRadius: "8px",
              border: activeTab === "db" ? "1px solid var(--color-primary)" : "1px solid transparent",
              background: activeTab === "db" ? "rgba(99, 102, 241, 0.08)" : "transparent",
              color: activeTab === "db" ? "var(--color-primary)" : "var(--text-secondary)",
              fontSize: "0.8rem",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            <Database size={13} /> DB Monitor
          </button>
          <button
            onClick={() => setActiveTab("webhook")}
            style={{
              padding: "6px 12px",
              borderRadius: "8px",
              border: activeTab === "webhook" ? "1px solid var(--color-primary)" : "1px solid transparent",
              background: activeTab === "webhook" ? "rgba(99, 102, 241, 0.08)" : "transparent",
              color: activeTab === "webhook" ? "var(--color-primary)" : "var(--text-secondary)",
              fontSize: "0.8rem",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            <Webhook size={13} /> Webhooks
          </button>
          <button
            onClick={() => setActiveTab("email")}
            style={{
              padding: "6px 12px",
              borderRadius: "8px",
              border: activeTab === "email" ? "1px solid var(--color-primary)" : "1px solid transparent",
              background: activeTab === "email" ? "rgba(99, 102, 241, 0.08)" : "transparent",
              color: activeTab === "email" ? "var(--color-primary)" : "var(--text-secondary)",
              fontSize: "0.8rem",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            <Mail size={13} /> Mailbox {emails.length > 0 && <span style={{ background: "var(--color-secondary)", color: "#ffffff", padding: "1px 5px", fontSize: "0.62rem", borderRadius: "99px", fontWeight: "700", marginLeft: "2px" }}>{emails.length}</span>}
          </button>
        </div>
      </div>

      {/* Simulator Content Body */}
      <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
        
        {/* TABS 1: DATABASE VIEWER */}
        {activeTab === "db" && (
          <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", height: "100%", gap: "16px" }}>
            
            {/* DB Subtabs Selector */}
            <div style={{ display: "flex", gap: "10px", borderBottom: "1px solid rgba(0,0,0,0.04)", paddingBottom: "8px" }}>
              <button
                onClick={() => setDbSubTab("disputes")}
                style={{
                  background: "none",
                  border: "none",
                  borderBottom: dbSubTab === "disputes" ? "2px solid var(--color-secondary)" : "2px solid transparent",
                  color: dbSubTab === "disputes" ? "var(--text-primary)" : "var(--text-muted)",
                  padding: "4px 8px",
                  fontSize: "0.85rem",
                  cursor: "pointer",
                  fontWeight: dbSubTab === "disputes" ? "700" : "500"
                }}
              >
                📁 disputes_table ({disputes.length})
              </button>
              <button
                onClick={() => setDbSubTab("bookings")}
                style={{
                  background: "none",
                  border: "none",
                  borderBottom: dbSubTab === "bookings" ? "2px solid var(--color-success)" : "2px solid transparent",
                  color: dbSubTab === "bookings" ? "var(--text-primary)" : "var(--text-muted)",
                  padding: "4px 8px",
                  fontSize: "0.85rem",
                  cursor: "pointer",
                  fontWeight: dbSubTab === "bookings" ? "700" : "500"
                }}
              >
                📅 schedule_table ({bookings.length})
              </button>
              <button
                onClick={() => setDbSubTab("services")}
                style={{
                  background: "none",
                  border: "none",
                  borderBottom: dbSubTab === "services" ? "2px solid var(--color-accent)" : "2px solid transparent",
                  color: dbSubTab === "services" ? "var(--text-primary)" : "var(--text-muted)",
                  padding: "4px 8px",
                  fontSize: "0.85rem",
                  cursor: "pointer",
                  fontWeight: dbSubTab === "services" ? "700" : "500"
                }}
              >
                🖥️ cluster_nodes ({systemState.services.length})
              </button>
            </div>

            {/* DB Disputes Table */}
            {dbSubTab === "disputes" && (
              <div className="glass-card animate-fade-in" style={{ overflowX: "auto", background: "rgba(255,255,255,0.5)" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.82rem", textAlign: "left" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid rgba(0,0,0,0.05)", background: "rgba(0,0,0,0.02)" }}>
                      <th style={{ padding: "10px 12px", color: "var(--text-muted)", fontWeight: "600" }}>ID</th>
                      <th style={{ padding: "10px 12px", color: "var(--text-muted)", fontWeight: "600" }}>Order Ref</th>
                      <th style={{ padding: "10px 12px", color: "var(--text-muted)", fontWeight: "600" }}>Reason</th>
                      <th style={{ padding: "10px 12px", color: "var(--text-muted)", fontWeight: "600" }}>Amount</th>
                      <th style={{ padding: "10px 12px", color: "var(--text-muted)", fontWeight: "600" }}>Status</th>
                      <th style={{ padding: "10px 12px", color: "var(--text-muted)", fontWeight: "600" }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {disputes.map(disp => (
                      <tr key={disp.id} style={{ borderBottom: "1px solid rgba(0,0,0,0.03)", transition: "all 0.2s" }} onMouseOver={(e)=>e.currentTarget.style.background="rgba(0,0,0,0.015)"} onMouseOut={(e)=>e.currentTarget.style.background="transparent"}>
                        <td style={{ padding: "10px 12px", fontWeight: "700", color: "var(--text-primary)" }}>{disp.id}</td>
                        <td style={{ padding: "10px 12px", color: "var(--text-secondary)", fontWeight: "500" }}>{disp.orderId}</td>
                        <td style={{ padding: "10px 12px", color: "var(--text-secondary)", maxWidth: "160px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={disp.refundReason}>
                          {disp.refundReason}
                        </td>
                        <td style={{ padding: "10px 12px", fontWeight: "700", color: "var(--text-primary)" }}>{disp.amount}</td>
                        <td style={{ padding: "10px 12px" }}>
                          <span style={{
                            padding: "2px 6px",
                            borderRadius: "4px",
                            fontSize: "0.72rem",
                            fontWeight: "700",
                            background: disp.status === "APPROVED" ? "rgba(16,185,129,0.12)" : disp.status === "PENDING" ? "rgba(245,158,11,0.12)" : "rgba(239,68,68,0.12)",
                            color: disp.status === "APPROVED" ? "var(--color-success)" : disp.status === "PENDING" ? "hsl(40, 95%, 45%)" : "hsl(0, 100%, 40%)"
                          }}>
                            {disp.status}
                          </span>
                        </td>
                        <td style={{ padding: "10px 12px" }}>
                          {disp.status === "PENDING" ? (
                            <div style={{ display: "flex", gap: "6px" }}>
                              <button
                                onClick={() => resolveDispute(disp.id, true)}
                                title="Approve Refund"
                                style={{ display: "flex", alignItems: "center", justifyContent: "center", border: "none", width: "22px", height: "22px", borderRadius: "4px", background: "rgba(16,185,129,0.15)", color: "var(--color-success)", cursor: "pointer", transition: "all 0.2s" }}
                                onMouseOver={(e)=>e.currentTarget.style.background="rgba(16,185,129,0.3)"}
                                onMouseOut={(e)=>e.currentTarget.style.background="rgba(16,185,129,0.15)"}
                              >
                                <Check size={12} />
                              </button>
                              <button
                                onClick={() => resolveDispute(disp.id, false)}
                                title="Reject Refund"
                                style={{ display: "flex", alignItems: "center", justifyContent: "center", border: "none", width: "22px", height: "22px", borderRadius: "4px", background: "rgba(239,68,68,0.15)", color: "hsl(0,100%,45%)", cursor: "pointer", transition: "all 0.2s" }}
                                onMouseOver={(e)=>e.currentTarget.style.background="rgba(239,68,68,0.3)"}
                                onMouseOut={(e)=>e.currentTarget.style.background="rgba(239,68,68,0.15)"}
                              >
                                <X size={12} />
                              </button>
                            </div>
                          ) : (
                            <span style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: "500" }}>Locked</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* DB Bookings Table */}
            {dbSubTab === "bookings" && (
              <div className="glass-card animate-fade-in" style={{ overflowX: "auto", background: "rgba(255,255,255,0.5)" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.82rem", textAlign: "left" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid rgba(0,0,0,0.05)", background: "rgba(0,0,0,0.02)" }}>
                      <th style={{ padding: "10px 12px", color: "var(--text-muted)", fontWeight: "600" }}>Ticket ID</th>
                      <th style={{ padding: "10px 12px", color: "var(--text-muted)", fontWeight: "600" }}>Name</th>
                      <th style={{ padding: "10px 12px", color: "var(--text-muted)", fontWeight: "600" }}>Email</th>
                      <th style={{ padding: "10px 12px", color: "var(--text-muted)", fontWeight: "600" }}>Schedule Date</th>
                      <th style={{ padding: "10px 12px", color: "var(--text-muted)", fontWeight: "600" }}>Reserved Slot</th>
                      <th style={{ padding: "10px 12px", color: "var(--text-muted)", fontWeight: "600" }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map(book => (
                      <tr key={book.id} style={{ borderBottom: "1px solid rgba(0,0,0,0.03)", transition: "all 0.2s" }} onMouseOver={(e)=>e.currentTarget.style.background="rgba(0,0,0,0.015)"} onMouseOut={(e)=>e.currentTarget.style.background="transparent"}>
                        <td style={{ padding: "10px 12px", fontWeight: "700", color: "var(--text-primary)" }}>{book.id}</td>
                        <td style={{ padding: "10px 12px", color: "var(--text-secondary)", fontWeight: "600" }}>{book.name}</td>
                        <td style={{ padding: "10px 12px", color: "var(--text-secondary)" }}>{book.email}</td>
                        <td style={{ padding: "10px 12px", color: "var(--text-secondary)" }}>{book.date}</td>
                        <td style={{ padding: "10px 12px", color: "var(--text-primary)", fontWeight: "500" }}>{book.timeSlot}</td>
                        <td style={{ padding: "10px 12px" }}>
                          <span style={{
                            padding: "2px 6px",
                            borderRadius: "4px",
                            fontSize: "0.72rem",
                            fontWeight: "700",
                            background: "rgba(16,185,129,0.12)",
                            color: "var(--color-success)"
                          }}>
                            {book.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* DB Microservices Table */}
            {dbSubTab === "services" && (
              <div className="glass-card animate-fade-in" style={{ overflowX: "auto", background: "rgba(255,255,255,0.5)" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.82rem", textAlign: "left" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid rgba(0,0,0,0.05)", background: "rgba(0,0,0,0.02)" }}>
                      <th style={{ padding: "10px 12px", color: "var(--text-muted)", fontWeight: "600" }}>Service Daemon</th>
                      <th style={{ padding: "10px 12px", color: "var(--text-muted)", fontWeight: "600" }}>Cluster Port</th>
                      <th style={{ padding: "10px 12px", color: "var(--text-muted)", fontWeight: "600" }}>Deployment Host</th>
                      <th style={{ padding: "10px 12px", color: "var(--text-muted)", fontWeight: "600" }}>Status Check</th>
                    </tr>
                  </thead>
                  <tbody>
                    {systemState.services.map(srv => (
                      <tr key={srv.name} style={{ borderBottom: "1px solid rgba(0,0,0,0.03)" }}>
                        <td style={{ padding: "10px 12px", fontWeight: "700", color: "var(--text-primary)" }}>{srv.name}</td>
                        <td style={{ padding: "10px 12px", color: "var(--color-accent)", fontFamily: "var(--font-mono)", fontWeight: "600" }}>:{srv.port}</td>
                        <td style={{ padding: "10px 12px", color: "var(--text-muted)", fontSize: "0.78rem", fontWeight: "500" }}>aws-us-east-1.node-3.internal</td>
                        <td style={{ padding: "10px 12px" }}>
                          <span style={{
                            padding: "2px 6px",
                            borderRadius: "4px",
                            fontSize: "0.72rem",
                            fontWeight: "700",
                            background: srv.status === "OPERATIONAL" ? "rgba(16,185,129,0.12)" : "rgba(239,68,68,0.12)",
                            color: srv.status === "OPERATIONAL" ? "var(--color-success)" : "hsl(0, 100%, 40%)"
                          }}>
                            {srv.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TABS 2: WEBHOOK EVENT LOGGER */}
        {activeTab === "webhook" && (
          <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: "600" }}>
                Active Server Webhook Dispatch Queue
              </span>
              <span style={{ fontSize: "0.7rem", color: "var(--color-accent)", fontWeight: "600" }}>Live Stream Connected</span>
            </div>

            {webhooks.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px", color: "var(--text-muted)", fontSize: "0.88rem", fontWeight: "500" }}>
                No webhooks triggered yet. Start a support flow in the helpdesk!
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {webhooks.map(wh => (
                  <div key={wh.id} className="glass-card" style={{ padding: "12px", background: "rgba(255,255,255,0.75)", border: "1px solid rgba(0,0,0,0.04)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px", borderBottom: "1px solid rgba(0,0,0,0.03)", paddingBottom: "4px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "0.75rem", background: "rgba(99,102,241,0.08)", color: "var(--color-primary)", padding: "1px 6px", borderRadius: "4px", fontWeight: "700" }}>{wh.id}</span>
                        <strong style={{ fontSize: "0.82rem", color: "var(--text-primary)", fontWeight: "700" }}>{wh.event}</strong>
                      </div>
                      <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: "500" }}>{wh.timestamp}</span>
                    </div>
                    <pre style={{
                      fontSize: "0.75rem",
                      fontFamily: "var(--font-mono)",
                      color: "hsl(245, 100%, 40%)",
                      overflowX: "auto",
                      padding: "8px",
                      background: "rgba(0,0,0,0.02)",
                      borderRadius: "6px",
                      border: "1px solid rgba(0,0,0,0.03)",
                      margin: 0
                    }}>
                      <code>{wh.payload}</code>
                    </pre>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TABS 3: MAILBOX CLIENT */}
        {activeTab === "email" && (
          <div className="animate-fade-in" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", height: "100%" }}>
            
            {/* Email List */}
            <div style={{ borderRight: "1px solid rgba(0,0,0,0.05)", paddingRight: "10px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", display: "block", marginBottom: "6px", textTransform: "uppercase", fontWeight: "600" }}>
                Sent Emails Log
              </span>
              {emails.length === 0 ? (
                <div style={{ textAlign: "center", padding: "30px", color: "var(--text-muted)", fontSize: "0.85rem", fontWeight: "500" }}>
                  No messages dispatched yet.
                </div>
              ) : (
                emails.map(email => {
                  const isSelected = selectedEmailId === email.id;
                  return (
                    <button
                      key={email.id}
                      onClick={() => setSelectedEmailId(email.id)}
                      style={{
                        width: "100%",
                        padding: "10px",
                        borderRadius: "8px",
                        border: isSelected ? "1px solid var(--color-primary)" : "1px solid rgba(0,0,0,0.05)",
                        background: isSelected ? "rgba(99,102,241,0.05)" : "rgba(255,255,255,0.45)",
                        textAlign: "left",
                        cursor: "pointer",
                        transition: "all 0.2s ease"
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                        <strong style={{ fontSize: "0.8rem", color: isSelected ? "var(--color-primary)" : "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "120px" }}>{email.to}</strong>
                        <span style={{ fontSize: "0.65rem", color: "var(--text-muted)", fontWeight: "500" }}>{email.sentAt.split(" ")[1]}</span>
                      </div>
                      <p style={{ fontSize: "0.78rem", fontWeight: "600", color: "var(--text-secondary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{email.subject}</p>
                    </button>
                  );
                })
              )}
            </div>

            {/* Email Visual Reader */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: "600" }}>
                HTML Mail Viewer
              </span>
              {selectedEmail ? (
                <div className="glass-card animate-fade-in" style={{ flex: 1, padding: "16px", background: "#ffffff", color: "#1e293b", borderRadius: "10px", display: "flex", flexDirection: "column", boxShadow: "0 10px 30px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.04)" }}>
                  <div style={{ borderBottom: "1px solid #e2e8f0", paddingBottom: "10px", marginBottom: "12px", fontSize: "0.8rem" }}>
                    <div style={{ marginBottom: "2px" }}><span style={{ color: "#64748b", fontWeight: "600" }}>From:</span> noreply@flowzint.in</div>
                    <div style={{ marginBottom: "2px" }}><span style={{ color: "#64748b", fontWeight: "600" }}>To:</span> {selectedEmail.to}</div>
                    <div><span style={{ color: "#64748b", fontWeight: "600" }}>Subject:</span> <strong style={{ color: "#0f172a" }}>{selectedEmail.subject}</strong></div>
                  </div>
                  <div style={{ 
                    flex: 1, 
                    fontSize: "0.85rem", 
                    lineHeight: "1.55", 
                    whiteSpace: "pre-line", 
                    color: "#334155", 
                    background: "#f8fafc", 
                    padding: "12px", 
                    borderRadius: "8px", 
                    fontFamily: "var(--font-body)",
                    border: "1px solid #e2e8f0" 
                  }}>
                    {selectedEmail.body}
                  </div>
                  <div style={{ display: "flex", justifyContent: "center", borderTop: "1px solid #e2e8f0", paddingTop: "8px", marginTop: "8px" }}>
                    <span style={{ fontSize: "0.68rem", color: "#94a3b8", fontWeight: "500" }}>FlowZint Mailbox Client Simulator</span>
                  </div>
                </div>
              ) : (
                <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", border: "1px dashed rgba(0,0,0,0.08)", borderRadius: "10px", color: "var(--text-muted)", fontSize: "0.82rem", fontWeight: "500", height: "100%", minHeight: "200px" }}>
                  Select an email on the left to read payload
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
