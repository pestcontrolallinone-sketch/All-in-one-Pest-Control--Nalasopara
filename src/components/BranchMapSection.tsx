import { useEffect, useMemo, useRef, useState } from 'react';
import type LType from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, Layers, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BRANCHES, BUSINESS } from '../data/business';

type BranchId = 'nalasopara' | 'vasai' | 'virar' | 'naigaon';
type MapViewMode = 'all' | BranchId;

interface BranchMapSectionProps {
  initialBranchId?: BranchId;
  singleBranchOnly?: boolean;
  onNavigate?: (url: string) => void;
}

interface ResolvedPlaceLocation {
  lat: number;
  lng: number;
  formattedAddress?: string;
  googleMapsURI?: string;
}

const BRANCH_ORDER: BranchId[] = ['nalasopara', 'vasai', 'virar', 'naigaon'];

interface GeoQuerySpec {
  q: string;
  bbox: string;
}

const BRANCH_GEOCODE_QUERIES: Record<BranchId, GeoQuerySpec[]> = {
  nalasopara: [
    { q: 'Alkapuri Nalasopara', bbox: '72.80,19.40,72.85,19.43' },
    { q: 'Yashwant Nalasopara East', bbox: '72.80,19.40,72.85,19.43' },
  ],
  vasai: [
    { q: 'Vartak College Vasai', bbox: '72.81,19.37,72.85,19.40' },
    { q: 'Navghar Manikpur Vasai', bbox: '72.81,19.37,72.85,19.40' },
  ],
  virar: [
    { q: 'Jivdani Road Virar East', bbox: '72.81,19.45,72.85,19.48' },
    { q: 'Virar East Station', bbox: '72.80,19.45,72.84,19.47' },
  ],
  naigaon: [
    { q: 'Naigaon Station East', bbox: '72.83,19.34,72.87,19.36' },
    { q: 'Umela Naigaon', bbox: '72.83,19.34,72.87,19.36' },
  ],
};

const sessionGeocodeCache: Partial<Record<BranchId, ResolvedPlaceLocation>> = {};

function buildMapDirectionsHref(branchId: BranchId, resolvedUri?: string): string {
  const b = BRANCHES[branchId];
  return (
    resolvedUri ||
    b.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${BUSINESS.brandName} ${b.address}`)}`
  );
}

function buildKeylessEmbedUrl(branchId: BranchId): string {
  const b = BRANCHES[branchId];
  const query = `${BUSINESS.brandName}, ${b.address}`;
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=m&z=15&ie=UTF8&iwloc=&output=embed`;
}

async function geocodeBranchViaPhoton(branchId: BranchId): Promise<ResolvedPlaceLocation | null> {
  if (sessionGeocodeCache[branchId]) {
    return sessionGeocodeCache[branchId] ?? null;
  }

  const queries = BRANCH_GEOCODE_QUERIES[branchId];
  for (const spec of queries) {
    try {
      const response = await fetch(
        `https://photon.komoot.io/api/?q=${encodeURIComponent(spec.q)}&bbox=${spec.bbox}&limit=1`
      );
      if (!response.ok) continue;
      const data = (await response.json()) as {
        features?: Array<{
          geometry?: { coordinates?: [number, number] };
          properties?: { name?: string; city?: string };
        }>;
      };
      const coords = data.features?.[0]?.geometry?.coordinates;
      if (coords && coords.length === 2) {
        const [lng, lat] = coords;
        if (Number.isFinite(lat) && Number.isFinite(lng)) {
          const resolved: ResolvedPlaceLocation = {
            lat,
            lng,
            formattedAddress: BRANCHES[branchId].address,
          };
          sessionGeocodeCache[branchId] = resolved;
          return resolved;
        }
      }
    } catch {
      // Try next query
    }
  }

  return null;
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
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';

  useEffect(() => {
    setSelectedBranchId(initialBranchId);
    setViewMode(singleBranchOnly ? initialBranchId : 'all');
  }, [initialBranchId, singleBranchOnly]);

  const activeBranch = BRANCHES[selectedBranchId];

  const handleSelectBranch = (bId: BranchId, focusBranch = true) => {
    setSelectedBranchId(bId);
    if (focusBranch) {
      setViewMode(bId);
    }
  };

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
          {apiKey ? (
            <GoogleMapsApiContainer
              apiKey={apiKey}
              selectedBranchId={selectedBranchId}
              viewMode={viewMode}
              singleBranchOnly={singleBranchOnly}
              onSelectBranch={(bId) => handleSelectBranch(bId, true)}
            />
          ) : (
            <KeylessMultiBranchLeafletMap
              selectedBranchId={selectedBranchId}
              viewMode={viewMode}
              singleBranchOnly={singleBranchOnly}
              onSelectBranch={(bId) => handleSelectBranch(bId, false)}
            />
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
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="font-medium text-slate-800 hover:text-teal-700"
                >
                  {BUSINESS.email}
                </a>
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

function KeylessBranchMapFrame({ branchId }: { branchId: BranchId }) {
  const b = BRANCHES[branchId];
  return (
    <div className="relative h-[360px] w-full sm:h-[420px]">
      <iframe
        key={branchId}
        title={`${b.name} Location on Google Maps`}
        src={buildKeylessEmbedUrl(branchId)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full w-full border-0"
        allowFullScreen
      />
    </div>
  );
}

function KeylessMultiBranchLeafletMap({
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
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const leafletRef = useRef<typeof LType | null>(null);
  const mapInstanceRef = useRef<LType.Map | null>(null);
  const markersRef = useRef<Partial<Record<BranchId, LType.Marker>>>({});
  const onSelectBranchRef = useRef(onSelectBranch);
  onSelectBranchRef.current = onSelectBranch;

  const [resolvedMap, setResolvedMap] = useState<Partial<Record<BranchId, ResolvedPlaceLocation>>>(
    () => ({ ...sessionGeocodeCache })
  );
  const [loading, setLoading] = useState<boolean>(true);
  const [fallbackMode, setFallbackMode] = useState<boolean>(false);

  const visibleBranchIds = useMemo(
    () => (singleBranchOnly ? [selectedBranchId] : BRANCH_ORDER),
    [singleBranchOnly, selectedBranchId]
  );

  useEffect(() => {
    let cancelled = false;
    const missing = visibleBranchIds.filter((id) => !sessionGeocodeCache[id]);

    if (missing.length === 0) {
      setResolvedMap({ ...sessionGeocodeCache });
      setLoading(false);
      return;
    }

    setLoading(true);
    Promise.all(
      visibleBranchIds.map(async (id) => {
        const result = await geocodeBranchViaPhoton(id);
        return { id, result };
      })
    )
      .then((entries) => {
        if (cancelled) return;
        const next: Partial<Record<BranchId, ResolvedPlaceLocation>> = { ...sessionGeocodeCache };
        let count = 0;
        entries.forEach(({ id, result }) => {
          if (result) {
            next[id] = result;
            count += 1;
          }
        });
        setResolvedMap(next);
        setLoading(false);
        if (count === 0) {
          setFallbackMode(true);
        }
      })
      .catch(() => {
        if (cancelled) return;
        setLoading(false);
        setFallbackMode(true);
      });

    return () => {
      cancelled = true;
    };
  }, [visibleBranchIds]);

  const resolvedEntries = useMemo(
    () =>
      visibleBranchIds
        .map((id) => ({ id, coords: resolvedMap[id] }))
        .filter((item): item is { id: BranchId; coords: ResolvedPlaceLocation } => Boolean(item.coords)),
    [visibleBranchIds, resolvedMap]
  );

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || resolvedEntries.length === 0) return;

    let cancelled = false;

    const renderMap = async () => {
      if (!leafletRef.current) {
        const mod = await import('leaflet');
        leafletRef.current = mod.default;
      }
      if (cancelled) return;
      const L = leafletRef.current;

      if (!mapInstanceRef.current) {
        const first = resolvedEntries[0].coords;
        const map = L.map(container, {
          center: [first.lat, first.lng],
          zoom: 12,
          scrollWheelZoom: false,
        });

        L.tileLayer(
          'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
          {
            attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
            maxZoom: 18,
          }
        ).addTo(map);

        mapInstanceRef.current = map;
      }

      const map = mapInstanceRef.current;

      resolvedEntries.forEach(({ id, coords }) => {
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
          existingMarker.setLatLng([coords.lat, coords.lng]);
          existingMarker.setIcon(icon);
        } else {
          const marker = L.marker([coords.lat, coords.lng], { icon })
            .addTo(map)
            .bindPopup(() => createPopupDomElement(id), { maxWidth: 240 });

          marker.on('click', () => {
            onSelectBranchRef.current(id);
          });

          markersRef.current[id] = marker;
        }
      });

      (Object.keys(markersRef.current) as BranchId[]).forEach((existingId) => {
        if (!resolvedEntries.some((e) => e.id === existingId)) {
          markersRef.current[existingId]?.remove();
          delete markersRef.current[existingId];
        }
      });

      if (viewMode === 'all' && resolvedEntries.length > 1) {
        map.closePopup();
        const bounds = L.latLngBounds(resolvedEntries.map((entry) => [entry.coords.lat, entry.coords.lng]));
        map.fitBounds(bounds, { padding: [52, 52], maxZoom: 13 });
      } else {
        const targetId = viewMode === 'all' ? selectedBranchId : viewMode;
        const targetCoords = resolvedMap[targetId] ?? resolvedEntries[0].coords;
        map.setView([targetCoords.lat, targetCoords.lng], 14);
        const targetMarker = markersRef.current[targetId];
        if (targetMarker && viewMode !== 'all') {
          targetMarker.openPopup();
        }
      }
    };

    renderMap();

    return () => {
      cancelled = true;
    };
  }, [resolvedEntries, selectedBranchId, viewMode, resolvedMap]);

  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
      markersRef.current = {};
    };
  }, []);

  if (fallbackMode) {
    return <KeylessBranchMapFrame branchId={selectedBranchId} />;
  }

  return (
    <div className="relative h-[400px] w-full sm:h-[460px]">
      {loading && resolvedEntries.length === 0 && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-100 text-xs font-medium text-slate-600">
          Loading branch locations on map...
        </div>
      )}
      <div ref={mapContainerRef} className="z-0 h-full w-full" />
    </div>
  );
}

function GoogleMapsApiContainer({
  apiKey,
  selectedBranchId,
  viewMode,
  singleBranchOnly,
  onSelectBranch,
}: {
  apiKey: string;
  selectedBranchId: BranchId;
  viewMode: MapViewMode;
  singleBranchOnly: boolean;
  onSelectBranch: (id: BranchId) => void;
}) {
  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['places', 'marker', 'core']}
      language="en"
      region="IN"
    >
      <GoogleMapsApiInner
        selectedBranchId={selectedBranchId}
        viewMode={viewMode}
        singleBranchOnly={singleBranchOnly}
        onSelectBranch={onSelectBranch}
      />
    </APIProvider>
  );
}

function GoogleMapsApiInner({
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
  const status = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const coreLib = useMapsLibrary('core');
  const map = useMap();
  const [resolvedMap, setResolvedMap] = useState<Record<string, ResolvedPlaceLocation>>({});
  const fetchedKeyRef = useRef<string>('');
  const [lookupError, setLookupError] = useState(false);

  const scopeKey = singleBranchOnly ? selectedBranchId : 'all';

  useEffect(() => {
    if (status !== APILoadingStatus.LOADED || !placesLib) return;
    if (fetchedKeyRef.current === scopeKey) return;

    let cancelled = false;
    const idsToResolve = singleBranchOnly ? [selectedBranchId] : BRANCH_ORDER;

    Promise.all(
      idsToResolve.map(async (bId) => {
        const b = BRANCHES[bId];
        const response = await placesLib.Place.searchByText({
          textQuery: b.address,
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          maxResultCount: 1,
        });
        const place = response.places?.[0];
        if (!place?.location) return null;
        return {
          id: bId,
          data: {
            lat: place.location.lat(),
            lng: place.location.lng(),
            formattedAddress: place.formattedAddress ?? b.address,
            googleMapsURI: place.googleMapsURI ?? undefined,
          },
        };
      })
    )
      .then((results) => {
        if (cancelled) return;
        fetchedKeyRef.current = scopeKey;
        const next: Record<string, ResolvedPlaceLocation> = {};
        results.forEach((entry) => {
          if (entry) {
            next[entry.id] = entry.data;
          }
        });
        setResolvedMap((prev) => ({ ...prev, ...next }));
      })
      .catch(() => {
        if (cancelled) return;
        fetchedKeyRef.current = scopeKey;
        setLookupError(true);
      });

    return () => {
      cancelled = true;
    };
  }, [status, placesLib, scopeKey, singleBranchOnly, selectedBranchId]);

  const activeCoords = resolvedMap[selectedBranchId];

  useEffect(() => {
    if (!map) return;
    if (viewMode === 'all' && !singleBranchOnly && coreLib) {
      const coordsList = BRANCH_ORDER.map((id) => resolvedMap[id]).filter(Boolean);
      if (coordsList.length > 1) {
        const bounds = new coreLib.LatLngBounds();
        coordsList.forEach((c) => bounds.extend({ lat: c.lat, lng: c.lng }));
        map.fitBounds(bounds, 56);
        return;
      }
    }
    if (activeCoords) {
      map.panTo({ lat: activeCoords.lat, lng: activeCoords.lng });
      map.setZoom(14);
    }
  }, [map, coreLib, activeCoords, resolvedMap, viewMode, singleBranchOnly]);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE || lookupError) {
    return (
      <KeylessMultiBranchLeafletMap
        selectedBranchId={selectedBranchId}
        viewMode={viewMode}
        singleBranchOnly={singleBranchOnly}
        onSelectBranch={onSelectBranch}
      />
    );
  }

  if (status !== APILoadingStatus.LOADED || !activeCoords) {
    return (
      <KeylessMultiBranchLeafletMap
        selectedBranchId={selectedBranchId}
        viewMode={viewMode}
        singleBranchOnly={singleBranchOnly}
        onSelectBranch={onSelectBranch}
      />
    );
  }

  return (
    <div className="h-[360px] w-full sm:h-[420px]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: activeCoords.lat, lng: activeCoords.lng }}
        defaultZoom={viewMode === 'all' ? 12 : 14}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      >
        {(singleBranchOnly ? [selectedBranchId] : BRANCH_ORDER).map((bId, idx) => {
          const coords = resolvedMap[bId];
          if (!coords) return null;
          return (
            <BranchAdvancedMarker
              key={bId}
              branchId={bId}
              indexNumber={idx + 1}
              position={{ lat: coords.lat, lng: coords.lng }}
              isSelected={selectedBranchId === bId}
              showInfo={viewMode !== 'all' && selectedBranchId === bId}
              googleMapsUri={coords.googleMapsURI}
              onSelect={() => onSelectBranch(bId)}
            />
          );
        })}
      </GoogleMap>
    </div>
  );
}

function BranchAdvancedMarker({
  branchId,
  indexNumber,
  position,
  isSelected,
  showInfo,
  googleMapsUri,
  onSelect,
}: {
  branchId: BranchId;
  indexNumber: number;
  position: { lat: number; lng: number };
  isSelected: boolean;
  showInfo: boolean;
  googleMapsUri?: string;
  onSelect: () => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const branch = BRANCHES[branchId];

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        title={`${indexNumber}. ${branch.name}`}
        onClick={onSelect}
      >
        <Pin
          background={isSelected ? '#0f766e' : '#0f172a'}
          borderColor="#ffffff"
          glyphColor="#ffffff"
          glyphText={String(indexNumber)}
          scale={isSelected ? 1.2 : 1}
        />
      </AdvancedMarker>
      {showInfo && marker && (
        <InfoWindow anchor={marker} maxWidth={260}>
          <div className="space-y-1 p-1 text-xs text-slate-700">
            <p className="font-bold text-slate-900">{branch.name}</p>
            <p className="leading-snug">{branch.address}</p>
            <p className="font-semibold text-teal-800">{branch.phone}</p>
            <a
              href={buildMapDirectionsHref(branchId, googleMapsUri)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-semibold text-teal-700 underline"
            >
              Open in Google Maps
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}
