# 🛡️ FlowZint SmartCare

> **An Autonomous Multi-Agent Customer Support and Systems Infrastructure Simulator**  
> *FlowZint AI Hackathon 2026 Submission*  
> 
> 👥 **Team Name:** TeamXdesign  
> 👑 **Team Lead (TL):** Dharmender Chauhan  
> 🤝 **Team Member:** Rishita Sorout  
> 
> 🚀 **Live Demo Link:** [flowzint-smartcare.vercel.app](https://flowzint-smartcare.vercel.app/)

---

[![Live Link](https://img.shields.io/badge/Live_Demo-Active-success?logo=vercel&style=flat-square)](https://flowzint-smartcare.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js&style=flat-square)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript&style=flat-square)](https://www.typescriptlang.org/)
[![Vercel AI SDK](https://img.shields.io/badge/Vercel_AI_SDK-3-violet?style=flat-square)](https://sdk.vercel.ai/docs)
[![License](https://img.shields.io/badge/License-MIT-emerald?style=flat-square)](LICENSE)

**FlowZint SmartCare** is a state-of-the-art customer support workspace that leverages **Generative UI** and a **Multi-Agent Orchestrator** to solve complex enterprise issues autonomously. 

Unlike traditional chatbot wrappers, FlowZint SmartCare bridges the gap between customer queries and internal company databases. It features an interactive **Split-Pane View** showing the Customer Chat Console on the left, and a live **Mock Infrastructure Dashboard & Database Simulator** on the right. 

---

## 📸 Immersive Apple Glassmorphic Design

Designed with a premium **White Apple Glassmorphic Interface**, the platform offers:
*   **Frosted Glass Elements:** High-blur translucent panels (`backdrop-filter: blur(24px)`) styled with subtle light-gray borders.
*   **Dynamic Mesh Backgrounds:** Soft glowing radial pastel gradients (Indigo, Rose, Cyan, and Emerald) that flow organically behind the workspace panels.
*   **High-Contrast Inputs:** Refined slate typography and gray-washed, daylight-visible inputs for a luxurious desktop application feel.

---

## ⚡ Core Features & Agents

```mermaid
graph TD
    User([User Chat Input]) --> Router[Router Nexus Agent]
    Router -->|Billing Queries| Billing[Elysian Balance Agent]
    Router -->|DevOps & Servers| Tech[Helix Sentry Agent]
    Router -->|Appointments| Booking[Chronos Sync Agent]
    
    Billing -->|Triggers Tool| Refund[Generative UI Refund Dispute]
    Tech -->|Triggers Tool| Diagnostics[Generative UI Diagnostics Dashboard]
    Booking -->|Triggers Tool| Calendar[Generative UI Schedule Calendar]
    
    Refund -->|Updates| MockDB[(Mock System Database)]
    Diagnostics -->|Triggers Reboot| ServerNode[Cluster Reboot Logger]
    Calendar -->|Dispatches| EmailInbox[Sent Mailbox Logger]
```

### 1️⃣ Multi-Agent Orchestrator
*   🛡️ **Router Nexus (Classifier Agent):** Intelligently parses user intents and delegates the thread to the corresponding department specialist.
*   💳 **Elysian Balance (Billing Specialist):** Authorized to audit transactions, file invoice disputes, and trigger refunds.
*   🔧 **Helix Sentry (Cloud DevOps Architect):** Monitors server diagnostics, analyzes ports, and triggers self-healing reboots.
*   📅 **Chronos Sync (Scheduler Coordinator):** Coordinates technical human support consultations and manages time reservations.

### 2️⃣ Live Generative UI Widgets
*   💳 **Dispute Card Widget:** Lets users configure refund dispute notes, file requests, and write transaction updates directly to the mock ledger.
*   📅 **Interactive Calendar Widget:** Renders available slots for support meetings, collects contact details, and locks scheduled slots.
*   🔧 **Diagnostics console:** Displays CPU load progress trackers, RAM bars, active ping times, and an interactive **"Autonomous Reboot"** command button.

### 3️⃣ Real-Time Systems Simulator (Right Pane)
*   🗄️ **Mock Database Monitor:** Live interactive tables displaying changes to `disputes_table` (where administrators can Approve/Reject pending refunds), `schedule_table` (active bookings), and `cluster_nodes` (live microservice statuses).
*   🔗 **Webhook Transaction Logger:** A glowing syntax-highlighted JSON feed tracking outbound event dispatches (e.g. `EVENT_BILLING_DISPUTE`, `EVENT_SLA_BREACH`).
*   📬 **Sent Mailbox Viewer:** Renders beautiful HTML confirmation receipts dispatched when agent actions take place.
*   ⏳ **SLA Warning Countdown:** Triggers a 30-minute critical countdown banner if the sentiment analyzer detects customer frustration.

---

## 🛠️ Technology Stack

*   **Frontend Framework:** Next.js 15+ (App Router) & React 19
*   **AI SDK:** Vercel AI SDK Core & UI
*   **Styling:** Vanilla CSS (HSL design tokens, Apple Glassmorphism shadows, keyframes)
*   **State Management:** React Client Context (`SimulatorProvider`)
*   **Icons:** Lucide React

---

## 💻 Getting Started & Local Setup

### Prerequisites
*   Node.js (v20 or higher recommended)
*   npm

### Installation

1. Clone your repository:
   ```bash
   git clone https://github.com/Tony-chauhan/flowzint-smartcare.git
   cd flowzint-smartcare
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to **`http://localhost:3000`** to experience **FlowZint SmartCare**!

---

## 📝 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more details.

***

*Developed with ❤️ by **TeamXdesign** (**Dharmender Chauhan** & **Rishita Sorout**) for the FlowZint AI Hackathon 2026.*
