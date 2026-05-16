import { Activity, AlertTriangle, BarChart2, Map, Settings, Trash2, Users } from "lucide-react";
import { cn } from "../utils";

const NAV_ITEMS = [
  { icon: Map, label: "Map View", active: true },
  { icon: BarChart2, label: "Analytics" },
  { icon: AlertTriangle, label: "Alerts" },
  { icon: Activity, label: "System" },
  { icon: Users, label: "Users" },
  { icon: Settings, label: "Settings" },
];

export function Sidebar() {
  return (
    <aside className="w-20 h-full glass-panel border-r border-border-subtle flex flex-col items-center py-6 z-20 shrink-0">
      <div className="mb-10 flex flex-col items-center gap-2">
        <div className="w-12 h-12 rounded-xl bg-bg-dark border border-neon-blue glow-blue flex items-center justify-center">
          <Trash2 className="text-neon-blue w-6 h-6" />
        </div>
      </div>

      <nav className="flex-1 w-full flex flex-col gap-6 items-center">
        {NAV_ITEMS.map((item, i) => {
          const Icon = item.icon;
          return (
            <button
              key={i}
              className={cn(
                "p-3 rounded-xl transition-all duration-300 group relative",
                item.active
                  ? "bg-neon-blue/10 text-neon-blue glow-blue"
                  : "text-gray-500 hover:text-neon-blue hover:bg-neon-blue/5"
              )}
              title={item.label}
            >
              <Icon className="w-6 h-6" />
              {/* Tooltip */}
              <span className="absolute left-full ml-4 px-2 py-1 bg-bg-dark border border-neon-blue text-neon-blue text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-opacity z-50">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto">
        <button className="w-10 h-10 rounded-full border border-border-subtle overflow-hidden hover:border-neon-purple transition-colors">
          <img
            src="https://picsum.photos/seed/cyberpunk/100/100"
            alt="User Profile"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </button>
      </div>
    </aside>
  );
}
