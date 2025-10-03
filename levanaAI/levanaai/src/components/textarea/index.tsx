import { useState, useRef } from "react";
import Image from "next/image";

type Props = {
  onSubmit: (value: string) => void;
  disabled?: boolean;
};

export default function TextAreaKomponen({
  onSubmit,
  disabled = false,
}: Props) {
  const [inputValue, setInputValue] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = () => {
    if (disabled) return;
    if (inputValue.trim()) {
      onSubmit(inputValue);
      setInputValue(""); // Clear the input after submission
    }
  };

  const handleAttachClick = () => {
    if (disabled) return;
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    // For now just log the selected files; future: upload or attach to message
    console.log("Attached files:", files);
    // reset input so same file can be selected again if needed
    e.currentTarget.value = "";
  };

  return (
    <div className="relative w-full">
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={handleFileChange}
      />
      <textarea
        disabled={disabled}
        className={`w-full h-50 p-4 text-black border-2 border-gray-300 rounded-lg resize-none focus:outline-none focus:border-gray-500 transition-colors ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
        placeholder="Type your question here... (Ctrl+Enter to submit)"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={(e) => {
          // Submit with Ctrl+Enter (or Cmd+Enter on mac)
          if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
            e.preventDefault();
            handleSubmit();
          }
        }}
      />
      <button
        type="button"
        onClick={handleAttachClick}
        disabled={disabled}
        aria-label="Attach file"
        className={`absolute p-3 left-5 bottom-5 shadow-xl flex items-center space-x-2 bg-gray-100 text-gray-800 rounded transition-colors ${
          disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-200"
        }`}
      >
        <Image
          src="/clipp.png"
          alt="clip"
          width={16}
          height={16}
          style={{ filter: "brightness(0) saturate(100%)" }}
        />
        <span className="text-sm">Attach</span>
      </button>
      <button
        onClick={handleSubmit}
        disabled={disabled}
        className={`absolute top-2 right-2 bg-[#447C65] text-white rounded px-4 py-2 ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        Submit
      </button>
    </div>
  );
}
