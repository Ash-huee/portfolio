"use client";

import { useEffect, useRef, useState } from "react";
import { Terminal, X, ChevronRight } from "lucide-react";
import { profile } from "@/data/profile";
import { motion, AnimatePresence } from "framer-motion";

type Command = {
  name: string;
  description: string;
  handler: () => string[];
};

const commands: Command[] = [
  {
    name: "whoami",
    description: "Display current user info",
    handler: () => [
      `Name: ${profile.name}`,
      `Role: ${profile.targetRoles.join(" / ")}`,
      `Location: ${profile.contact.location}`,
    ],
  },
  {
    name: "skills",
    description: "List technical skills by category",
    handler: () => {
      const lines: string[] = [];
      profile.skillCategories.forEach((cat) => {
        lines.push(`[${cat.label}]`);
        cat.skills.forEach((skill) => {
          lines.push(`  ${skill.name}${skill.note ? ` — ${skill.note}` : ""}`);
        });
        lines.push("");
      });
      return lines.slice(0, -1);
    },
  },
  {
    name: "contact",
    description: "Show contact information",
    handler: () => [
      `Email: ${profile.contact.email}`,
      `Phone: ${profile.contact.phone}`,
      `LinkedIn: ${profile.contact.linkedin}`,
      `GitHub: ${profile.contact.github}`,
      `WhatsApp: ${profile.contact.whatsapp}`,
      `Viber: ${profile.contact.viber}`,
    ],
  },
  {
    name: "help",
    description: "List available commands",
    handler: () => [
      "Available commands:",
      ...commands.map((c) => `  ${c.name.padEnd(10)} ${c.description}`),
    ],
  },
  {
    name: "clear",
    description: "Clear the terminal",
    handler: () => ["__CLEAR__"],
  },
];

const commandMap = Object.fromEntries(commands.map((c) => [c.name, c]));

function TerminalWidgetInner() {
  const [isOpen, setIsOpen] = useState(false);
  const [history, setHistory] = useState<string[]>([
    "Welcome to Rigel's portfolio terminal.",
    "Type 'help' to see available commands.",
    "",
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "`" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    setHistory((prev) => [...prev, `> ${trimmed}`, ""]);

    const [name] = trimmed.split(" ");
    const command = commandMap[name.toLowerCase()];

    if (command) {
      const output = command.handler();
      if (output[0] === "__CLEAR__") {
        setHistory(["", "Welcome to Rigel's portfolio terminal.", "Type 'help' to see available commands.", ""]);
      } else {
        setHistory((prev) => [...prev, ...output, ""]);
      }
    } else {
      setHistory((prev) => [...prev, `Command not found: ${name}`, "Type 'help' for available commands.", ""]);
    }

    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit(e);
    }
  };

  return (
    <>
      <motion.button
        ref={buttonRef}
        type="button"
        aria-label={isOpen ? "Close terminal" : "Open terminal (Ctrl+`)"}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface border border-line text-ink-faint hover:text-signal hover:border-signal/40 transition-colors shadow-lg"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Terminal className="h-5 w-5" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-16 right-4 z-40 w-96 max-w-[calc(100vw-2rem)] max-h-[60vh]"
            role="dialog"
            aria-label="Portfolio terminal"
          >
            <div className="rounded-xl border border-line bg-background/95 backdrop-blur-sm shadow-xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2 border-b border-line bg-background">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="font-mono text-xs text-ink-muted">portfolio-term</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded hover:bg-surface transition-colors"
                  aria-label="Close terminal"
                >
                  <X className="h-4 w-4 text-ink-muted" />
                </button>
              </div>

              <div className="h-[350px] overflow-y-auto p-4 font-mono text-sm text-signal">
                <AnimatePresence mode="popLayout">
                  {history.map((line, i) => (
                    <motion.div
                      key={`${i}-${line}`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.1 }}
                      className={line.startsWith(">") ? "text-ink" : "text-ink-muted"}
                    >
                      {line}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 py-3 border-t border-line bg-background">
                <span className="text-signal font-mono">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent text-ink font-mono text-sm outline-none placeholder-ink-faint"
                  placeholder="Type a command..."
                  autoComplete="off"
                  spellCheck={false}
                />
                <ChevronRight className="h-4 w-4 text-ink-faint" />
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function TerminalWidget() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return <TerminalWidgetInner />;
}