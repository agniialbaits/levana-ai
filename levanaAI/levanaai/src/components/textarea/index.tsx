import { useState } from "react";

type Props = {
  onSubmit: (value: string) => void;
  disabled?: boolean;
};

export default function TextAreaKomponen({
  onSubmit,
  disabled = false,
}: Props) {
  const [inputValue, setInputValue] = useState<string>("");

  const handleSubmit = () => {
    if (disabled) return;
    if (inputValue.trim()) {
      onSubmit(inputValue);
      setInputValue(""); // Clear the input after submission
    }
  };

  return (
    <div className="relative w-full">
      <textarea
        disabled={disabled}
        className={`w-full h-50 p-4 text-black border-2 border-gray-300 rounded-lg resize-none focus:outline-none focus:border-green-500 transition-colors ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
        placeholder="Type your question here..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button
        onClick={handleSubmit}
        disabled={disabled}
        className={`absolute top-2 right-2 bg-[#447C65] text-white rounded px-4 py-2 hover:bg-green-700 transition-colors ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        Submit
      </button>
    </div>
  );
}
