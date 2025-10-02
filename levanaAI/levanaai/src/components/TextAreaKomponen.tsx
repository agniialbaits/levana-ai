import { useState } from "react";

export default function TextAreaKomponen({ onSubmit }) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = () => {
    if (inputValue.trim()) {
      onSubmit(inputValue);
      setInputValue(""); // Clear the input after submission
    }
  };

  return (
    <div className="relative w-full">
      <textarea
        className="w-full h-64 p-4 border-2 border-gray-300 rounded-lg resize-none focus:outline-none focus:border-green-500 transition-colors"
        placeholder="Type your question here..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button
        onClick={handleSubmit}
        className="absolute top-2 right-2 bg-green-600 text-white rounded px-4 py-2 hover:bg-green-700 transition-colors"
      >
        Submit
      </button>
    </div>
  );
}
