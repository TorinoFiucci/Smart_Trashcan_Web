import { Activity, AlertCircle, Database, Trash2 } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip } from "recharts";
import { cn } from "../utils";

const SPARKLINE_DATA = Array.from({ length: 24 }, (_, i) => ({
  time: i,
  value: 200 + Math.random() * 50,
}));

export function TopCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {/* Card A: Active Bins */}
      <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover:bg-bg-card-hover transition-colors">
        <div className="absolute top-0 left-0 w-full h-1 bg-neon-green glow-green opacity-50"></div>
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-gray-400 text-sm font-mono uppercase tracking-wider mb-1">Total Active Bins</p>
            <h2 className="text-4xl font-bold text-white text-glow-green">256</h2>
          </div>
          <div className="p-3 rounded-lg bg-neon-green/10 border border-neon-green/30">
            <Trash2 className="w-6 h-6 text-neon-green" />
          </div>
        </div>
        <div className="h-16 w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={SPARKLINE_DATA}>
              <defs>
                <linearGradient id="colorGreen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-neon-green)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--color-neon-green)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Tooltip
                contentStyle={{ backgroundColor: "var(--color-bg-dark)", borderColor: "var(--color-neon-green)" }}
                itemStyle={{ color: "var(--color-neon-green)" }}
                cursor={{ stroke: "var(--color-neon-green)", strokeWidth: 1, strokeDasharray: "3 3" }}
              />
              <Area type="monotone" dataKey="value" stroke="var(--color-neon-green)" fillOpacity={1} fill="url(#colorGreen)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Card B: Attention Needed */}
      <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover:bg-bg-card-hover transition-colors">
        <div className="absolute top-0 left-0 w-full h-1 bg-neon-orange glow-orange opacity-50"></div>
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-gray-400 text-sm font-mono uppercase tracking-wider mb-1">Requires Attention</p>
            <div className="flex items-center gap-3">
              <h2 className="text-4xl font-bold text-white text-glow-orange">18</h2>
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-orange opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-neon-orange"></span>
              </span>
            </div>
          </div>
          <div className="p-3 rounded-lg bg-neon-orange/10 border border-neon-orange/30">
            <AlertCircle className="w-6 h-6 text-neon-orange" />
          </div>
        </div>
        <div className="mt-6">
          <p className="text-sm text-gray-400 font-mono">
            <span className="text-neon-orange font-bold">&gt;80%</span> capacity reached
          </p>
          <div className="w-full bg-gray-800 h-2 rounded-full mt-2 overflow-hidden">
            <div className="bg-neon-orange h-full" style={{ width: "18%" }}></div>
          </div>
        </div>
      </div>

      {/* Card C: Network Fullness */}
      <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover:bg-bg-card-hover transition-colors flex flex-col justify-between">
        <div className="absolute top-0 left-0 w-full h-1 bg-neon-blue glow-blue opacity-50"></div>
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-gray-400 text-sm font-mono uppercase tracking-wider mb-1">Avg. Network Fullness</p>
            <h2 className="text-4xl font-bold text-white text-glow-blue">62%</h2>
          </div>
          <div className="p-3 rounded-lg bg-neon-blue/10 border border-neon-blue/30">
            <Activity className="w-6 h-6 text-neon-blue" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-4">
          {/* Simple CSS Circular Gauge */}
          <div className="relative w-16 h-16 rounded-full border-4 border-gray-800 flex items-center justify-center">
            <svg className="absolute top-0 left-0 w-full h-full -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="var(--color-neon-blue)"
                strokeWidth="4"
                fill="none"
                strokeDasharray="175"
                strokeDashoffset={175 - (175 * 62) / 100}
                className="transition-all duration-1000 ease-out"
                style={{ filter: "drop-shadow(0 0 4px var(--color-neon-blue))" }}
              />
            </svg>
            <span className="text-xs font-mono text-neon-blue">62%</span>
          </div>
          <div className="text-sm text-gray-400 font-mono">
            <p>Optimal range: 40-70%</p>
            <p className="text-neon-green mt-1">Status: Efficient</p>
          </div>
        </div>
      </div>

      {/* Card D: System Health */}
      <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover:bg-bg-card-hover transition-colors flex flex-col justify-between">
        <div className="absolute top-0 left-0 w-full h-1 bg-neon-purple glow-purple opacity-50"></div>
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-gray-400 text-sm font-mono uppercase tracking-wider mb-1">System Health</p>
            <h2 className="text-2xl font-bold text-white text-glow-purple mt-2">Nominal</h2>
          </div>
          <div className="p-3 rounded-lg bg-neon-purple/10 border border-neon-purple/30">
            <Database className="w-6 h-6 text-neon-purple" />
          </div>
        </div>
        <div className="mt-4 space-y-3 font-mono text-sm">
          <div className="flex justify-between items-center">
            <span className="text-gray-400">TimescaleDB Cluster</span>
            <span className="text-neon-green flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-neon-green glow-green"></span> Connected
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">MQTT Broker</span>
            <span className="text-neon-green flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-neon-green glow-green"></span> Connected
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Latency</span>
            <span className="text-white">12ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}
