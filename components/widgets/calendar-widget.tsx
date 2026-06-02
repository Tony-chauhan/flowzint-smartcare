"use client";

import React, { useState } from "react";
import { useSimulator } from "@/hooks/use-simulator";
import { Calendar, Clock, User, Mail, CheckCircle2 } from "lucide-react";

interface CalendarWidgetProps {
  date?: string;
}

export const CalendarWidget: React.FC<CalendarWidgetProps> = ({ date = "2026-06-04" }) => {
  const { addBooking, bookings } = useSimulator();
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState("");

  const timeSlots = [
    "09:00 AM - 09:30 AM",
    "10:00 AM - 10:30 AM", // Taken by Jenkins
    "11:30 AM - 12:00 PM",
    "02:00 PM - 02:30 PM",
    "04:30 PM - 05:00 PM"
  ];

  const isSlotTaken = (slot: string) => {
    return bookings.some(b => b.date === date && b.timeSlot === slot && b.status === "CONFIRMED");
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot || !name || !email) return;

    const b = addBooking(name, email, date, selectedSlot);
    setBookingId(b.id);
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
            <h4 style={{ color: "var(--text-primary)", fontSize: "1.05rem", fontWeight: "700" }}>Consultation Confirmed</h4>
            <p style={{ color: "var(--color-success)", fontSize: "0.85rem", fontWeight: "700" }}>Ticket: {bookingId}</p>
          </div>
        </div>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", marginBottom: "12px", lineHeight: "1.4" }}>
          Your appointment on **{date}** during the **{selectedSlot}** slot is secured.
        </p>
        <div style={{ background: "rgba(0,0,0,0.03)", padding: "12px", borderRadius: "8px", fontSize: "0.78rem", color: "var(--text-muted)", border: "1px solid rgba(0,0,0,0.02)", lineHeight: "1.45" }}>
          <strong>Auto-Actions Synced:</strong>
          <ul style={{ paddingLeft: "16px", marginTop: "4px" }}>
            <li>Added to calendar schedule.</li>
            <li>Mock confirmation email dispatched to {email}.</li>
            <li>Webhook payload sent to remote logging services.</li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card animate-fade-in" style={{ padding: "20px", marginTop: "12px", borderLeft: "4px solid var(--color-success)", background: "rgba(255, 255, 255, 0.7)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
        <Calendar color="var(--color-success)" size={20} />
        <div>
          <h4 style={{ fontSize: "1.05rem", fontFamily: "var(--font-title)", fontWeight: "700", color: "var(--text-primary)" }}>Chronos Live Scheduler</h4>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: "500" }}>Targeting: June 4, 2026 (Hackathon Launch)</p>
        </div>
      </div>

      <div style={{ marginBottom: "14px" }}>
        <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "block", marginBottom: "8px", fontWeight: "600" }}>
          Select Available Consultation Slot
        </span>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {timeSlots.map(slot => {
            const taken = isSlotTaken(slot);
            const isSelected = selectedSlot === slot;

            return (
              <button
                key={slot}
                type="button"
                disabled={taken}
                onClick={() => setSelectedSlot(slot)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: isSelected 
                    ? "1px solid var(--color-success)" 
                    : "1px solid rgba(0, 0, 0, 0.05)",
                  background: isSelected 
                    ? "rgba(16,185,129,0.12)" 
                    : taken 
                      ? "rgba(0,0,0,0.03)" 
                      : "rgba(0,0,0,0.02)",
                  color: taken 
                    ? "var(--text-muted)" 
                    : isSelected 
                      ? "var(--color-success)" 
                      : "var(--text-secondary)",
                  textAlign: "left",
                  fontSize: "0.85rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: taken ? "not-allowed" : "pointer",
                  transition: "all 0.2s ease"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: "500" }}>
                  <Clock size={13} color={isSelected ? "var(--color-success)" : "var(--text-muted)"} />
                  <span>{slot}</span>
                </div>
                <span style={{ fontSize: "0.72rem", fontWeight: "700", textTransform: "uppercase" }}>
                  {taken ? "🔴 Booked" : isSelected ? "🟢 Selected" : "⚪ Available"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {selectedSlot && (
        <form onSubmit={handleBook} className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "12px", borderTop: "1px solid rgba(0, 0, 0, 0.05)", paddingTop: "14px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "10px" }}>
            <div>
              <label style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "4px", fontWeight: "600" }}>
                <User size={12} /> Full Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "4px", fontWeight: "600" }}>
                <Mail size={12} /> Contact Email
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={inputStyle}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-premium btn-premium-primary"
            style={{ width: "100%", padding: "10px", marginTop: "4px", background: "linear-gradient(135deg, var(--color-success), #059669)", borderRadius: "8px" }}
          >
            Confirm Reservation Schedule
          </button>
        </form>
      )}
    </div>
  );
};
