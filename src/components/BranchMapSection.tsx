import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import type LType from 'leaflet';
import { ExternalLink, Layers, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BRANCHES, BRANCH_GEO, BUSINESS } from '../data/business';
import ProtectedEmailLink from './ProtectedEmailLink';
import ErrorBoundary from './ErrorBoundary';

type BranchId = 'nalasopara' | 'vasai' | 'virar' | 'naigaon';
type MapViewMode = 'all' | BranchId;

interface BranchMapSectionProps {
  initialBranchId?: BranchId;
  singleBranchOnly?: boolean;
  onNavigate?: (url: string) => void;
}

const LazyGoogleMapsBranchView = lazy(() => import('./GoogleMapsBranchView'));

const BRANCH_ORDER: BranchId[] = ['nalasopara', 'vasai', 'virar', 'naigaon'];
let googleMapsSessionFailed = false;

function isPlausibleMapsBrowserKey(key: string): boolean {
  return /^AIza[0-9A-Za-z_-]{30,}$/.test(key);
}

function buildMapDirectionsHref(branchId: BranchId): string {
  const b = BRANCHES[branchId];
  return (
    b.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${BUSINESS.brandName} ${b.address}`)}`
  );
}

function createPopupDomElement(branchId: BranchId): HTMLElement {
  const branch = BRANCHES[branchId];
  const wrapper = document.createElement('div');
  wrapper.className = 'space-y-1.5 text-xs text-slate-700 min-w-[200px]';

  const title = document.createElement('p');
  title.className = 'font-bold text-slate-900 text-sm';
  title.textContent = branch.name;
  wrapper.appendChild(title);

  const addr = document.createElement('p');
  addr.className = 'leading-snug text-slate-600';
  addr.textContent = branch.address;
  wrapper.appendChild(addr);

  const phoneLink = document.createElement('a');
  phoneLink.href = `tel:${branch.phoneDigits}`;
  phoneLink.className = 'block font-semibold text-teal-700 hover:underline';
  phoneLink.textContent = branch.phone;
  wrapper.appendChild(phoneLink);

  const mapsLink = document.createElement('a');
  mapsLink.href = buildMapDirectionsHref(branchId);
  mapsLink.target = '_blank';
  mapsLink.rel = 'noopener noreferrer';
  mapsLink.className = 'inline-block font-semibold text-slate-900 underline pt-0.5';
  mapsLink.textContent = 'Open in Google Maps';
  wrapper.appendChild(mapsLink);

  return wrapper;
}

export default function BranchMapSection({
  initialBranchId = 'nalasopara',
  singleBranchOnly = false,
  onNavigate,
}: BranchMapSectionProps) {
  const [selectedBranchId, setSelectedBranchId] = useState<BranchId>(initialBranchId);
  const [viewMode, setViewMode] = useState<MapViewMode>(singleBranchOnly ? initialBranchId : 'all');
  const [mapsFailed, setMapsFailed] = useState<boolean>(googleMapsSessionFailed);
  const rawApiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';
  const canUseGoogleMaps = !mapsFailed && isPlausibleMapsBrowserKey(rawApiKey);

  useEffect(() => {
    setSelectedBranchId(initialBranchId);
    setViewMode(singleBranchOnly ? initialBranchId : 'all');
  }, [initialBranchId, singleBranchOnly]);

  useEffect(() => {
    if (typeof window === 'undefined' || !canUseGoogleMaps) return;
    const w = window as Window & { gm_authFailure?: () => void };
    const prevHandler = w.gm_authFailure;
    w.gm_authFailure = () => {
      googleMapsSessionFailed = true;
      setMapsFailed(true);
      if (typeof prevHandler === 'function') prevHandler();
    };
    return () => {
      w.gm_authFailure = prevHandler;
    };
  }, [canUseGoogleMaps]);

  const activeBranch = BRANCHES[selectedBranchId];

  const handleSelectBranch = (bId: BranchId, focusBranch = true) => {
    setSelectedBranchId(bId);
    if (focusBranch) {
      setViewMode(bId);
    }
  };

  const leafletFallback = (
    <InstantMultiBranchLeafletMap
      selectedBranchId={selectedBranchId}
      viewMode={viewMode}
      singleBranchOnly={singleBranchOnly}
      onSelectBranch={(bId) => handleSelectBranch(bId, false)}
    />
  );

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-col gap-4 border-b border-slate-200 bg-slate-50/70 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-800">
            <MapPin className="h-3.5 w-3.5" />
            <span>
              {singleBranchOnly
                ? `${activeBranch.name} Location Map`
                : 'All 4 Branches Marked on One Map · Vasai-Virar Corridor'}
            </span>
          </p>
          <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
            {singleBranchOnly
              ? `Find ${activeBranch.name} on Map`
              : 'Find Our Nalasopara, Vasai, Virar & Naigaon Branches on Map'}
          </h3>
        </div>

        {!singleBranchOnly && (
          <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-200/70 p-1">
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'all'
                  ? 'bg-teal-700 text-white shadow-sm'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              All 4 Branches
            </button>
            {BRANCH_ORDER.map((bId, idx) => {
              const b = BRANCHES[bId];
              const isSelected = viewMode === bId;
              return (
                <button
                  key={bId}
                  type="button"
                  onClick={() => handleSelectBranch(bId, true)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {idx + 1}. {b.shortName}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Map Canvas */}
        <div className="flex flex-col border-b border-slate-200 bg-slate-100 lg:col-span-8 lg:border-r lg:border-b-0">
          {canUseGoogleMaps ? (
            <ErrorBoundary fallback={leafletFallback}>
              <Suspense fallback={leafletFallback}>
                <LazyGoogleMapsBranchView
                  apiKey={rawApiKey}
                  selectedBranchId={selectedBranchId}
                  viewMode={viewMode}
                  singleBranchOnly={singleBranchOnly}
                  onSelectBranch={(bId) => handleSelectBranch(bId, true)}
                  onAuthError={() => {
                    googleMapsSessionFailed = true;
                    setMapsFailed(true);
                  }}
                  fallback={leafletFallback}
                />
              </Suspense>
            </ErrorBoundary>
          ) : (
            leafletFallback
          )}

          {!singleBranchOnly && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                {BRANCH_ORDER.map((bId, idx) => {
                  const b = BRANCHES[bId];
                  const isActive = selectedBranchId === bId;
                  return (
                    <button
                      key={bId}
                      type="button"
                      onClick={() => handleSelectBranch(bId, true)}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-medium transition-colors ${
                        isActive
                          ? 'border-teal-700 bg-teal-50 text-teal-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`inline-flex h-4 w-4 items-center justify-center rounded-sm text-[10px] font-bold ${
                          isActive ? 'bg-teal-700 text-white' : 'bg-slate-800 text-white'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span>{b.shortName}</span>
                    </button>
                  );
                })}
              </div>
              {viewMode !== 'all' && (
                <button
                  type="button"
                  onClick={() => setViewMode('all')}
                  className="font-semibold text-teal-700 hover:underline whitespace-nowrap"
                >
                  Show all 4 markers
                </button>
              )}
            </div>
          )}
        </div>

        {/* Active Branch Details Card */}
        <div className="flex flex-col justify-between p-6 lg:col-span-4 space-y-5">
          <div className="space-y-3">
            <div>
              <p className="text-xs font-medium text-teal-800">
                Sole Owner: {BUSINESS.ownerName}
              </p>
              <h4 className="mt-0.5 font-display text-xl font-bold text-slate-900">
                {activeBranch.name}
              </h4>
            </div>

            <div className="space-y-2.5 text-xs leading-relaxed text-slate-600">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                <span>{activeBranch.address}</span>
              </div>
              <div className="flex items-center gap-2 tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-teal-700" />
                <a
                  href={`tel:${activeBranch.phoneDigits}`}
                  className="font-semibold text-slate-900 hover:text-teal-700"
                >
                  {activeBranch.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-teal-700" />
                <ProtectedEmailLink className="font-medium text-slate-800 hover:text-teal-700" />
              </div>
            </div>

            <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
              <strong className="text-slate-800">Hours:</strong> {activeBranch.hours}
              <br />
              <strong className="text-slate-800">Covers:</strong> {activeBranch.coverageSummary}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <a
              href={buildMapDirectionsHref(selectedBranchId)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Navigation className="h-3.5 w-3.5" />
              Get Directions on Google Maps
              <ExternalLink className="h-3 w-3 opacity-80" />
            </a>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${activeBranch.phoneDigits}`}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Branch
              </a>
              <a
                href={activeBranch.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-3.5 w-3.5 text-teal-700" />
                WhatsApp
              </a>
            </div>

            {onNavigate && !singleBranchOnly && (
              <a
                href={`/branches/${activeBranch.id}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/branches/${activeBranch.id}/`);
                }}
                className="text-center text-xs font-semibold text-teal-700 hover:underline pt-1"
              >
                View full {activeBranch.name} details →
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function InstantMultiBranchLeafletMap({
  selectedBranchId,
  viewMode,
  singleBranchOnly,
  onSelectBranch,
}: {
  selectedBranchId: BranchId;
  viewMode: MapViewMode;
  singleBranchOnly: boolean;
  onSelectBranch: (id: BranchId) => void;
}) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const leafletRef = useRef<typeof LType | null>(null);
  const mapInstanceRef = useRef<LType.Map | null>(null);
  const markersRef = useRef<Partial<Record<BranchId, LType.Marker>>>({});
  const onSelectBranchRef = useRef(onSelectBranch);
  onSelectBranchRef.current = onSelectBranch;

  const [inView, setInView] = useState<boolean>(false);
  const [mapReady, setMapReady] = useState<boolean>(false);

  const visibleBranchIds = useMemo(
    () => (singleBranchOnly ? [selectedBranchId] : BRANCH_ORDER),
    [singleBranchOnly, selectedBranchId]
  );

  // Trigger Leaflet load ahead of scroll so street tiles are already ready in view
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '900px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const container = mapContainerRef.current;
    if (!container) return;

    let cancelled = false;

    const renderMap = async () => {
      try {
        if (!leafletRef.current) {
          const [mod] = await Promise.all([
            import('leaflet'),
            import('leaflet/dist/leaflet.css'),
          ]);
          leafletRef.current = mod.default;
        }
      } catch {
        return;
      }
      if (cancelled) return;
      const L = leafletRef.current;
      if (!L) return;

      if (!mapInstanceRef.current) {
        const firstGeo = BRANCH_GEO[visibleBranchIds[0]];
        const map = L.map(container, {
          center: [firstGeo.latitude, firstGeo.longitude],
          zoom: 12,
          scrollWheelZoom: false,
          preferCanvas: true,
        });

        const primaryTiles = L.tileLayer(
          'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
          {
            attribution: 'Map &copy; Esri, DeLorme, NAVTEQ',
            maxZoom: 18,
            keepBuffer: 2,
          }
        );

        let fallbackAdded = false;
        primaryTiles.on('tileerror', () => {
          if (!fallbackAdded && mapInstanceRef.current) {
            fallbackAdded = true;
            L.tileLayer(
              'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
              {
                attribution: 'Map &copy; Esri',
                maxZoom: 18,
              }
            ).addTo(mapInstanceRef.current);
          }
        });

        primaryTiles.addTo(map);
        mapInstanceRef.current = map;
      }

      const map = mapInstanceRef.current;

      visibleBranchIds.forEach((id) => {
        const geo = BRANCH_GEO[id];
        const idx = BRANCH_ORDER.indexOf(id) + 1;
        const branch = BRANCHES[id];
        const isSelected = selectedBranchId === id;

        const icon = L.divIcon({
          className: 'bg-transparent border-0',
          iconSize: [120, 44],
          iconAnchor: [60, 40],
          popupAnchor: [0, -38],
          html: `<div class="flex flex-col items-center"><div class="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-bold shadow-md whitespace-nowrap ${
            isSelected
              ? 'border-teal-700 bg-teal-700 text-white'
              : 'border-slate-300 bg-white text-slate-900'
          }"><span class="inline-flex h-3.5 w-3.5 items-center justify-center rounded-sm text-[9px] font-bold ${
            isSelected ? 'bg-white text-teal-800' : 'bg-red-600 text-white'
          }">${idx}</span><span>${branch.shortName}</span></div><span class="mt-0.5 h-3 w-3 rounded-full border-2 border-white shadow ${
            isSelected ? 'bg-teal-700' : 'bg-red-600'
          }"></span></div>`,
        });

        const existingMarker = markersRef.current[id];
        if (existingMarker) {
          existingMarker.setLatLng([geo.latitude, geo.longitude]);
          existingMarker.setIcon(icon);
        } else {
          const marker = L.marker([geo.latitude, geo.longitude], { icon })
            .addTo(map)
            .bindPopup(() => createPopupDomElement(id), { maxWidth: 240 });

          marker.on('click', () => {
            onSelectBranchRef.current(id);
          });

          markersRef.current[id] = marker;
        }
      });

      (Object.keys(markersRef.current) as BranchId[]).forEach((existingId) => {
        if (!visibleBranchIds.includes(existingId)) {
          markersRef.current[existingId]?.remove();
          delete markersRef.current[existingId];
        }
      });

      if (viewMode === 'all' && visibleBranchIds.length > 1) {
        map.closePopup();
        const bounds = L.latLngBounds(
          visibleBranchIds.map((id) => [BRANCH_GEO[id].latitude, BRANCH_GEO[id].longitude])
        );
        map.fitBounds(bounds, { padding: [52, 52], maxZoom: 13, animate: false });
      } else {
        const targetId = viewMode === 'all' ? selectedBranchId : viewMode;
        const targetGeo = BRANCH_GEO[targetId];
        map.setView([targetGeo.latitude, targetGeo.longitude], 14, { animate: false });
        const targetMarker = markersRef.current[targetId];
        if (targetMarker && viewMode !== 'all') {
          targetMarker.openPopup();
        }
      }

      setMapReady(true);
      requestAnimationFrame(() => {
        if (!cancelled && mapInstanceRef.current === map) {
          try {
            map.invalidateSize({ animate: false });
          } catch {
            // ignore detached container race
          }
        }
      });
    };

    renderMap();

    const containerEl = mapContainerRef.current;
    let ro: ResizeObserver | null = null;
    if (containerEl && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        try {
          mapInstanceRef.current?.invalidateSize({ animate: false });
        } catch {
          // ignore resize during teardown
        }
      });
      ro.observe(containerEl);
    }

    return () => {
      cancelled = true;
      ro?.disconnect();
    };
  }, [inView, visibleBranchIds, selectedBranchId, viewMode]);

  useEffect(() => {
    return () => {
      const instance = mapInstanceRef.current;
      mapInstanceRef.current = null;
      markersRef.current = {};
      if (instance) {
        try {
          instance.stop();
          instance.remove();
        } catch {
          // ignore cleanup race
        }
      }
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative h-[400px] w-full bg-slate-100 sm:h-[460px]">
      {!mapReady && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-slate-100 px-4 text-center">
          <MapPin className="h-6 w-6 text-teal-700" />
          <p className="text-xs font-semibold text-slate-800">
            Interactive Vasai-Virar Branch Map (Nalasopara · Vasai · Virar · Naigaon)
          </p>
          <p className="text-[11px] text-slate-500">
            Initializing fast CDN map tiles...
          </p>
        </div>
      )}
      <div ref={mapContainerRef} className="z-0 h-full w-full" />
    </div>
  );
}
