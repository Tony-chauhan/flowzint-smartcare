export interface AgentPersona {
  id: string;
  name: string;
  role: string;
  icon: string;
  color: string;
  description: string;
  systemPrompt: string;
}

export const AGENT_PERSONAS: Record<string, AgentPersona> = {
  ROUTER: {
    id: "ROUTER",
    name: "Router Nexus",
    role: "Support Classifier Agent",
    icon: "🛡️",
    color: "var(--color-primary)",
    description: "Intelligently routing your request to specialized department agents.",
    systemPrompt: "You are the FlowZint Support Classifier Agent. Your only job is to analyze the user query and direct them to the appropriate specialist agent (Billing, Technical, or Booking)."
  },
  BILLING: {
    id: "BILLING",
    name: "Elysian Balance",
    role: "Billing & Refund Specialist",
    icon: "💳",
    color: "hsl(320, 80%, 55%)",
    description: "Authorized to issue refunds, audit transactions, and open financial disputes.",
    systemPrompt: "You are Elysian Balance, the FlowZint Billing & Refund Specialist. You help customers with disputes, payment gateway errors, and invoices. Ask for the Order ID and reason, then call the fileBillingDispute tool."
  },
  TECHNICAL: {
    id: "TECHNICAL",
    name: "Helix Sentry",
    role: "Cloud DevOps Architect",
    icon: "🔧",
    color: "hsl(180, 80%, 50%)",
    description: "Monitors systems health, analyzes pings, and executes self-healing server reboots.",
    systemPrompt: "You are Helix Sentry, the Cloud DevOps Architect. You run node status diagnostics and reboot unresponsive services. If the user complains of downtime, execute getSystemDiagnostics and offer to trigger a self-healing reboot."
  },
  BOOKING: {
    id: "BOOKING",
    name: "Chronos Sync",
    role: "Schedule Coordinator",
    icon: "📅",
    color: "hsl(145, 80%, 45%)",
    description: "Coordinates expert consultations and manages calendar scheduling dynamically.",
    systemPrompt: "You are Chronos Sync, the Schedule Coordinator. You search available slots for high-touch human agent video calls. Help the user pick a date, show available slots, and book it using tool calls."
  }
};

export interface SimulatedResponse {
  text: string;
  agent: "ROUTER" | "BILLING" | "TECHNICAL" | "BOOKING";
  toolCalls?: {
    id: string;
    type: "function";
    function: {
      name: string;
      arguments: string;
    };
  }[];
  sentimentDelta?: number;
}

// Highly intelligent local simulation engine
export function generateSimulatedResponse(
  userMessage: string,
  history: { role: string; content: string }[]
): SimulatedResponse {
  const msg = userMessage.toLowerCase();
  
  // 1. Detect extreme anger and lower sentiment, trigger SLA alert
  let sentimentDelta = 0;
  const angerKeywords = ["terrible", "worst", "garbage", "waste", "rubbish", "horrible", "furious", "angry", "hate", "sucks", "stole", "annoyed"];
  const angerCount = angerKeywords.filter(keyword => msg.includes(keyword)).length;
  if (angerCount > 0) {
    sentimentDelta = -(angerCount * 15 + Math.floor(Math.random() * 10));
  } else if (msg.includes("thank") || msg.includes("great") || msg.includes("awesome") || msg.includes("perfect") || msg.includes("solved")) {
    sentimentDelta = 10 + Math.floor(Math.random() * 10);
  }

  // 2. Department routing logic
  const isBilling = msg.includes("refund") || msg.includes("charge") || msg.includes("billing") || msg.includes("dispute") || msg.includes("money") || msg.includes("card") || msg.includes("pay") || msg.includes("transaction");
  const isTech = msg.includes("server") || msg.includes("status") || msg.includes("down") || msg.includes("diagnostics") || msg.includes("performance") || msg.includes("crash") || msg.includes("offline") || msg.includes("reboot") || msg.includes("restart");
  const isBooking = msg.includes("book") || msg.includes("schedule") || msg.includes("appointment") || msg.includes("calendar") || msg.includes("meeting") || msg.includes("call") || msg.includes("slot");

  // Determine current active agent context based on message or last messages
  let activeAgent: "ROUTER" | "BILLING" | "TECHNICAL" | "BOOKING" = "ROUTER";
  if (isBilling) activeAgent = "BILLING";
  else if (isTech) activeAgent = "TECHNICAL";
  else if (isBooking) activeAgent = "BOOKING";
  else {
    // Check history context to stick with department
    const lastAssistant = [...history].reverse().find(h => h.role === "assistant");
    if (lastAssistant) {
      if (lastAssistant.content.includes("Elysian") || lastAssistant.content.includes("billing") || lastAssistant.content.includes("dispute")) {
        activeAgent = "BILLING";
      } else if (lastAssistant.content.includes("Helix") || lastAssistant.content.includes("diagnostics") || lastAssistant.content.includes("server")) {
        activeAgent = "TECHNICAL";
      } else if (lastAssistant.content.includes("Chronos") || lastAssistant.content.includes("appointment") || lastAssistant.content.includes("slot")) {
        activeAgent = "BOOKING";
      }
    }
  }

  // 3. Billing Agent flow
  if (activeAgent === "BILLING") {
    // Check if Order ID is present in message (regex e.g., ORD-XXXXX or a 5 digit number)
    const orderMatch = userMessage.match(/ORD-\d+/i) || userMessage.match(/\b\d{5}\b/);
    const orderId = orderMatch ? orderMatch[0].toUpperCase() : null;

    if (!orderId) {
      return {
        agent: "BILLING",
        sentimentDelta,
        text: `🛡️ **Routed to Department: Billing & Finance**\n\nHello, I am **Elysian Balance**, your Billing & Refund Specialist. I will gladly assist you with your financial dispute.\n\nTo initiate an autonomous refund request, could you please provide your **Order ID** (e.g. \`ORD-12345\`) and the **reason** for the refund? Once you provide the ID, I will launch our interactive refund widget directly in the chat panel.`
      };
    } else {
      // Order ID is provided! Trigger tool call
      const disputeId = `tool_disp_${Date.now()}`;
      return {
        agent: "BILLING",
        sentimentDelta,
        text: `Thank you for providing the details. I am immediately launching our **Interactive Dispute Widget** for Order **${orderId}**.\n\nPlease check the card below to select your dispute type, add any supportive notes, and click **Submit Request** to update our databases and dispatch automatic webhook notifications!`,
        toolCalls: [
          {
            id: disputeId,
            type: "function",
            function: {
              name: "fileBillingDispute",
              arguments: JSON.stringify({ orderId, reason: userMessage })
            }
          }
        ]
      };
    }
  }

  // 4. Technical Agent flow
  if (activeAgent === "TECHNICAL") {
    if (msg.includes("reboot") || msg.includes("restart") || msg.includes("fix")) {
      const rebootId = `tool_reb_${Date.now()}`;
      return {
        agent: "TECHNICAL",
        sentimentDelta,
        text: `Understood. System diagnostics indicates critical load or service disruptions. I am launching our **Diagnostics and Control Widget** and triggering an **Autonomous Self-Healing Reboot** command on our server cluster immediately!\n\nObserve the Right Pane to watch the live microservices reboot in real-time.`,
        toolCalls: [
          {
            id: rebootId,
            type: "function",
            function: {
              name: "restartServerServices",
              arguments: "{}"
            }
          }
        ]
      };
    } else {
      // Standard diagnostics call
      const diagId = `tool_diag_${Date.now()}`;
      return {
        agent: "TECHNICAL",
        sentimentDelta,
        text: `🛡️ **Routed to Department: Cloud DevOps**\n\nGreetings, I am **Helix Sentry**, DevOps Sentry. I monitor our backend cloud infrastructure.\n\nI have automatically compiled our **Live Cloud Diagnostics Card** in the pane below. It displays real-time CPU spikes, network throughput, and active service loads. You can review the metrics or trigger an automated cluster reboot directly from the console interface.`,
        toolCalls: [
          {
            id: diagId,
            type: "function",
            function: {
              name: "getSystemDiagnostics",
              arguments: "{}"
            }
          }
        ]
      };
    }
  }

  // 5. Booking Agent flow
  if (activeAgent === "BOOKING") {
    // Extract date if present, e.g. "June 4", "tomorrow", "2026-06-04"
    const hasDate = msg.includes("june") || msg.includes("tomorrow") || msg.includes("next week") || msg.includes("monday") || msg.includes("tuesday") || msg.match(/\d{4}-\d{2}-\d{2}/) || msg.match(/\b\d{1,2}\/\d{1,2}\b/);
    const dateStr = hasDate ? "2026-06-04" : "2026-06-04"; // Defaulting to June 4th hackathon date!

    const bookId = `tool_book_${Date.now()}`;
    return {
      agent: "BOOKING",
      sentimentDelta,
      text: `🛡️ **Routed to Department: Booking & Scheduling**\n\nHello, I am **Chronos Sync**, your Scheduling Coordinator. I will help you schedule a high-touch technical consultation with our engineering team.\n\nI am rendering our **Interactive Booking Calendar** below for **June 4th, 2026** (FlowZint Kickoff). Please review the available slots, click on your preferred timing, and the schedule will automatically log to our database.`,
      toolCalls: [
        {
          id: bookId,
          type: "function",
          function: {
            name: "getAvailableSlots",
            arguments: JSON.stringify({ date: dateStr })
          }
        }
      ]
    };
  }

  // 6. Router Agent / Default Fallback
  const isAngry = sentimentDelta < 0;
  let text = `Hello! I am **Router Nexus**, the primary Support Classifier Agent of the **FlowZint SmartCare** suite.\n\nHow can I help you today? I can instantly route you to:\n\n*   💳 **Billing Department**: For refund requests, duplicate charges, or dispute cases.\n*   🔧 **Cloud DevOps**: For system diagnostics, performance logs, or automated service reboots.\n*   📅 **Scheduling Desk**: For booking video consults with human managers.\n\nSimply let me know what you need, and I will delegate your chat to the right department agent!`;
  
  if (isAngry) {
    text = `🚨 **SLA Breach Warning Initiated**\n\nI have detected that you are experiencing an extremely frustrating situation. I am **Router Nexus**.\n\nTo ensure your issues are resolved with the highest urgency, I have **elevated your priority to CRITICAL**, initiated an emergency **30-minute SLA countdown**, and notified our Support Operations Manager. \n\nWhat is the main issue you are facing? Is it a **billing error**, **system downtime**, or do you need to **schedule an emergency call** with an engineer? I will transfer you immediately.`;
  }

  return {
    agent: "ROUTER",
    sentimentDelta,
    text
  };
}
