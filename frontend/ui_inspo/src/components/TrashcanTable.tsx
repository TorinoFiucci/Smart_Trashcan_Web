import { cn } from "../utils";

const BINS = [
  { id: "B-101", location: "Main St & 5th", type: "General", fill: 45, lastCollected: "2 days ago", predictedFull: "In 4 days", status: "Online" },
  { id: "B-102", location: "Central Park Entrance", type: "Recycling", fill: 85, lastCollected: "5 days ago", predictedFull: "Tomorrow", status: "Online" },
  { id: "SQ-1", location: "Central Square (NW)", type: "General", fill: 88, lastCollected: "4 days ago", predictedFull: "Tomorrow", status: "Online" },
  { id: "SQ-2", location: "Central Square (NE)", type: "Recycling", fill: 95, lastCollected: "6 days ago", predictedFull: "Today", status: "Warning" },
  { id: "B-104", location: "Market District", type: "General", fill: 92, lastCollected: "5 days ago", predictedFull: "Today", status: "Online" },
];

export function TrashcanTable() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 overflow-hidden flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-900">Bin Directory</h3>
        <div className="flex items-center gap-3">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search bins..." 
              className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-64"
            />
            <svg className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>
          <button className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors flex items-center gap-2">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
            Filter
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="pb-3 text-sm font-medium text-slate-500">Bin ID & Location</th>
              <th className="pb-3 text-sm font-medium text-slate-500">Type</th>
              <th className="pb-3 text-sm font-medium text-slate-500">Fill Level</th>
              <th className="pb-3 text-sm font-medium text-slate-500">Last Collected</th>
              <th className="pb-3 text-sm font-medium text-slate-500">Predicted Full</th>
              <th className="pb-3 text-sm font-medium text-slate-500">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {BINS.map((bin) => (
              <tr key={bin.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="py-4">
                  <div className="font-medium text-slate-900">{bin.id}</div>
                  <div className="text-xs text-slate-500">{bin.location}</div>
                </td>
                <td className="py-4 text-sm text-slate-600">
                  <span className={cn("px-2.5 py-1 rounded-lg text-xs font-medium", bin.type === "Recycling" ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-700")}>{bin.type}</span>
                </td>
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={cn("h-full rounded-full", bin.fill >= 80 ? "bg-rose-500" : (bin.fill >= 50 ? "bg-amber-500" : "bg-emerald-500"))} 
                        style={{ width: `${bin.fill}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-slate-700">{bin.fill}%</span>
                  </div>
                </td>
                <td className="py-4 text-sm text-slate-600">{bin.lastCollected}</td>
                <td className="py-4 text-sm font-medium text-slate-700">{bin.predictedFull}</td>
                <td className="py-4">
                  <div className="flex items-center gap-2">
                    <span className={cn("w-2 h-2 rounded-full", bin.status === "Online" ? "bg-emerald-500" : "bg-amber-500")}></span>
                    <span className="text-sm font-medium text-slate-700">{bin.status}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
