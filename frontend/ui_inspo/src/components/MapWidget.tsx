import React, { useState, useRef, useEffect } from "react";
import { Navigation, Info, ZoomIn, Maximize } from "lucide-react";
import { cn } from "../utils";

const DEPOT = { x: 10, y: 85 };
const BINS = [
  { id: "B-101", x: 15, y: 35, fill: 45, type: "General", zone: "North" },
  { id: "B-102", x: 28, y: 55, fill: 85, type: "Recycling", zone: "North" },
  { id: "B-103", x: 40, y: 25, fill: 20, type: "General", zone: "East" },
  { id: "B-104", x: 75, y: 65, fill: 92, type: "General", zone: "South" },
  { id: "B-105", x: 80, y: 30, fill: 78, type: "Recycling", zone: "East" },
  // Central Square Cluster
  { id: "SQ-1", x: 50, y: 48, fill: 88, type: "General", zone: "Central Square" },
  { id: "SQ-2", x: 53, y: 48, fill: 95, type: "Recycling", zone: "Central Square" },
  { id: "SQ-3", x: 50, y: 52, fill: 82, type: "Glass", zone: "Central Square" },
  { id: "SQ-4", x: 53, y: 52, fill: 60, type: "Paper", zone: "Central Square" },
];

export function MapWidget() {
  const [showRoute, setShowRoute] = useState(false);
  const [activeBin, setActiveBin] = useState<any>(null);

  // Zoom & Pan state
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mapElement = mapContainerRef.current;
    if (!mapElement) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        
        const zoomSensitivity = 0.005;
        const delta = -e.deltaY * zoomSensitivity;
        
        setScale(prevScale => {
          const newScale = Math.min(Math.max(1, prevScale + delta), 8);
          
          if (newScale !== prevScale) {
            const rect = mapElement.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            
            setPosition(prevPos => ({
              x: mouseX - (mouseX - prevPos.x) * (newScale / prevScale),
              y: mouseY - (mouseY - prevPos.y) * (newScale / prevScale)
            }));
          }
          return newScale;
        });
      }
    };

    mapElement.addEventListener('wheel', handleWheel, { passive: false });
    return () => mapElement.removeEventListener('wheel', handleWheel);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => setIsDragging(false);

  const resetView = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  // Bins needing collection
  const criticalBins = BINS.filter(b => b.fill >= 75);
  
  // Nearest Neighbor TSP Algorithm
  const getDistance = (p1: {x: number, y: number}, p2: {x: number, y: number}) => 
    Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));

  let unvisited = [...criticalBins];
  let currentPoint = DEPOT;
  let optimizedRoute = [];

  while (unvisited.length > 0) {
    let nearestIdx = 0;
    let minDistance = Infinity;
    for (let i = 0; i < unvisited.length; i++) {
      const d = getDistance(currentPoint, unvisited[i]);
      if (d < minDistance) {
        minDistance = d;
        nearestIdx = i;
      }
    }
    currentPoint = unvisited[nearestIdx];
    optimizedRoute.push(currentPoint);
    unvisited.splice(nearestIdx, 1);
  }

  const routePoints = [DEPOT, ...optimizedRoute].map(p => `${p.x},${p.y}`).join(" ");

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex-1 flex flex-col min-h-[400px] relative">
      <div className="flex justify-between items-center mb-4 z-10">
        <h3 className="text-lg font-semibold text-slate-900">Live Map & Routing</h3>
        <button 
          onClick={() => setShowRoute(!showRoute)}
          className={cn(
            "px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2",
            showRoute ? "bg-indigo-50 text-indigo-700 border border-indigo-200" : "bg-slate-900 text-white hover:bg-slate-800"
          )}
        >
          <Navigation className="w-4 h-4" />
          {showRoute ? "Clear Route" : "Optimize Route"}
        </button>
      </div>

      <div 
        className="flex-1 bg-slate-50 rounded-2xl relative overflow-hidden border border-slate-200"
        ref={mapContainerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        {/* Helper text */}
        <div className="absolute top-4 left-4 z-20 flex gap-2">
          <div className="bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 shadow-sm border border-slate-200 flex items-center gap-1.5 pointer-events-none">
            <ZoomIn className="w-3.5 h-3.5" />
            Ctrl + Scroll to zoom
          </div>
          {(scale !== 1 || position.x !== 0 || position.y !== 0) && (
            <button 
              onClick={(e) => { e.stopPropagation(); resetView(); }} 
              className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 shadow-sm border border-slate-200 hover:bg-white hover:text-indigo-600 transition-colors flex items-center gap-1.5"
            >
              <Maximize className="w-3.5 h-3.5" />
              Reset
            </button>
          )}
        </div>

        {/* Transform Container */}
        <div 
          className="absolute inset-0 w-full h-full origin-top-left"
          style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${scale})` }}
        >
          {/* Map Background Grid */}
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
          
          {/* SVG Layer for Routes */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
            {showRoute && (
              <polyline 
                points={routePoints} 
                fill="none" 
                stroke="#4f46e5" 
                strokeWidth="2" 
                strokeDasharray="4 4" 
                vectorEffect="non-scaling-stroke"
                className="animate-[dash_1s_linear_infinite]"
                style={{ strokeDashoffset: 100 }}
              />
            )}
          </svg>

          {/* Central Square Highlight */}
          <div className="absolute border-2 border-dashed border-slate-300 rounded-xl bg-slate-200/20" style={{ left: '47%', top: '45%', width: '10%', height: '12%' }}>
            <span 
              className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-500 whitespace-nowrap"
              style={{ transform: `scale(${1/scale})`, transformOrigin: 'bottom center' }}
            >
              Central Square Cluster
            </span>
          </div>

          {/* Depot Marker */}
          <div 
            className="absolute flex flex-col items-center group cursor-pointer"
            style={{ 
              left: `${DEPOT.x}%`, 
              top: `${DEPOT.y}%`,
              transform: `translate(-50%, -50%) scale(${1/scale})`
            }}
          >
            <div className="w-5 h-5 bg-slate-900 rounded-full border-2 border-white shadow-md z-10 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            </div>
            <span className="text-[10px] font-bold text-slate-700 mt-1 bg-white/80 px-1.5 py-0.5 rounded shadow-sm">DEPOT</span>
          </div>

          {/* Bin Markers */}
          {BINS.map(bin => {
            const isCritical = bin.fill >= 75;
            return (
              <div 
                key={bin.id}
                className="absolute group cursor-pointer"
                style={{ 
                  left: `${bin.x}%`, 
                  top: `${bin.y}%`,
                  transform: `translate(-50%, -50%) scale(${1/scale})`
                }}
                onMouseEnter={() => setActiveBin(bin)}
                onMouseLeave={() => setActiveBin(null)}
              >
                <div className={cn(
                  "w-4 h-4 rounded-full border-2 border-white shadow-md transition-transform group-hover:scale-125",
                  isCritical ? "bg-rose-500" : (bin.fill > 40 ? "bg-amber-500" : "bg-emerald-500"),
                  showRoute && isCritical && "ring-4 ring-indigo-500/30"
                )} />
                
                {/* Tooltip */}
                {activeBin?.id === bin.id && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-slate-900 text-white text-xs rounded-xl p-3 shadow-xl z-20 pointer-events-none">
                    <div className="font-bold mb-1 flex justify-between">
                      <span>{bin.id}</span>
                      <span className={isCritical ? "text-rose-400" : "text-emerald-400"}>{bin.fill}% Full</span>
                    </div>
                    <div className="text-slate-300 mb-1">{bin.type} • {bin.zone}</div>
                    {isCritical && <div className="text-rose-400 font-medium mt-2 flex items-center gap-1"><Info className="w-3 h-3"/> Needs collection</div>}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
      <style>{`
        @keyframes dash {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
}
