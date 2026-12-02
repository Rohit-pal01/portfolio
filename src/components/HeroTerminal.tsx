"use client";

import React, { useState } from "react";
import { Terminal, Copy, Check, Play, Sparkles } from "lucide-react";

export default function HeroTerminal() {
  const [activeTab, setActiveTab] = useState<"profile" | "services" | "deploy">("profile");
  const [copied, setCopied] = useState(false);

  const copySnippet = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-lg bg-surface border border-border shadow-2xl corner-bracket overflow-hidden font-mono text-xs">
      {/* Terminal Titlebar */}
      <div className="px-4 py-3 bg-surface-alt border-b border-border flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
          </div>
          <span className="text-[11px] text-muted ml-2">rohit@msit:~</span>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1 text-[10px]">
          <button
            onClick={() => setActiveTab("profile")}
            className={`px-2 py-0.5 transition-colors ${
              activeTab === "profile"
                ? "bg-bg text-accent border border-border"
                : "text-muted hover:text-text"
            }`}
          >
            bio.json
          </button>
          <button
            onClick={() => setActiveTab("services")}
            className={`px-2 py-0.5 transition-colors ${
              activeTab === "services"
                ? "bg-bg text-accent border border-border"
                : "text-muted hover:text-text"
            }`}
          >
            stack.sh
          </button>
          <button
            onClick={() => setActiveTab("deploy")}
            className={`px-2 py-0.5 transition-colors ${
              activeTab === "deploy"
                ? "bg-bg text-accent border border-border"
                : "text-muted hover:text-text"
            }`}
          >
            fintrix.py
          </button>
        </div>
      </div>

      {/* Terminal Code Body */}
      <div className="p-5 bg-bg/95 min-h-[280px] flex flex-col justify-between overflow-x-auto text-[11px] leading-relaxed">
        {activeTab === "profile" && (
          <div className="space-y-1">
            <span className="text-muted">// Developer System Configuration</span>
            <div className="text-emerald-400">$ cat developer_profile.json</div>
            <pre className="text-text mt-2 font-mono text-[11px] leading-relaxed">
{`{
  "name": "Rohit Pal",
  "role": "Computer Science & Software Engineer",
  "institution": "MSIT, New Delhi (B.Tech CSE)",
  "domains": [
    "Full-Stack Web Architectures",
    "Scalable Backend Microservices",
    "LLM Agents & Retrieval Systems"
  ],
  "status": "Available for high-impact software roles",
  "location": "New Delhi, India"
}`}
            </pre>
          </div>
        )}

        {activeTab === "services" && (
          <div className="space-y-1">
            <span className="text-muted">// Build & Pipeline Verification</span>
            <div className="text-emerald-400">$ ./verify_stack.sh --all</div>
            <div className="text-muted pt-2 space-y-1">
              <div>[✓] Python 3.12 & FastAPI Gateway <span className="text-emerald-400">READY</span></div>
              <div>[✓] LLM Query Router &amp; Hybrid RAG <span className="text-emerald-400">INITIALIZED</span></div>
              <div>[✓] PostgreSQL + pgvector HNSW index <span className="text-emerald-400">ONLINE</span></div>
              <div>[✓] React.js + Next.js App Router <span className="text-emerald-400">OPTIMIZED</span></div>
              <div>[✓] Docker container environments <span className="text-emerald-400">VERIFIED</span></div>
              <div className="text-accent pt-1">&gt; Zero errors. All test suites passing.</div>
            </div>
          </div>
        )}

        {activeTab === "deploy" && (
          <div className="space-y-1">
            <span className="text-muted">// Dual Tool-Routing Architecture</span>
            <div className="text-emerald-400">$ python -m fintrix.supervisor</div>
            <pre className="text-text mt-2 font-mono text-[11px] leading-relaxed">
{`@agent_router.route(query)
def handle_inquiry(query: str):
    if is_financial_metric(query):
        return text_to_sql_engine.execute(
            schema="loans_v2", 
            read_only=True
        )
    return hybrid_rag.retrieve(
        query=query, 
        vector_store="pgvector", 
        rerank=True
    )`}
            </pre>
          </div>
        )}

        {/* Terminal Footer Action Bar */}
        <div className="pt-4 mt-4 border-t border-border flex items-center justify-between text-[10px] text-muted">
          <div className="flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>CLI_ACTIVE // NO RUNTIME DRIFT</span>
          </div>

          <button
            onClick={() =>
              copySnippet(
                activeTab === "profile"
                  ? "Rohit Pal — Computer Science Student & Developer, MSIT New Delhi"
                  : activeTab === "services"
                  ? "./verify_stack.sh"
                  : "python -m fintrix.supervisor"
              )
            }
            className="flex items-center space-x-1 text-muted hover:text-accent transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400">COPIED</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>COPY CODE</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
