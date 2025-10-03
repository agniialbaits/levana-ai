import { Plus, Clock, Settings, User } from "lucide-react";
import Image from "next/image";

export default function SidebarKomponen() {
  const sidebarItems = [
    { icon: Plus, label: "Tambah" },
    { icon: Clock, label: "Riwayat" },
    { icon: Settings, label: "Pengaturan" },
    { icon: User, label: "Profil" },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-16 bg-white border-r border-gray-200 flex flex-col items-center py-4 space-y-6">
      {/* Logo at the top of sidebar */}
      <div className="mb-4 cursor-pointer" onClick={() => window.dispatchEvent(new Event("levana:home"))}>
        <Image src="/logo.png" alt="Logo" width={40} height={40} />
      </div>

      {/* Menu items */}
      {sidebarItems.map((item, index) => {
        const IconComponent = item.icon;
        return (
          <div key={index}>
            <button
              className={`p-3 rounded-lg transition-colors hover:bg-gray-100 ${
                index === 0
                  ? "bg-[#447C65] text-white hover:bg-green-700"
                  : "text-gray-600"
              }`}
              title={item.label}
            >
              <IconComponent size={20} />
            </button>
          </div>
        );
      })}

      {/* Clear history button (global event) */}
      <div>
        <button
          onClick={() => window.dispatchEvent(new Event("levana:clear"))}
          className="p-3 rounded-lg text-red-600 hover:bg-red-50"
          title="Clear History"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
