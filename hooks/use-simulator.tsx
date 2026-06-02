"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { 
  BillingDispute, 
  Booking, 
  SystemState, 
  WebhookLog, 
  Email,
  initialDisputes,
  initialBookings,
  initialSystemState,
  initialWebhooks,
  initialEmails
} from "@/lib/mock-db";

export type AgentType = "ROUTER" | "BILLING" | "TECHNICAL" | "BOOKING";

interface SimulatorContextType {
  activeAgent: AgentType;
  sentiment: number; // 0 (critical anger) to 100 (happy)
  disputes: BillingDispute[];
  bookings: Booking[];
  systemState: SystemState;
  webhooks: WebhookLog[];
  emails: Email[];
  slaActive: boolean;
  slaCountdown: number; // in seconds
  setActiveAgent: (agent: AgentType) => void;
  setSentiment: (score: number) => void;
  addDispute: (orderId: string, refundReason: string, amount?: string) => BillingDispute;
  addBooking: (name: string, email: string, date: string, timeSlot: string) => Booking;
  rebootSystem: () => void;
  triggerWebhook: (event: string, payload: any) => void;
  sendEmail: (to: string, subject: string, body: string) => void;
  activateSLA: () => void;
  resolveDispute: (id: string, approve: boolean) => void;
}

const SimulatorContext = createContext<SimulatorContextType | undefined>(undefined);

export const SimulatorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeAgent, setActiveAgent] = useState<AgentType>("ROUTER");
  const [sentiment, setSentiment] = useState<number>(85);
  const [disputes, setDisputes] = useState<BillingDispute[]>(initialDisputes);
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [systemState, setSystemState] = useState<SystemState>(initialSystemState);
  const [webhooks, setWebhooks] = useState<WebhookLog[]>(initialWebhooks);
  const [emails, setEmails] = useState<Email[]>(initialEmails);
  const [slaActive, setSlaActive] = useState<boolean>(false);
  const [slaCountdown, setSlaCountdown] = useState<number>(1800); // 30 minutes in seconds

  const slaIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Webhook event triggers
  const triggerWebhook = (event: string, payload: any) => {
    const newLog: WebhookLog = {
      id: `WH-${Math.floor(100 + Math.random() * 900)}`,
      event: event as any,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      payload: JSON.stringify(payload, null, 2)
    };
    setWebhooks(prev => [newLog, ...prev]);
  };

  // Mock email dispatcher
  const sendEmail = (to: string, subject: string, body: string) => {
    const newEmail: Email = {
      id: `EMAIL-${Math.floor(1000 + Math.random() * 9000)}`,
      to,
      subject,
      body,
      sentAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    setEmails(prev => [newEmail, ...prev]);
  };

  // Billing: Add Dispute
  const addDispute = (orderId: string, refundReason: string, amount = "$99.00") => {
    const newId = `DISP-${Math.floor(1000 + Math.random() * 9000)}`;
    const newDispute: BillingDispute = {
      id: newId,
      orderId,
      refundReason,
      status: "PENDING",
      amount,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    setDisputes(prev => [newDispute, ...prev]);
    
    // Auto-trigger integrations
    triggerWebhook("EVENT_BILLING_DISPUTE", {
      id: newId,
      orderId,
      amount,
      status: "PENDING",
      createdAt: newDispute.createdAt
    });
    
    sendEmail(
      "customer@example.com",
      `Dispute Initiated: Case ${newId}`,
      `Hello, your dispute request for order ${orderId} has been successfully submitted and logged under case ID ${newId}. Our finance agents are currently investigating. Thank you for your patience.`
    );

    return newDispute;
  };

  // Billing: Resolve Dispute
  const resolveDispute = (id: string, approve: boolean) => {
    setDisputes(prev => prev.map(disp => {
      if (disp.id === id) {
        const updatedStatus = approve ? "APPROVED" : "REJECTED";
        
        // send notification email
        sendEmail(
          "customer@example.com",
          `Update on Dispute Case ${id}`,
          `Hello, your dispute case ${id} has been processed. The status of your refund is now: ${updatedStatus}.`
        );
        
        triggerWebhook("EVENT_BILLING_DISPUTE", {
          id,
          orderId: disp.orderId,
          status: updatedStatus,
          resolvedAt: new Date().toISOString().substr(0,19)
        });

        return { ...disp, status: updatedStatus as any };
      }
      return disp;
    }));
  };

  // Booking: Add Appointment
  const addBooking = (name: string, email: string, date: string, timeSlot: string) => {
    const newId = `BOOK-${Math.floor(100 + Math.random() * 900)}`;
    const newBooking: Booking = {
      id: newId,
      name,
      email,
      date,
      timeSlot,
      status: "CONFIRMED",
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    setBookings(prev => [newBooking, ...prev]);

    triggerWebhook("EVENT_BOOKING_SUCCESS", {
      id: newId,
      name,
      email,
      date,
      timeSlot,
      status: "CONFIRMED"
    });

    sendEmail(
      email,
      `Appointment Confirmed: Ticket ${newId}`,
      `Hi ${name},\n\nWe have scheduled your customer care consultation on ${date} during the slot ${timeSlot}. A support agent will reach out to you via your registered email.\n\nThank you for choosing FlowZint SmartCare!`
    );

    return newBooking;
  };

  // Tech: System Reboot Simulator
  const rebootSystem = () => {
    // Stage 1: Crashing/Rebooting status
    setSystemState(prev => ({
      ...prev,
      cpuUsage: 99,
      memoryUsage: 95,
      pingTime: 999,
      services: prev.services.map(s => ({ ...s, status: "DOWN" }))
    }));

    triggerWebhook("EVENT_SYSTEM_REBOOT", {
      action: "INITIATED",
      timestamp: new Date().toISOString()
    });

    // Stage 2: Restore to pristine health after 2 seconds
    setTimeout(() => {
      setSystemState({
        cpuUsage: 12,
        memoryUsage: 35,
        networkLoad: "1.2 MB/s",
        pingTime: 8,
        services: [
          { name: "Auth Service", status: "OPERATIONAL", port: 5001 },
          { name: "Payment Gateway Integration", status: "OPERATIONAL", port: 5002 },
          { name: "Database Service Sync", status: "OPERATIONAL", port: 5432 },
          { name: "Workflow Scheduler Daemon", status: "OPERATIONAL", port: 9000 }
        ]
      });

      triggerWebhook("EVENT_SYSTEM_REBOOT", {
        action: "COMPLETED",
        status: "OPERATIONAL",
        timestamp: new Date().toISOString()
      });

      sendEmail(
        "admin@flowzint-smartcare.com",
        "System Reboot Successful",
        "The FlowZint SmartCare cluster completed an autonomous self-healing reboot request. All microservices have returned to OPERATIONAL status."
      );
    }, 2000);
  };

  // SLA Escalation
  const activateSLA = () => {
    if (slaActive) return;
    setSlaActive(true);
    setSlaCountdown(1800); // Reset to 30 mins
    
    triggerWebhook("EVENT_SLA_BREACH", {
      status: "TRIGGERED_WARNING",
      sentimentScore: sentiment,
      assignedPriority: "URGENT",
      escalationReason: "Customer sentiment breached safety critical threshold"
    });

    sendEmail(
      "support-manager@flowzint.in",
      "⚠️ CRITICAL: SLA Breach Warning for Ticket #229A",
      `Urgent customer assistance is required. Sentiment has dropped to ${sentiment}%. SLA countdown of 30 minutes has been initiated. Direct response link activated.`
    );
  };

  // Monitor Sentiment to automatically trigger SLA if extremely negative
  useEffect(() => {
    if (sentiment < 35 && !slaActive) {
      activateSLA();
    }
  }, [sentiment, slaActive]);

  // SLA Countdown Timer loop
  useEffect(() => {
    if (slaActive && slaCountdown > 0) {
      slaIntervalRef.current = setInterval(() => {
        setSlaCountdown(prev => {
          if (prev <= 1) {
            clearInterval(slaIntervalRef.current!);
            
            // SLA Breached!
            triggerWebhook("EVENT_SLA_BREACH", {
              status: "BREACHED",
              sentimentScore: sentiment,
              severity: "CRITICAL"
            });
            
            sendEmail(
              "executives@flowzint.in",
              "🚨 SLA BREACH: Ticket #229A Unresolved",
              `Alert: An urgent customer support ticket failed to be resolved within the 30-minute SLA window. Escalating to executive level support immediately.`
            );
            
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (slaIntervalRef.current) clearInterval(slaIntervalRef.current);
    };
  }, [slaActive, slaCountdown]);

  return (
    <SimulatorContext.Provider value={{
      activeAgent,
      sentiment,
      disputes,
      bookings,
      systemState,
      webhooks,
      emails,
      slaActive,
      slaCountdown,
      setActiveAgent,
      setSentiment,
      addDispute,
      addBooking,
      rebootSystem,
      triggerWebhook,
      sendEmail,
      activateSLA,
      resolveDispute
    }}>
      {children}
    </SimulatorContext.Provider>
  );
};

export const useSimulator = () => {
  const context = useContext(SimulatorContext);
  if (context === undefined) {
    throw new Error("useSimulator must be used within a SimulatorProvider");
  }
  return context;
};
