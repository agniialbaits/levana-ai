"use client";
import { useState } from "react";
import HeaderKomponen from "@/components/HeaderKomponen";
import InputBoxKomponen from "@/components/InputBoxKomponen";
import SidebarKomponen from "@/components/SidebarKomponen";
import SubHeaderKomponen from "@/components/SubHeaderKomponen";
import TextAreaKomponen from "@/components/TextAreaKomponen";

export default function Home() {
  const [showInitialComponents, setShowInitialComponents] = useState(true);
  const [aiResponse, setAiResponse] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (userInput) => {
    setShowInitialComponents(false); // Hide initial components
    setError(""); // Reset error state

    try {
      // Call the Gemini AI API
      const response = await fetch("https://api.gemini.ai/v1/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GEMINI_API_KEY}`,
        },
        body: JSON.stringify({ query: userInput }),
      });

      if (!response.ok) {
        // Handle HTTP errors
        const errorData = await response.json();
        throw new Error(
          `Error: ${response.status} ${
            errorData.message || response.statusText
          }`
        );
      }

      const data = await response.json();
      setAiResponse(data.response); // Assuming the response contains the AI-generated response
    } catch (error) {
      // Handle network or other errors
      setError(
        "Failed to fetch AI response. Please check your network connection and try again."
      );
      console.error("Fetch error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SidebarKomponen />

      <div className="ml-16 p-8 h-full">
        <div className="max-w-4xl mx-auto flex flex-col justify-end items-start h-screen">
          {showInitialComponents && (
            <>
              <HeaderKomponen />
              <SubHeaderKomponen />
              <InputBoxKomponen />
            </>
          )}
          {!showInitialComponents && (
            <div className="mt-4 p-4 border-2 border-gray-300 rounded-lg text-gray-800">
              <h2 className="text-lg font-bold">AI Response:</h2>
              {error ? (
                <p className="text-red-600">{error}</p>
              ) : (
                <p>{aiResponse}</p>
              )}
            </div>
          )}
          <TextAreaKomponen onSubmit={handleSubmit} />
        </div>
      </div>
    </div>
  );
}
