"use client";
import { useEffect, useRef, useState } from "react";
import HeaderKomponen from "@/components/header";
import SidebarKomponen from "@/components/sidebar";
import SubHeaderKomponen from "@/components/subheader";
import TextAreaKomponen from "@/components/textarea";
import Image from "next/image";
import "./globals.css";

type Message = { role: "user" | "ai"; text: string; ts: string };

export default function Home() {
  const [showInitialComponents, setShowInitialComponents] = useState(true);
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesRef = useRef<HTMLDivElement | null>(null);

  // load stored messages
  useEffect(() => {
    try {
      const saved = localStorage.getItem("levana_messages");
      if (saved) {
        setMessages(JSON.parse(saved));
        setShowInitialComponents(false);
      }
    } catch {}
  }, []);

  // persist messages
  useEffect(() => {
    try {
      localStorage.setItem("levana_messages", JSON.stringify(messages));
    } catch {}
  }, [messages]);

  // auto-scroll
  useEffect(() => {
    const el = messagesRef.current;
    if (!el) return;
    try {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    } catch {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isLoading]);

  // listen for clear event
  useEffect(() => {
    const onClear = () => {
      try {
        localStorage.removeItem("levana_messages");
      } catch {}
      setMessages([]);
      setShowInitialComponents(true);
    };
    window.addEventListener("levana:clear", onClear);
    // go home event (logo click)
    const onHome = () => {
      // clear stored conversation and reset view
      try {
        localStorage.removeItem("levana_messages");
      } catch {}
      setMessages([]);
      setIsLoading(false);
      setShowInitialComponents(true);
      // scroll to top of messages container
      const el = messagesRef.current;
      if (el) el.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("levana:home", onHome);
    return () => {
      window.removeEventListener("levana:clear", onClear);
      window.removeEventListener("levana:home", onHome);
    };
  }, []);

  const handleSubmit = async (userInput: string) => {
    const userMsg: Message = {
      role: "user",
      text: userInput,
      ts: new Date().toISOString(),
    };
    setMessages((s) => [...s, userMsg]);
    setShowInitialComponents(false);
    setError("");
    setIsLoading(true);

    try {
      // include last 10 user prompts as context so the model can remember facts
      const recentUsers = [...messages, userMsg]
        .filter((m) => m.role === "user")
        .slice(-20);
      const memory = recentUsers
        .map((u, idx) => `${idx + 1}. ${u.text}`)
        .join("\n");
      const prompt = memory
        ? `Context (last ${recentUsers.length} user inputs):\n${memory}\n\nUser: ${userInput}`
        : userInput;

      const res = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": process.env.NEXT_PUBLIC_GEMINI_API_KEY || "",
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err?.error?.message || res.statusText);
      }

      const data = await res.json();
      const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      setMessages((s) => [
        ...s,
        { role: "ai", text: aiText, ts: new Date().toISOString() },
      ]);
    } catch (e) {
      const errMsg =
        "Failed to fetch AI response. Please check your network connection and try again.";
      setError(errMsg);
      setMessages((s) => [
        ...s,
        { role: "ai", text: errMsg, ts: new Date().toISOString() },
      ]);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 items-center">
      <SidebarKomponen />

      <div className="ml-16 p-8 h-full">
        <div className="max-w-4xl mx-auto flex flex-col h-screen text-center">
          {showInitialComponents ? (
            <>
              <HeaderKomponen />
              <SubHeaderKomponen />
            </>
          ) : (
            <div ref={messagesRef} className="mb-4 overflow-auto flex-1">
              <div>
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`mb-2 ${m.role === "user" ? "text-right" : ""}`}
                  >
                    {m.role === "user" ? (
                      <>
                        <p className="bg-gray-800 p-2 rounded-md mb-1 inline-block">
                          {m.text}
                        </p>
                        <div className="text-xs text-gray-400">
                          {new Date(m.ts).toLocaleString()}
                        </div>
                      </>
                    ) : (
                      <div className="mt-4 p-4 flex">
                        <div className="rotating">
                          <Image
                            src="/logo.png"
                            alt="Logo"
                            width={70}
                            height={70}
                            className="rounded-[100px] items-center"
                          />
                        </div>
                        <div className="text-gray-800 mb-10 ml-4 text-left w-full">
                          {error && m.text === error ? (
                            <p className="text-red-600">{m.text}</p>
                          ) : (
                            <div className="chat-container">
                              <div className="chat-output">
                                <ul className="text-left pl-5 space-y-4 bg-gray-200 p-4 rounded-md">
                                  {m.text
                                    .replace(/\*/g, "")
                                    .split(/\n\n+/)
                                    .map((p, idx) => (
                                      <li key={idx}>{p}</li>
                                    ))}
                                </ul>
                                <div className="text-xs text-gray-400 mt-2">
                                  {new Date(m.ts).toLocaleString()}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {isLoading && (
                  <div className="mt-4 p-4 flex items-center">
                    <div className="rotating">
                      <Image
                        src="/logo.png"
                        alt="Logo"
                        width={70}
                        height={70}
                        className="rounded-[100px] items-center"
                      />
                    </div>
                    <div className="ml-4">
                      <div className="inline-block bg-gray-200 p-3 rounded-md">
                        <div className="typing-dots flex items-center space-x-1">
                          <span className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" />
                          <span className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-150" />
                          <span className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-300" />
                        </div>
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        AI sedang mengetik...
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="mt-4 flex justify-between items-center w-full max-w-4xl mx-auto">
            <TextAreaKomponen onSubmit={handleSubmit} disabled={isLoading} />
            {/* <button
              onClick={() => window.dispatchEvent(new Event("levana:clear"))}
              className="ml-4 bg-red-500 text-white px-3 py-2 rounded"
            >
              Clear History
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
}
