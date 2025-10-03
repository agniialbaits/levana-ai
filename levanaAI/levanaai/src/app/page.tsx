"use client";
import { useState } from "react";
import HeaderKomponen from "@/components/header";
import InputBoxKomponen from "@/components/box";
import SidebarKomponen from "@/components/sidebar";
import SubHeaderKomponen from "@/components/subheader";
import TextAreaKomponen from "@/components/textarea";
import Image from "next/image";
import "./globals.css";

export default function Home() {
  const [showInitialComponents, setShowInitialComponents] = useState(true);
  type Message = { role: "user" | "ai"; text: string };
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (userInput: string) => {
    // Append the user's message, hide initial intro and start loading
    setMessages((prev) => [...prev, { role: "user", text: userInput }]);
    setShowInitialComponents(false);
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": process.env.NEXT_PUBLIC_GEMINI_API_KEY || "",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: userInput,
                  },
                ],
              },
            ],
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          `Error: ${response.status} ${errorData.error?.message || response.statusText}`
        );
      }

      const data = await response.json();
      const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

      // Append AI response after the user's message, so subsequent user prompts
      // appear below this AI output.
      setMessages((prev) => [...prev, { role: "ai", text: aiText }]);
      setIsLoading(false);
    } catch (err) {
      const errMsg =
        "Failed to fetch AI response. Please check your network connection and try again.";
      setError(errMsg);
      setMessages((prev) => [...prev, { role: "ai", text: errMsg }]);
      setIsLoading(false);
      console.error("Fetch error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 items-center">
      <SidebarKomponen />

      <div className="ml-16 p-8 h-full">
        <div className="max-w-4xl mx-auto flex flex-col h-screen text-center">
          {showInitialComponents && (
            <>
              <HeaderKomponen />
              <SubHeaderKomponen />
            </>
          )}
          {!showInitialComponents && (
            <div className="mb-4">
              <div>
                {messages.map((m, index) =>
                  m.role === "user" ? (
                    <div key={index} className="chat-message text-right">
                      <p className="bg-blue-200 p-2 rounded-md mb-2 inline-block">
                        {m.text}
                      </p>
                    </div>
                  ) : (
                    <div key={index} className="mt-4 p-4 flex">
                      <div className="rotating">
                        <Image
                          src="/logo.png"
                          alt="Logo"
                          width={70}
                          height={70}
                          className="rounded-[100px] items-center"
                        />
                      </div>
                      <div className="text-gray-800 mb-10">
                        {error && m.text === error ? (
                          <p className="text-red-600">{m.text}</p>
                        ) : (
                          <div className="chat-container">
                            <div className="chat-output">
                              <ul className="text-left pl-5 space-y-4 bg-gray-200 p-4 rounded-md">
                                {m.text
                                  .replace(/\*/g, "")
                                  .split(/\n\n+/)
                                  .map((paragraph, idx) => (
                                    <li key={idx}>{paragraph}</li>
                                  ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                )}

                {isLoading && (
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
                    <div className="text-blue-600 self-center ml-4">Sedang memproses...</div>
                  </div>
                )}
              </div>
            </div>
          )}
          <TextAreaKomponen onSubmit={handleSubmit} disabled={isLoading} />
        </div>
      </div>
    </div>
  );
}
