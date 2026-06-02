"use client";

import React, { useState, useRef, useEffect } from "react";
import { useSimulator, AgentType } from "@/hooks/use-simulator";
import { AGENT_PERSONAS } from "@/lib/agents";
import { RefundWidget } from "./widgets/refund-widget";
import { CalendarWidget } from "./widgets/calendar-widget";
import { DiagnosticsWidget } from "./widgets/diagnostics-widget";
import { Send, Sparkles, User } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  agent?: AgentType;
  toolCalls?: any[];
}

export const ChatPane: React.FC = () => {
  const { setActiveAgent, setSentiment, sentiment } = useSimulator();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello! I am **Router Nexus**, the primary Support Classifier Agent of the **FlowZint SmartCare** suite.\n\nHow can I help you today? I can instantly route you to:\n\n*   💳 **Billing Department**: For refund requests, duplicate charges, or dispute cases.\n*   🔧 **Cloud DevOps**: For system diagnostics, performance logs, or automated service reboots.\n*   📅 **Scheduling Desk**: For booking video consults with human managers.\n\nSimply let me know what you need, and I will delegate your chat to the right department agent!",
      agent: "ROUTER"
    }
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    { text: "💳 Charge error ORD-43890", label: "File Billing Refund" },
    { text: "🔧 Run system status diagnostics", label: "Diagnostics & Server Reboot" },
    { text: "📅 Book a consult schedule slot", label: "Schedule Call" },
    { text: "🚨 This server crash is terrible garbage!", label: "Trigger SLA Breaching" }
  ];

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: textToSend
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsThinking(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content }))
        })
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with FlowZint agent");
      }

      const data = await response.json();
      
      if (data.agent) {
        setActiveAgent(data.agent);
      }
      if (data.sentimentDelta) {
        setSentiment(Math.max(0, Math.min(100, sentiment + data.sentimentDelta)));
      }

      const assistantMsg: Message = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: data.text,
        agent: data.agent,
        toolCalls: data.toolCalls
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          id: `msg-err-${Date.now()}`,
          role: "assistant",
          content: "❌ **System Connection Error**: I was unable to contact the active agent. Please check your internet connection or verify process logs.",
          agent: "ROUTER"
        }
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  const formatMarkdown = (text: string) => {
    return text.split("\n").map((line, i) => {
      let content = line;
      
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;
      
      while ((match = boldRegex.exec(content)) !== null) {
        if (match.index > lastIndex) {
          parts.push(content.substring(lastIndex, match.index));
        }
        parts.push(<strong key={match.index} style={{ color: "var(--text-primary)" }}>{match[1]}</strong>);
        lastIndex = boldRegex.lastIndex;
      }
      
      if (lastIndex < content.length) {
        parts.push(content.substring(lastIndex));
      }
      
      const element = parts.length > 0 ? parts : content;

      if (line.trim().startsWith("*   ") || line.trim().startsWith("- ")) {
        return (
          <li key={i} style={{ marginLeft: "16px", marginBottom: "4px", listStyleType: "square", color: "var(--text-secondary)" }}>
            {typeof element === "string" ? element.replace(/^\*   |^- /, "") : element}
          </li>
        );
      }

      return <p key={i} style={{ marginBottom: line ? "8px" : "2px" }}>{element}</p>;
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", position: "relative", background: "rgba(255, 255, 255, 0.35)" }}>
      {/* Scrollable Chat Area */}
      <div 
        style={{ 
          flex: 1, 
          overflowY: "auto", 
          padding: "20px", 
          display: "flex", 
          flexDirection: "column", 
          gap: "16px" 
        }}
      >
        {messages.map(msg => {
          const isUser = msg.role === "user";
          const persona = msg.agent ? AGENT_PERSONAS[msg.agent] : null;

          return (
            <div 
              key={msg.id} 
              className="animate-fade-in"
              style={{ 
                display: "flex", 
                justifyContent: isUser ? "flex-end" : "flex-start",
                gap: "10px",
                alignItems: "flex-start"
              }}
            >
              {/* Agent Icon */}
              {!isUser && persona && (
                <div 
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: `linear-gradient(135deg, ${persona.color}25, rgba(255,255,255,0.4))`,
                    border: `1px solid ${persona.color}40`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.1rem",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.02)"
                  }}
                >
                  {persona.icon}
                </div>
              )}

              {/* Message Bubble Container */}
              <div style={{ maxWidth: "80%" }}>
                {/* Text Bubble */}
                <div 
                  className={isUser ? "" : "glass-card"}
                  style={{
                    padding: "12px 16px",
                    borderRadius: isUser ? "16px 16px 4px 16px" : "4px 16px 16px 16px",
                    background: isUser 
                      ? "linear-gradient(135deg, var(--color-primary), #4f46e5)" 
                      : "rgba(255, 255, 255, 0.75)",
                    border: isUser 
                      ? "none" 
                      : `1px solid rgba(255,255,255,0.85)`,
                    color: isUser ? "#ffffff" : "var(--text-secondary)",
                    boxShadow: isUser 
                      ? "0 4px 12px rgba(99,102,241,0.2)" 
                      : "var(--glass-shadow)",
                    fontSize: "0.92rem",
                    lineHeight: "1.48"
                  }}
                >
                  {formatMarkdown(msg.content)}
                </div>

                {/* Generative UI Widgets */}
                {!isUser && msg.toolCalls && msg.toolCalls.map(tc => {
                  const args = JSON.parse(tc.function.arguments);
                  
                  if (tc.function.name === "fileBillingDispute") {
                    return <RefundWidget key={tc.id} orderId={args.orderId} />;
                  }
                  if (tc.function.name === "getAvailableSlots") {
                    return <CalendarWidget key={tc.id} date={args.date} />;
                  }
                  if (tc.function.name === "getSystemDiagnostics" || tc.function.name === "restartServerServices") {
                    return <DiagnosticsWidget key={tc.id} />;
                  }
                  return null;
                })}
              </div>

              {/* User Icon */}
              {isUser && (
                <div 
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    background: "rgba(0,0,0,0.05)",
                    border: "1px solid rgba(0,0,0,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--text-primary)",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.02)"
                  }}
                >
                  <User size={15} />
                </div>
              )}
            </div>
          );
        })}

        {/* Thinking Spinner */}
        {isThinking && (
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <div 
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                background: "rgba(0,0,0,0.02)",
                border: "1px solid rgba(0,0,0,0.04)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <Sparkles size={14} color="var(--color-primary)" className="animate-spin" />
            </div>
            <div className="glass-card" style={{ padding: "10px 16px", borderRadius: "4px 16px 16px 16px", background: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.85)" }}>
              <div style={{ display: "flex", gap: "5px" }}>
                <span className="dot" style={{ width: "6px", height: "6px", background: "var(--text-muted)", borderRadius: "50%", display: "inline-block", animation: "bounce 1.4s infinite ease-in-out both" }} />
                <span className="dot" style={{ width: "6px", height: "6px", background: "var(--text-muted)", borderRadius: "50%", display: "inline-block", animation: "bounce 1.4s infinite ease-in-out both 0.2s" }} />
                <span className="dot" style={{ width: "6px", height: "6px", background: "var(--text-muted)", borderRadius: "50%", display: "inline-block", animation: "bounce 1.4s infinite ease-in-out both 0.4s" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggestion Chips */}
      <div 
        style={{ 
          padding: "10px 20px", 
          display: "flex", 
          gap: "8px", 
          overflowX: "auto",
          background: "rgba(255, 255, 255, 0.45)",
          borderTop: "1px solid rgba(0, 0, 0, 0.04)"
        }}
      >
        {suggestions.map(sug => (
          <button
            key={sug.label}
            onClick={() => handleSend(sug.text)}
            style={{
              padding: "6px 12px",
              borderRadius: "20px",
              border: "1px solid rgba(0, 0, 0, 0.05)",
              background: "rgba(255, 255, 255, 0.75)",
              color: "var(--text-secondary)",
              fontSize: "0.8rem",
              whiteSpace: "nowrap",
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "#ffffff";
              e.currentTarget.style.borderColor = "var(--color-primary)";
              e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.02)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.75)";
              e.currentTarget.style.borderColor = "rgba(0, 0, 0, 0.05)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {sug.label}
          </button>
        ))}
      </div>

      {/* Input Box Area */}
      <form 
        onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
        style={{ 
          padding: "16px 20px", 
          borderTop: "1px solid rgba(0, 0, 0, 0.05)",
          background: "rgba(255, 255, 255, 0.65)",
          display: "flex",
          gap: "10px"
        }}
      >
        <input 
          type="text" 
          placeholder="Ask a billing query, run server status checks, schedule calls..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isThinking}
          style={{
            flex: 1,
            padding: "12px 16px",
            borderRadius: "10px",
            border: "1px solid rgba(0, 0, 0, 0.08)",
            background: "rgba(0, 0, 0, 0.03)",
            color: "var(--text-primary)",
            fontSize: "0.92rem",
            outline: "none",
            transition: "all 0.2s"
          }}
          onFocus={(e) => e.target.style.borderColor = "var(--color-primary)"}
          onBlur={(e) => e.target.style.borderColor = "rgba(0, 0, 0, 0.08)"}
        />
        <button 
          type="submit" 
          disabled={!input.trim() || isThinking}
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "10px",
            border: "none",
            background: "linear-gradient(135deg, var(--color-primary), #4f46e5)",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.2s",
            boxShadow: "0 4px 10px rgba(99, 102, 241, 0.2)"
          }}
        >
          <Send size={16} />
        </button>
      </form>

      {/* CSS Bounce Helper for dot spinner */}
      <style jsx global>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1.0); }
        }
      `}</style>
    </div>
  );
};
