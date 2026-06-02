export interface BillingDispute {
  id: string;
  orderId: string;
  refundReason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  amount: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  name: string;
  email: string;
  date: string;
  timeSlot: string;
  status: 'CONFIRMED' | 'CANCELLED';
  createdAt: string;
}

export interface ServiceState {
  name: string;
  status: 'OPERATIONAL' | 'CRITICAL' | 'DOWN';
  port: number;
}

export interface SystemState {
  cpuUsage: number;
  memoryUsage: number;
  networkLoad: string;
  pingTime: number;
  services: ServiceState[];
}

export interface WebhookLog {
  id: string;
  event: 'EVENT_BILLING_DISPUTE' | 'EVENT_BOOKING_SUCCESS' | 'EVENT_SLA_BREACH' | 'EVENT_SYSTEM_REBOOT';
  timestamp: string;
  payload: string; // JSON string
}

export interface Email {
  id: string;
  to: string;
  subject: string;
  body: string;
  sentAt: string;
}

// Initial mock data templates
export const initialDisputes: BillingDispute[] = [
  {
    id: "DISP-8921",
    orderId: "ORD-99012",
    refundReason: "Duplicate transaction charged twice by banking gateway.",
    status: "APPROVED",
    amount: "$120.00",
    createdAt: "2026-06-01 10:15:30"
  },
  {
    id: "DISP-4320",
    orderId: "ORD-77891",
    refundReason: "Subscription cancelled before renewal date, but credit card was charged anyway.",
    status: "PENDING",
    amount: "$49.99",
    createdAt: "2026-06-02 08:30:15"
  }
];

export const initialBookings: Booking[] = [
  {
    id: "BOOK-701",
    name: "Sarah Jenkins",
    email: "sarah.j@example.com",
    date: "2026-06-04",
    timeSlot: "10:00 AM - 10:30 AM",
    status: "CONFIRMED",
    createdAt: "2026-06-01 14:22:10"
  }
];

export const initialSystemState: SystemState = {
  cpuUsage: 42,
  memoryUsage: 68,
  networkLoad: "12.4 MB/s",
  pingTime: 14,
  services: [
    { name: "Auth Service", status: "OPERATIONAL", port: 5001 },
    { name: "Payment Gateway Integration", status: "OPERATIONAL", port: 5002 },
    { name: "Database Service Sync", status: "OPERATIONAL", port: 5432 },
    { name: "Workflow Scheduler Daemon", status: "OPERATIONAL", port: 9000 }
  ]
};

export const initialWebhooks: WebhookLog[] = [
  {
    id: "WH-101",
    event: "EVENT_BILLING_DISPUTE",
    timestamp: "2026-06-02 08:30:15",
    payload: JSON.stringify({ id: "DISP-4320", orderId: "ORD-77891", amount: 49.99, userEmail: "client@example.com" }, null, 2)
  }
];

export const initialEmails: Email[] = [
  {
    id: "EMAIL-1001",
    to: "client@example.com",
    subject: "Dispute Case DISP-4320 Opened",
    body: "Hi Customer, we have received your refund request for Order ORD-77891. Our billing agent is reviewing the logs. Expected turnaround is 24 hours.",
    sentAt: "2026-06-02 08:30:16"
  }
];
