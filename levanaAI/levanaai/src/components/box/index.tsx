import { RotateCcw } from 'lucide-react';

export default function InputBoxKomponen() {
  return (
    <div className="mb-6">
      <div className="grid grid-cols-4 gap-4 mb-2">
        {[1, 2, 3, 4].map((index) => (
          <div key={index} className="relative">
            <input
              type="text"
              className="w-full h-12 px-3 border-2 border-[#447C65] rounded-lg focus:outline-none focus:border-green-600 transition-colors"
              placeholder=""
            />
          </div>
        ))}
      </div>
      <div className="flex justify-start">
        <button className="ml-2 p-1 text-gray-500 hover:text-gray-700 transition-colors">
          <RotateCcw size={16} />
        </button>
      </div>
    </div>
  );
}
