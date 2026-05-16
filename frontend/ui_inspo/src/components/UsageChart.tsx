import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Zap } from "lucide-react";

const data = [
  { name: "Lights", value: 3157, color: "#a78bfa" }, // purple-400
  { name: "Cameras", value: 3157, color: "#60a5fa" }, // blue-400
  { name: "Traffic lights", value: 3157, color: "#f472b6" }, // pink-400
  { name: "Sensors", value: 3157, color: "#38bdf8" }, // sky-400
];

export function UsageChart() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-indigo-600" />
          <h3 className="text-lg font-semibold text-slate-900">Power Usage</h3>
        </div>
        <select className="text-sm font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-indigo-500/20">
          <option>Weekly</option>
          <option>Monthly</option>
        </select>
      </div>

      <div className="mb-4">
        <h2 className="text-3xl font-semibold text-slate-900 tracking-tight">6217 kWh</h2>
      </div>

      <div className="flex-1 flex items-center justify-between relative min-h-[200px]">
        <div className="w-1/2 h-full absolute left-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ color: '#0f172a', fontWeight: 500 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="w-1/2 ml-auto flex flex-col justify-center gap-4 pl-8">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-3">
              <div className="w-4 h-1.5 rounded-full" style={{ backgroundColor: item.color }}></div>
              <div>
                <p className="text-sm font-medium text-slate-700 leading-none">{item.name}</p>
                <p className="text-xs text-slate-400 mt-1">{item.value}kWh</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
