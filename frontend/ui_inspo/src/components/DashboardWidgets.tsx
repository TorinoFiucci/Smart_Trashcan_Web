import { AlertTriangle, BatteryWarning, WifiOff, Activity, ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "../utils";

export function OverviewWidget() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
      <div className="flex items-baseline gap-4 mb-6">
        <h2 className="text-5xl font-semibold text-slate-900 tracking-tight">1,248</h2>
        <h2 className="text-2xl font-semibold text-slate-400">Total Bins</h2>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
          <span className="text-sm font-medium text-slate-600">142 Needs Collection</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
          <span className="text-sm font-medium text-slate-600">12 Offline</span>
        </div>
      </div>
    </div>
  );
}

export function MetricWidget({ title, value, subtitle, trend, trendGood = true, isError = false, icon: Icon = Activity }: any) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
      <div className="flex items-center gap-3 mb-4">
        <div className={cn("p-2 rounded-xl", isError ? "bg-rose-50 text-rose-600" : "bg-indigo-50 text-indigo-600")}>
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="text-sm font-medium text-slate-600">{title}</h3>
      </div>
      <div>
        <div className="flex items-baseline gap-2 mb-1">
          <h2 className={cn("text-3xl font-semibold tracking-tight", isError ? "text-rose-600" : "text-slate-900")}>{value}</h2>
        </div>
        <p className="text-sm text-slate-500">{subtitle}</p>
        
        {trend && (
          <div className="mt-4 flex items-center gap-1.5">
            {trendGood ? <ArrowUp className="w-4 h-4 text-emerald-500" /> : <ArrowDown className="w-4 h-4 text-rose-500" />}
            <span className={cn("text-sm font-medium", trendGood ? "text-emerald-600" : "text-rose-600")}>{trend}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function AlertsWidget() {
  const alerts = [
    { id: 1, type: "Overflow Warning", title: "Bin SQ-2 in Central Square is at 95% capacity.", icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-50" },
    { id: 2, type: "Sensor Offline", title: "Bin B-104 sensor lost connection 2 hours ago.", icon: WifiOff, color: "text-slate-500", bg: "bg-slate-100" },
    { id: 3, type: "Low Battery", title: "Bin B-101 sensor battery below 15%.", icon: BatteryWarning, color: "text-amber-500", bg: "bg-amber-50" },
    { id: 4, type: "Overflow Warning", title: "Bin B-102 in North Zone is at 85% capacity.", icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-50" },
  ];

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 h-full flex flex-col">
      <h3 className="text-lg font-semibold text-slate-900 mb-6">Actionable Alerts</h3>
      <div className="flex-1 overflow-y-auto pr-2 space-y-4">
        {alerts.map((alert) => {
          const Icon = alert.icon;
          return (
            <div key={alert.id} className="flex gap-4 items-start p-3 hover:bg-slate-50 rounded-2xl transition-colors cursor-pointer group">
              <div className={cn("p-2.5 rounded-xl shrink-0", alert.bg, alert.color)}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-slate-900 mb-1">{alert.type}</h4>
                <p className="text-sm text-slate-500 leading-snug">{alert.title}</p>
              </div>
              <div className="text-slate-300 group-hover:text-slate-500 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
