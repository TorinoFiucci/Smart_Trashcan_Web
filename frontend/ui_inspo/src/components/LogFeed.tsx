import { Terminal } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "../utils";

const INITIAL_LOGS = [
  { id: 1, time: "10:42:01", type: "info", msg: "MQTT Broker connected successfully." },
  { id: 2, time: "10:42:05", type: "success", msg: "BIN-1024 published payload: {fullness: 45%}" },
  { id: 3, time: "10:42:12", type: "warning", msg: "BIN-1018 signal strength low (-85 dBm)" },
  { id: 4, time: "10:42:18", type: "success", msg: "BIN-1005 published payload: {fullness: 12%}" },
  { id: 5, time: "10:42:22", type: "error", msg: "BIN-1033 connection timeout. Retrying..." },
];

export function LogFeed() {
  const [logs, setLogs] = useState(INITIAL_LOGS);

  // Simulate incoming logs
  useEffect(() => {
    const interval = setInterval(() => {
      setLogs((prev) => {
        const newLog = {
          id: Date.now(),
          time: new Date().toLocaleTimeString('en-US', { hour12: false }),
          type: Math.random() > 0.8 ? (Math.random() > 0.5 ? "error" : "warning") : "success",
          msg: `BIN-${1000 + Math.floor(Math.random() * 45)} published payload: {fullness: ${Math.floor(Math.random() * 100)}%}`,
        };
        return [newLog, ...prev].slice(0, 20); // Keep last 20
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel rounded-2xl p-6 border border-border-subtle flex flex-col h-full">
      <div className="flex items-center gap-3 mb-4 border-b border-border-subtle pb-4">
        <Terminal className="w-5 h-5 text-neon-blue" />
        <h3 className="font-mono text-lg font-bold text-white tracking-wider uppercase">Network Log</h3>
        <div className="ml-auto flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green"></span>
          </span>
          <span className="text-xs font-mono text-neon-green">Live</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-2 font-mono text-xs sm:text-sm">
        {logs.map((log) => (
          <div key={log.id} className="flex gap-3 py-1 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors rounded px-2">
            <span className="text-gray-500 shrink-0">[{log.time}]</span>
            <span className={cn(
              "shrink-0 w-20 uppercase",
              log.type === "info" && "text-neon-blue",
              log.type === "success" && "text-neon-green",
              log.type === "warning" && "text-neon-orange",
              log.type === "error" && "text-neon-red"
            )}>
              {log.type}
            </span>
            <span className="text-gray-300 truncate">{log.msg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
