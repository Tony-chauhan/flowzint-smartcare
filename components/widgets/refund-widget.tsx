"use client";

import React, { useState } from "react";
import { useSimulator } from "@/hooks/use-simulator";
import { CreditCard, AlertCircle, CheckCircle2 } from "lucide-react";

interface RefundWidgetProps {
  orderId: string;
}

export const RefundWidget: React.FC<RefundWidgetProps> = ({ orderId }) => {
  const { addDispute } = useSimulator();
  const [reason, setReason] = useState("Duplicate Charge");
  const [notes, setNotes] = useState("");
  const [amount, setAmount] = useState("$99.00");
  const [submitted, setSubmitted] = useState(false);
  const [disputeId, setDisputeId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId) return;
    
    const fullReason = `${reason}: ${notes || "No extra notes provided."}`;
    const dispute = addDispute(orderId, fullReason, amount);
    
    setDisputeId(dispute.id);
    setSubmitted(true);
  };

  const inputStyle = {
    width: "100%",
    padding: "9px 12px",
    borderRadius: "8px",
    border: "1px solid rgba(0, 0, 0, 0.08)",
    background: "rgba(0, 0, 0, 0.03)",
    color: "var(--text-primary)",
    fontSize: "0.88rem",
    outline: "none",
    transition: "all 0.2s"
  };

  if (submitted) {
    return (
      <div className="glass-card animate-fade-in" style={{ padding: "20px", marginTop: "12px", borderLeft: "4px solid var(--color-success)", background: "rgba(255, 255, 255, 0.7)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
          <CheckCircle2 color="var(--color-success)" size={26} className="pulse-indicator" style={{ background: "rgba(16, 185, 129, 0.1)" }} />
          <div>
            <h4 style={{ color: "var(--text-primary)", fontSize: "1.05rem", fontWeight: "700" }}>Dispute Case Logged</h4>
            <p style={{ color: "var(--color-success)", fontSize: "0.85rem", fontWeight: "700" }}>{disputeId}</p>
          </div>
        </div>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", marginBottom: "12px", lineHeight: "1.4" }}>
          Your dispute for **Order {orderId}** has been written directly to the database. An automated email was sent to your inbox, and a webhook payload was dispatched.
        </p>
        <div style={{ background: "rgba(0,0,0,0.03)", padding: "10px", borderRadius: "8px", fontSize: "0.78rem", color: "var(--text-muted)", border: "1px solid rgba(0,0,0,0.02)" }}>
          <strong>Auto-Action:</strong> PENDING review by Elysian Balance. Updates will sync to the DB Monitor on the right.
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card animate-fade-in" style={{ padding: "20px", marginTop: "12px", borderLeft: "4px solid var(--color-secondary)", background: "rgba(255, 255, 255, 0.7)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
        <CreditCard color="var(--color-secondary)" size={20} />
        <h4 style={{ fontSize: "1.05rem", fontFamily: "var(--font-title)", fontWeight: "700", color: "var(--text-primary)" }}>Financial Dispute Console</h4>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div>
            <label style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "4px", fontWeight: "600" }}>Order Reference</label>
            <input 
              type="text" 
              value={orderId} 
              disabled 
              style={{ ...inputStyle, background: "rgba(0, 0, 0, 0.06)", cursor: "not-allowed", fontWeight: "700" }} 
            />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "4px", fontWeight: "600" }}>Refund Amount</label>
            <input 
              type="text" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)}
              style={inputStyle} 
            />
          </div>
        </div>

        <div>
          <label style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "4px", fontWeight: "600" }}>Select Discrepancy Reason</label>
          <select 
            value={reason} 
            onChange={(e) => setReason(e.target.value)}
            style={{
              ...inputStyle,
              background: "rgba(0, 0, 0, 0.03)",
              cursor: "pointer"
            }}
          >
            <option>Duplicate Transaction Charged</option>
            <option>Charged After Subscription Cancelled</option>
            <option>Product Defective or Not As Described</option>
            <option>Incorrect Account Billing Tier</option>
            <option>Other / Unspecified Error</option>
          </select>
        </div>

        <div>
          <label style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "4px", fontWeight: "600" }}>Brief Dispute Notes</label>
          <textarea 
            placeholder="Provide billing dates or bank logs (optional)..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            style={{
              ...inputStyle,
              fontFamily: "var(--font-body)",
              resize: "none"
            }}
          />
        </div>

        <button 
          type="submit" 
          className="btn-premium btn-premium-primary"
          style={{ width: "100%", marginTop: "6px", padding: "10px", borderRadius: "8px" }}
        >
          Confirm Dispute & Process Refund
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", fontSize: "0.75rem", justifyContent: "center", fontWeight: "500" }}>
          <AlertCircle size={12} />
          Secured by FlowZint Ledger Systems. Logs instantly to MockDB.
        </div>
      </form>
    </div>
  );
};
