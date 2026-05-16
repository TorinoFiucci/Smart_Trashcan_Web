import { AlertTriangle, MapPin, Truck } from "lucide-react";
import { cn } from "../utils";

const ALERTS = [
  { id: "BIN-1042", location: "Sector 7G, Main St", fullness: 98, timeRemaining: "2h 15m", status: "critical" },
  { id: "BIN-1018", location: "Plaza Central", fullness: 92, timeRemaining: "4h 30m", status: "critical" },
  { id: "BIN-1005", location: "North Station", fullness: 88, timeRemaining: "6h 00m", status: "warning" },
  { id: "BIN-1033", location: "Tech Park West", fullness: 85, timeRemaining: "8h 45m", status: "warning" },
  { id: "BIN-1021", location: "Market Square", fullness: 82, timeRemaining: "10h 20m", status: "warning" },
];

export function AlertsTable() {
  return (
    <div className="glass-panel rounded-2xl p-6 border border-border-subtle flex flex-col h-full">
      <div className="flex items-center gap-3 mb-6 border-b border-border-subtle pb-4">
        <AlertTriangle className="w-5 h-5 text-neon-orange" />
        <h3 className="font-mono text-lg font-bold text-white tracking-wider uppercase">Actionable Alerts</h3>
        <span className="ml-auto bg-neon-orange/20 text-neon-orange px-3 py-1 rounded-full text-xs font-bold border border-neon-orange/50 glow-orange">
          {ALERTS.length} Pending
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-mono text-sm">
          <thead>
            <tr className="text-gray-500 border-b border-border-subtle">
              <th className="pb-3 font-medium uppercase tracking-wider">Device ID</th>
              <th className="pb-3 font-medium uppercase tracking-wider">Location</th>
              <th className="pb-3 font-medium uppercase tracking-wider">Fullness</th>
              <th className="pb-3 font-medium uppercase tracking-wider">Est. Full</th>
              <th className="pb-3 font-medium uppercase tracking-wider text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {ALERTS.map((alert) => (
              <tr key={alert.id} className="hover:bg-white/5 transition-colors group">
                <td className="py-4 text-white font-bold flex items-center gap-2">
                  <span className={cn(
                    "w-2 h-2 rounded-full",
                    alert.status === "critical" ? "bg-neon-red glow-red animate-pulse" : "bg-neon-orange glow-orange"
                  )}></span>
                  {alert.id}
                </td>
                <td className="py-4 text-gray-400 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  {alert.location}
                </td>
                <td className="py-4">
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "font-bold",
                      alert.status === "critical" ? "text-neon-red text-glow-red" : "text-neon-orange text-glow-orange"
                    )}>
                      {alert.fullness}%
                    </span>
                    <div className="w-16 h-1.5 bg-gray-800 rounded-full overflow-hidden hidden sm:block">
                      <div
                        className={cn(
                          "h-full",
                          alert.status === "critical" ? "bg-neon-red" : "bg-neon-orange"
                        )}
                        style={{ width: `${alert.fullness}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td className="py-4 text-gray-400">{alert.timeRemaining}</td>
                <td className="py-4 text-right">
                  <button className="px-4 py-2 rounded-lg bg-neon-blue/10 border border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-bg-dark transition-all duration-300 flex items-center gap-2 ml-auto glow-blue text-xs font-bold uppercase tracking-wider">
                    <Truck className="w-4 h-4" />
                    Dispatch
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
