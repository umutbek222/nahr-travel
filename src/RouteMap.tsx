import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { PLACES, routeLine, type DayMark, type Leg, type PlaceId } from './routes';

interface RouteMapProps {
  stops: PlaceId[];
  marks: DayMark[];
  activeDay: number | null;
  activeStops: PlaceId[] | null;
  activeLegs: Leg[];
  kmUnit: string;
  lang: 'ar' | 'en' | 'ru';
  mapLabel: string;
  satelliteLabel: string;
}

// Google Maps tiles (road map and satellite with labels), in the page language.
const googleUrl = (layer: 'm' | 'y', lang: string) =>
  `https://www.google.com/maps/vt?lyrs=${layer}&hl=${lang}&x={x}&y={y}&z={z}`;
const GOOGLE_ATTR = 'Map data &copy; Google';

function markerIcon(label: string, active: boolean, dimmed: boolean) {
  const bg = active ? '#D4AF37' : '#123E63';
  const fg = active ? '#0B2536' : '#FFFFFF';
  const size = (active ? 34 : 28) + Math.max(0, label.length - 2) * 5;
  return L.divIcon({
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    html: `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:${bg};color:${fg};border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;font:700 ${active ? 14 : 12}px/1 'Plus Jakarta Sans',sans-serif;opacity:${dimmed ? 0.55 : 1}">${label}</div>`,
  });
}

export default function RouteMap({
  stops,
  marks,
  activeDay,
  activeStops,
  activeLegs,
  kmUnit,
  lang,
  mapLabel,
  satelliteLabel,
}: RouteMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layersRef = useRef<{ street: L.TileLayer; sat: L.TileLayer } | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const fitRef = useRef<(() => void) | null>(null);
  const [mode, setMode] = useState<'street' | 'sat'>('street');

  // Create the map once.
  useEffect(() => {
    if (!containerRef.current) return;
    const map = L.map(containerRef.current, { scrollWheelZoom: false, zoomControl: true, zoomSnap: 0.25 });
    const street = L.tileLayer(googleUrl('m', lang), { maxZoom: 18, attribution: GOOGLE_ATTR });
    const sat = L.tileLayer(googleUrl('y', lang), { maxZoom: 18, attribution: GOOGLE_ATTR });
    street.addTo(map);
    layersRef.current = { street, sat };
    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Keep the map sized to its box (it is created inside an opening dialog).
  useEffect(() => {
    const el = containerRef.current;
    const map = mapRef.current;
    if (!el || !map) return;
    const ro = new ResizeObserver(() => {
      map.invalidateSize();
      fitRef.current?.();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Switch between map and satellite.
  useEffect(() => {
    const map = mapRef.current;
    const layers = layersRef.current;
    if (!map || !layers) return;
    const [on, off] = mode === 'street' ? [layers.street, layers.sat] : [layers.sat, layers.street];
    if (map.hasLayer(off)) map.removeLayer(off);
    if (!map.hasLayer(on)) on.addTo(map);
  }, [mode]);

  // Draw route and markers; zoom to the selected day.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markersRef.current?.remove();
    const group = L.layerGroup().addTo(map);
    markersRef.current = group;

    const line = routeLine(stops);
    L.polyline(line, { color: '#FFFFFF', weight: 7, opacity: 0.85 }).addTo(group);
    L.polyline(line, { color: '#123E63', weight: 3.5, dashArray: '8 7' }).addTo(group);

    // Small dots for stops that are not a day's main place (airport, Bishkek base).
    Array.from(new Set(stops))
      .filter((id) => !marks.some((m) => m.place === id))
      .forEach((id) => {
        const place = PLACES[id];
        L.marker([place.lat, place.lng], {
          icon: L.divIcon({
            className: '',
            iconSize: [14, 14],
            iconAnchor: [7, 7],
            html: '<div style="width:14px;height:14px;border-radius:9999px;background:#fff;border:3px solid #123E63;box-shadow:0 1px 4px rgba(0,0,0,.35)"></div>',
          }),
          title: place.name[lang],
        })
          .bindTooltip(place.name[lang], { direction: 'top', offset: [0, -8] })
          .addTo(group);
      });

    // One numbered pin per day.
    marks.forEach((m) => {
      const place = PLACES[m.place];
      const label = m.days.join(',');
      const active = activeDay !== null && m.days.includes(activeDay);
      const dimmed = activeDay !== null && !active;
      L.marker([place.lat, place.lng], {
        icon: markerIcon(label, active, dimmed),
        zIndexOffset: active ? 1000 : 500,
        title: place.name[lang],
      })
        .bindTooltip(`${label}. ${place.name[lang]}`, {
          direction: 'top',
          offset: [0, -14],
          permanent: active,
        })
        .addTo(group);
    });

    // Distance labels for the selected day's legs, placed in the middle of each leg.
    activeLegs.forEach((leg) => {
      const pts = routeLine([leg.from, leg.to]);
      let mid: [number, number];
      if (pts.length % 2 === 1) {
        mid = pts[(pts.length - 1) / 2];
      } else {
        const a = pts[pts.length / 2 - 1];
        const b = pts[pts.length / 2];
        mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      }
      L.marker(mid, {
        interactive: false,
        icon: L.divIcon({
          className: '',
          iconSize: [72, 24],
          iconAnchor: [36, 12],
          html: `<div style="display:flex;justify-content:center"><span style="background:#0B2536;color:#fff;border:2px solid #D4AF37;border-radius:9999px;padding:2px 8px;font:700 11px/1.4 'Plus Jakarta Sans',sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)">≈${leg.km} ${kmUnit}</span></div>`,
        }),
      }).addTo(group);
    });

    const focus =
      activeStops && activeStops.length
        ? Array.from(new Set([...activeLegs.map((l) => l.from), ...activeStops]))
        : stops;
    const bounds = L.latLngBounds(focus.map((id) => [PLACES[id].lat, PLACES[id].lng] as [number, number]));
    const fit = () => {
      if (focus.length === 1) {
        map.setView(bounds.getCenter(), 10, { animate: false });
      } else {
        map.fitBounds(bounds, { padding: [70, 70], maxZoom: 10, animate: false });
      }
    };
    fitRef.current = fit;
    fit();
  }, [stops, marks, activeDay, activeStops, activeLegs, kmUnit, lang]);

  return (
    <div dir="ltr" className="relative w-full h-full">
      <div ref={containerRef} className="absolute inset-0 z-0" />
      <div className="absolute top-3 right-3 z-[500] inline-flex rounded-lg bg-white/95 p-1 shadow-md text-xs font-semibold">
        {(
          [
            ['street', mapLabel],
            ['sat', satelliteLabel],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            className={`px-3 py-1.5 rounded-md transition-colors ${
              mode === id ? 'bg-[#123E63] text-white' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
