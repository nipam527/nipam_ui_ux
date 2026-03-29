import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ShieldAlert, Activity, Wifi, Cpu, Camera, Crosshair, Map as MapIcon, RotateCcw, Search, X, MapPin, Loader2 } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// Bus marker
const busIcon = new L.DivIcon({
  className: '',
  html: `<div style="width:10px;height:10px;background:#fff;border-radius:50%;box-shadow:0 0 10px 2px rgba(255,255,255,0.6),0 0 0 1px #000;"></div>`,
  iconSize: [10, 10], iconAnchor: [5, 5]
});

// Search result pin
const pinIcon = new L.DivIcon({
  className: '',
  html: `<div style="width:14px;height:14px;background:#EF4444;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:2px solid #fff;box-shadow:0 2px 8px rgba(239,68,68,0.6);"></div>`,
  iconSize: [14, 14], iconAnchor: [7, 14]
});

// ─── Fly-to controller (must be inside MapContainer) ────────────────────────
function MapController({ target }) {
  const map = useMap();
  useEffect(() => {
    if (target) {
      map.flyTo([target.lat, target.lon], 14, { duration: 1.8, easeLinearity: 0.25 });
    }
  }, [target, map]);
  return null;
}

// ─── Search Bar Component ───────────────────────────────────────────────────
function LocationSearch({ onSelect }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const debounceRef = useRef(null);
  const inputRef = useRef(null);

  const search = useCallback(async (q) => {
    if (!q.trim() || q.length < 3) { setResults([]); return; }
    setLoading(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&limit=6&addressdetails=1`,
        { headers: { 'Accept-Language': 'en' } }
      );
      const data = await res.json();
      setResults(data);
      setOpen(true);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => search(val), 400);
  };

  const handleSelect = (item) => {
    setQuery(item.display_name.split(',').slice(0, 2).join(','));
    setResults([]);
    setOpen(false);
    onSelect(item);
  };

  const clear = () => { setQuery(''); setResults([]); setOpen(false); };

  return (
    <div className="relative w-full max-w-[360px]">
      {/* Input */}
      <div className="flex items-center gap-2 bg-black/70 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
        {loading
          ? <Loader2 className="w-4 h-4 text-gray-500 animate-spin flex-shrink-0" />
          : <Search className="w-4 h-4 text-gray-500 flex-shrink-0" />}
        <input
          ref={inputRef}
          value={query}
          onChange={handleChange}
          onFocus={() => results.length > 0 && setOpen(true)}
          placeholder="Search city or location..."
          className="flex-1 bg-transparent text-[13px] text-white placeholder-gray-600 outline-none min-w-0"
        />
        {query && (
          <button onClick={clear} className="flex-shrink-0">
            <X className="w-3.5 h-3.5 text-gray-600 hover:text-white transition-colors" />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {open && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-black/90 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-[0_16px_48px_rgba(0,0,0,0.8)] z-50">
          {results.map((item, i) => {
            const name = item.display_name.split(',');
            const primary = name.slice(0, 2).join(', ');
            const secondary = name.slice(2, 4).join(', ');
            return (
              <button
                key={i}
                onClick={() => handleSelect(item)}
                className="w-full flex items-start gap-3 px-4 py-3 hover:bg-white/5 transition-colors border-b border-white/5 last:border-b-0 text-left"
              >
                <MapPin className="w-3.5 h-3.5 text-gray-600 mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[13px] text-white font-medium truncate">{primary}</p>
                  <p className="text-[11px] text-gray-600 truncate">{secondary}</p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Main Dashboard ─────────────────────────────────────────────────────────
const Dashboard = () => {
  const [weatherData, setWeatherData] = useState({ temp: '--', aqi: '--' });
  const [loading, setLoading] = useState(true);
  const [mapTarget, setMapTarget] = useState(null);
  const [searchPin, setSearchPin] = useState(null);
  const CITY_CENTER = [40.7128, -74.0060];

  const [buses, setBuses] = useState(
    Array.from({ length: 8 }).map((_, i) => ({
      id: `T-${100 + i}`,
      pos: [40.7128 + (Math.random() - 0.5) * 0.04, -74.0060 + (Math.random() - 0.5) * 0.04],
      route: ['Express', 'Local', 'Shuttle'][Math.floor(Math.random() * 3)]
    }))
  );

  useEffect(() => {
    const fetchMeteo = async () => {
      try {
        const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.0060&current=temperature_2m&hourly=pm10,pm2_5');
        const data = await res.json();
        setWeatherData({ temp: data.current.temperature_2m, aqi: data.hourly.pm2_5[0] || '12' });
      } catch {}
      setLoading(false);
    };
    fetchMeteo();

    const interval = setInterval(() => {
      setBuses(prev => prev.map(b => ({
        ...b, pos: [b.pos[0] + (Math.random() - 0.5) * 0.0006, b.pos[1] + (Math.random() - 0.5) * 0.0006]
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleLocationSelect = (item) => {
    const target = { lat: parseFloat(item.lat), lon: parseFloat(item.lon), name: item.display_name };
    setMapTarget(target);
    setSearchPin(target);
  };

  return (
    <div className="w-full h-[calc(100vh-48px)] relative font-sans text-white overflow-hidden animate-in rounded-xl border border-white/10 bg-[#050505]">

      {/* Map Layer */}
      <div className="absolute inset-0 z-0 bg-black pointer-events-auto opacity-75">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] z-10 pointer-events-none" />
        <MapContainer center={CITY_CENTER} zoom={14} className="w-full h-full" zoomControl={false} attributionControl={false}>
          <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
          <MapController target={mapTarget} />
          {buses.map(bus => <Marker key={bus.id} position={bus.pos} icon={busIcon} />)}
          {searchPin && (
            <Marker position={[searchPin.lat, searchPin.lon]} icon={pinIcon}>
              <Popup className="custom-popup">
                <div className="bg-black border border-white/10 text-white text-[12px] px-3 py-2 rounded-lg">
                  {searchPin.name.split(',').slice(0, 3).join(', ')}
                </div>
              </Popup>
            </Marker>
          )}
        </MapContainer>
        <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />
      </div>

      {/* HUD Layer */}
      <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between p-4 lg:p-6">

        {/* ── Top Row ── */}
        <div className="flex justify-between items-start w-full gap-4">

          {/* Top Left */}
          <div className="flex flex-col gap-3 pointer-events-auto w-[280px]">
            {/* Urban Ops Card */}
            <div className="bg-black/70 backdrop-blur-xl border border-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <ShieldAlert className="w-4 h-4 text-city-red animate-pulse" />
                <h1 className="text-[11px] font-bold tracking-widest uppercase text-white">Urban Ops</h1>
                <span className="ml-auto text-[9px] font-bold text-city-red border border-city-red/30 px-1.5 py-0.5 rounded">BETA-2</span>
              </div>
              <div className="space-y-1.5">
                {[['Security Level', 'BETA-2'], ['Active Units', '1,402'], ['Zones Monitored', '14']].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-[11px]">
                    <span className="text-gray-500">{k}</span>
                    <span className="text-white font-mono font-medium">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Network Uplink */}
            <div className="bg-black/70 backdrop-blur-xl border border-white/10 rounded-xl p-4">
              <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest mb-3">Network Uplink</p>
              <div className="flex items-center gap-3">
                <Wifi className="w-7 h-7 text-white" />
                <div>
                  <p className="text-xl font-bold font-mono">99.9%</p>
                  <p className="text-[9px] text-city-green border border-city-green/30 bg-city-green/10 px-1.5 inline-block rounded">SECURE</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── Top Center: Search Bar ── */}
          <div className="flex-1 flex justify-center items-start pointer-events-auto">
            <LocationSearch onSelect={handleLocationSelect} />
          </div>

          {/* Top Right */}
          <div className="flex flex-col gap-3 pointer-events-auto w-[280px] items-end">
            {/* Weather */}
            <div className="bg-black/70 backdrop-blur-xl border border-white/10 rounded-xl flex divide-x divide-white/5">
              {[
                { label: 'Thermal', value: loading ? '--' : `${weatherData.temp}°C` },
                { label: 'Air Qual', value: loading ? '--' : `${weatherData.aqi}` },
              ].map(({ label, value }) => (
                <div key={label} className="px-4 py-3 flex flex-col items-end">
                  <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest mb-1">{label}</p>
                  <p className="text-base font-bold font-mono text-white">{value}</p>
                </div>
              ))}
            </div>

            {/* Camera Feed Mockup */}
            <div className="bg-black/70 backdrop-blur-xl border border-white/10 rounded-xl p-1.5">
              <div className="w-[200px] h-20 bg-black/80 rounded-lg border border-white/5 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:12px_12px]" />
                <Crosshair className="w-5 h-5 text-white/10" />
                <p className="text-[8px] font-mono text-white/30 absolute bottom-1.5 left-2">CAM_04 // SECTOR_A</p>
                <div className="w-1.5 h-1.5 rounded-full bg-city-red absolute top-2 right-2 animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom Row ── */}
        <div className="flex justify-between items-end w-full pointer-events-auto gap-4">

          {/* Mainframe Load */}
          <div className="bg-black/70 backdrop-blur-xl border border-white/10 p-5 rounded-xl w-full max-w-[440px]">
            <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-white" />
                <p className="text-[11px] font-bold text-white uppercase tracking-widest">Mainframe Load</p>
              </div>
              <span className="text-[10px] bg-white text-black font-bold px-2 py-0.5 rounded-md">NOMINAL</span>
            </div>
            <div className="flex gap-6 mb-4">
              {[['Core_1', 42, '#FFFFFF'], ['Core_2', 88, '#F59E0B']].map(([label, pct, color]) => (
                <div key={label} className="flex-1">
                  <div className="flex justify-between text-[10px] mb-1.5">
                    <span className="text-gray-500 uppercase">{label}</span>
                    <span className="font-mono" style={{ color }}>{pct}%</span>
                  </div>
                  <div className="h-px bg-[#111]">
                    <div className="h-full" style={{ width: `${pct}%`, background: color }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="h-16 w-full border border-white/5 rounded-lg overflow-hidden bg-black/40 relative">
              <svg viewBox="0 0 100 50" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                <path d="M0 45 L10 30 L20 40 L30 10 L40 25 L50 15 L60 30 L70 8 L80 22 L90 38 L100 15 L100 50 L0 50 Z" fill="rgba(255,255,255,0.04)" />
                <path d="M0 45 L10 30 L20 40 L30 10 L40 25 L50 15 L60 30 L70 8 L80 22 L90 38 L100 15" fill="none" stroke="#fff" strokeWidth="1" />
              </svg>
            </div>
          </div>

          {/* Micro controls */}
          <div className="flex flex-col gap-2">
            {[
              { icon: MapIcon, action: () => setMapTarget({ lat: CITY_CENTER[0], lon: CITY_CENTER[1] }) },
              { icon: RotateCcw, action: () => { setSearchPin(null); setMapTarget({ lat: CITY_CENTER[0], lon: CITY_CENTER[1] }); } },
            ].map(({ icon: Icon, action }, i) => (
              <button key={i} onClick={action} className="w-10 h-10 bg-black/70 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors">
                <Icon className="w-4 h-4 text-gray-400" />
              </button>
            ))}
          </div>

          {/* Target Tracking */}
          <div className="bg-black/70 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden w-[300px]">
            <div className="bg-white/5 px-4 py-2.5 border-b border-white/5">
              <p className="text-[10px] font-bold text-white uppercase tracking-widest">Target Tracking</p>
            </div>
            <div className="flex flex-col divide-y divide-white/5 max-h-[140px] overflow-y-auto no-scrollbar">
              {buses.slice(0, 4).map((bus, i) => (
                <div key={i} className="flex justify-between items-center px-4 py-3 hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    <p className="text-[12px] font-mono text-white">{bus.id}</p>
                  </div>
                  <p className="text-[10px] text-gray-600 uppercase tracking-widest">{bus.route}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;