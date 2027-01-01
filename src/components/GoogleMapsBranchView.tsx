/// <reference types="google.maps" />
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
import {
  Building2,
  Car,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Crosshair,
  ExternalLink,
  Footprints,
  Hospital,
  Landmark,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  ParkingCircle,
  Phone,
  Route as RouteIcon,
  Star,
  TrainFront,
  Trees,
  Utensils,
  X,
} from 'lucide-react';
import { BRANCHES, BRANCH_GEO, BUSINESS } from '../data/business';
import { GMP_ATTRIBUTION_ID, isGmpQuotaError, notifyGmpQuotaExceeded } from '../lib/gmpQuota';
import ProtectedEmailLink from './ProtectedEmailLink';

export type BranchId = 'nalasopara' | 'vasai' | 'virar' | 'naigaon';
export type MapViewMode = 'all' | BranchId;
export type PanelTab = 'info' | 'amenities' | 'directions';
export type SupportedTravelMode = 'DRIVING' | 'TRANSIT' | 'WALKING';

const BRANCH_ORDER: BranchId[] = ['nalasopara', 'vasai', 'virar', 'naigaon'];

interface AmenityCategory {
  id: string;
  label: string;
  placeType: string;
  pinBg: string;
  iconClass: string;
  glyph: string;
  Icon: typeof Utensils;
}

const AMENITY_CATEGORIES: AmenityCategory[] = [
  {
    id: 'restaurants',
    label: 'Restaurants',
    placeType: 'restaurant',
    pinBg: '#c2410c',
    iconClass: 'text-orange-700',
    glyph: 'R',
    Icon: Utensils,
  },
  {
    id: 'parking',
    label: 'Parking',
    placeType: 'parking',
    pinBg: '#1d4ed8',
    iconClass: 'text-blue-700',
    glyph: 'P',
    Icon: ParkingCircle,
  },
  {
    id: 'transit',
    label: 'Transit',
    placeType: 'transit_station',
    pinBg: '#4338ca',
    iconClass: 'text-indigo-700',
    glyph: 'T',
    Icon: TrainFront,
  },
  {
    id: 'parks',
    label: 'Parks',
    placeType: 'park',
    pinBg: '#15803d',
    iconClass: 'text-green-700',
    glyph: 'G',
    Icon: Trees,
  },
  {
    id: 'hospitals',
    label: 'Medical',
    placeType: 'hospital',
    pinBg: '#be123c',
    iconClass: 'text-rose-700',
    glyph: 'H',
    Icon: Hospital,
  },
  {
    id: 'atms',
    label: 'ATMs',
    placeType: 'atm',
    pinBg: '#475569',
    iconClass: 'text-slate-600',
    glyph: 'A',
    Icon: Landmark,
  },
];

const RADIUS_OPTIONS = [
  { value: 1000, label: '1 km' },
  { value: 2000, label: '2 km' },
  { value: 5000, label: '5 km' },
];

const TRAVEL_MODES: Array<{
  mode: SupportedTravelMode;
  label: string;
  gmapsMode: string;
  strokeColor: string;
  Icon: typeof Car;
}> = [
  {
    mode: 'DRIVING',
    label: 'Driving',
    gmapsMode: 'driving',
    strokeColor: '#0f5243',
    Icon: Car,
  },
  {
    mode: 'TRANSIT',
    label: 'Transit',
    gmapsMode: 'transit',
    strokeColor: '#4338ca',
    Icon: TrainFront,
  },
  {
    mode: 'WALKING',
    label: 'Walking',
    gmapsMode: 'walking',
    strokeColor: '#059669',
    Icon: Footprints,
  },
];

interface AmenityPlaceItem {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  rating: number | null;
  reviewCount: number | null;
  googleMapsUri: string | null;
  businessStatus: string | null;
  category: AmenityCategory;
}

interface OriginPoint {
  label: string;
  lat: number;
  lng: number;
  key: string;
}

interface RouteStepSummary {
  instruction: string;
  distanceText: string;
}

interface RouteSummary {
  mode: SupportedTravelMode;
  distanceMeters: number;
  durationMillis: number;
  distanceText: string;
  durationText: string;
  steps: RouteStepSummary[];
}

function buildMapDirectionsHref(branchId: BranchId): string {
  const b = BRANCHES[branchId];
  return (
    b.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${BUSINESS.brandName} ${b.address}`)}`
  );
}

function buildLiveRouteHref(
  origin: OriginPoint,
  dest: { lat: number; lng: number },
  mode: SupportedTravelMode
): string {
  const modeCfg = TRAVEL_MODES.find((m) => m.mode === mode);
  const params = new URLSearchParams({
    api: '1',
    origin: `${origin.lat},${origin.lng}`,
    destination: `${dest.lat},${dest.lng}`,
    travelmode: modeCfg?.gmapsMode ?? 'driving',
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function formatDuration(ms: number): string {
  if (!Number.isFinite(ms) || ms <= 0) return '—';
  const totalMinutes = Math.max(1, Math.round(ms / 60000));
  if (totalMinutes < 60) return `${totalMinutes} min`;
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins > 0 ? `${hrs} hr ${mins} min` : `${hrs} hr`;
}

function formatDistance(meters: number): string {
  if (!Number.isFinite(meters) || meters <= 0) return '—';
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

function extractRouteSteps(route: google.maps.routes.Route): RouteStepSummary[] {
  const leg = route.legs?.[0];
  if (!leg?.steps || !Array.isArray(leg.steps)) return [];
  const items: RouteStepSummary[] = [];
  for (const step of leg.steps) {
    const rawStep = step as unknown as {
      instructions?: string;
      navigationInstruction?: { instructions?: string };
      localizedValues?: { distance?: string | { text?: string } | null };
      distanceMeters?: number;
    };
    const instruction =
      rawStep.navigationInstruction?.instructions || rawStep.instructions || '';
    const cleanInstruction = instruction.replace(/\s+/g, ' ').trim();
    if (!cleanInstruction) continue;
    const rawDist = rawStep.localizedValues?.distance;
    const localizedDist = typeof rawDist === 'string' ? rawDist : rawDist?.text || '';
    const distanceText =
      localizedDist ||
      (typeof rawStep.distanceMeters === 'number'
        ? formatDistance(rawStep.distanceMeters)
        : '');
    items.push({ instruction: cleanInstruction, distanceText });
    if (items.length >= 10) break;
  }
  return items;
}

interface GoogleMapsBranchViewProps {
  apiKey: string;
  selectedBranchId: BranchId;
  viewMode: MapViewMode;
  singleBranchOnly: boolean;
  onSelectBranch: (id: BranchId) => void;
  onResetAllBranches?: () => void;
  onNavigate?: (url: string) => void;
  onAuthError?: () => void;
  fallback: React.ReactNode;
}

export default function GoogleMapsBranchView({
  apiKey,
  selectedBranchId,
  viewMode,
  singleBranchOnly,
  onSelectBranch,
  onResetAllBranches,
  onNavigate,
  onAuthError,
  fallback,
}: GoogleMapsBranchViewProps) {
  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['marker', 'core', 'places', 'routes']}
      language="en"
      region="IN"
    >
      <GoogleMapsApiInner
        selectedBranchId={selectedBranchId}
        viewMode={viewMode}
        singleBranchOnly={singleBranchOnly}
        onSelectBranch={onSelectBranch}
        onResetAllBranches={onResetAllBranches}
        onNavigate={onNavigate}
        onAuthError={onAuthError}
        fallback={fallback}
      />
    </APIProvider>
  );
}

function GoogleMapsApiInner({
  selectedBranchId,
  viewMode,
  singleBranchOnly,
  onSelectBranch,
  onResetAllBranches,
  onNavigate,
  onAuthError,
  fallback,
}: Omit<GoogleMapsBranchViewProps, 'apiKey'>) {
  const status = useApiLoadingStatus();
  const coreLib = useMapsLibrary('core');
  const placesLib = useMapsLibrary('places');
  const routesLib = useMapsLibrary('routes');
  const map = useMap();

  const [activeTab, setActiveTab] = useState<PanelTab>('info');

  // Nearby Amenities state (session in-memory cache only, no persistent caching per ToS)
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [amenityRadius, setAmenityRadius] = useState<number>(2000);
  const [amenities, setAmenities] = useState<AmenityPlaceItem[]>([]);
  const [activeAmenityId, setActiveAmenityId] = useState<string | null>(null);
  const [amenityLoading, setAmenityLoading] = useState(false);
  const [amenityError, setAmenityError] = useState<string | null>(null);
  const amenityCacheRef = useRef<Record<string, AmenityPlaceItem[]>>({});
  const amenityInFlightRef = useRef<{
    key: string;
    promise: Promise<{ places: google.maps.places.Place[] }>;
  } | null>(null);
  const amenityLastKeyRef = useRef<string | null>(null);

  // Directions state
  const [origin, setOrigin] = useState<OriginPoint | null>(null);
  const [customDestination, setCustomDestination] = useState<{
    label: string;
    lat: number;
    lng: number;
    key: string;
  } | null>(null);
  const [travelMode, setTravelMode] = useState<SupportedTravelMode>('DRIVING');
  const [routeSummaries, setRouteSummaries] = useState<
    Partial<Record<SupportedTravelMode, RouteSummary>>
  >({});
  const [routeLoading, setRouteLoading] = useState(false);
  const [comparingAll, setComparingAll] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [showSteps, setShowSteps] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  const routeCacheRef = useRef<Record<string, RouteSummary>>({});
  const routeObjectCacheRef = useRef<Record<string, google.maps.routes.Route>>({});
  const routePolylinesRef = useRef<google.maps.Polyline[]>([]);
  const routeMarkersRef = useRef<google.maps.marker.AdvancedMarkerElement[]>([]);
  const routeInFlightRef = useRef<{
    key: string;
    promise: ReturnType<typeof google.maps.routes.Route.computeRoutes>;
  } | null>(null);
  const routeLastKeyRef = useRef<string | null>(null);

  const activeBranch = BRANCHES[selectedBranchId];
  const activeGeo = BRANCH_GEO[selectedBranchId];

  const destination = useMemo(() => {
    if (customDestination) return customDestination;
    return {
      label: activeBranch.name,
      lat: activeGeo.latitude,
      lng: activeGeo.longitude,
      key: `branch:${selectedBranchId}`,
    };
  }, [customDestination, activeBranch.name, activeGeo.latitude, activeGeo.longitude, selectedBranchId]);

  const onAuthErrorRef = useRef(onAuthError);
  onAuthErrorRef.current = onAuthError;

  const clearRouteOverlays = useCallback(() => {
    routePolylinesRef.current.forEach((p) => p.setMap(null));
    routePolylinesRef.current = [];
    routeMarkersRef.current.forEach((m) => {
      m.map = null;
    });
    routeMarkersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearRouteOverlays();
    };
  }, [clearRouteOverlays]);

  useEffect(() => {
    if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
      onAuthErrorRef.current?.();
    }
  }, [status]);

  // Clear custom amenity destination when user switches branch
  useEffect(() => {
    setCustomDestination(null);
    setActiveAmenityId(null);
    setRouteError(null);
    setShowSteps(false);
  }, [selectedBranchId]);

  // Fit map to branch(es) only when no active route overlay is drawn
  useEffect(() => {
    if (!map || status !== APILoadingStatus.LOADED) return;
    if (activeTab === 'directions' && origin) return;
    if (activeTab === 'amenities' && selectedCategoryId && amenities.length > 0) return;

    try {
      if (viewMode === 'all' && !singleBranchOnly && coreLib) {
        const bounds = new coreLib.LatLngBounds();
        BRANCH_ORDER.forEach((id) => {
          const g = BRANCH_GEO[id];
          bounds.extend({ lat: g.latitude, lng: g.longitude });
        });
        map.fitBounds(bounds, 56);
        return;
      }
      const target = BRANCH_GEO[viewMode === 'all' ? selectedBranchId : viewMode];
      map.panTo({ lat: target.latitude, lng: target.longitude });
      map.setZoom(14);
    } catch {
      onAuthErrorRef.current?.();
    }
  }, [
    map,
    coreLib,
    status,
    viewMode,
    singleBranchOnly,
    selectedBranchId,
    activeTab,
    origin,
    selectedCategoryId,
    amenities.length,
  ]);

  // Nearby Amenities search via modern Places API (New) Place.searchNearby
  useEffect(() => {
    if (!selectedCategoryId) {
      setAmenities([]);
      setAmenityError(null);
      setAmenityLoading(false);
      return;
    }
    if (!placesLib || !map || status !== APILoadingStatus.LOADED) return;

    const category = AMENITY_CATEGORIES.find((c) => c.id === selectedCategoryId);
    if (!category) return;

    const cacheKey = `${selectedBranchId}:${category.id}:${amenityRadius}`;
    const cached = amenityCacheRef.current[cacheKey];
    if (cached) {
      setAmenities(cached);
      setAmenityError(null);
      setAmenityLoading(false);
      setActiveAmenityId(null);
      if (coreLib && cached.length > 0) {
        const bounds = new coreLib.LatLngBounds();
        bounds.extend({ lat: activeGeo.latitude, lng: activeGeo.longitude });
        cached.forEach((item) => bounds.extend({ lat: item.lat, lng: item.lng }));
        map.fitBounds(bounds, 56);
      }
      return;
    }

    if (amenityLastKeyRef.current === cacheKey) return;

    let cancelled = false;
    let activePromise: Promise<{ places: google.maps.places.Place[] }>;

    if (amenityInFlightRef.current?.key === cacheKey) {
      activePromise = amenityInFlightRef.current.promise;
    } else {
      const request: google.maps.places.SearchNearbyRequest = {
        fields: [
          'id',
          'displayName',
          'location',
          'formattedAddress',
          'rating',
          'userRatingCount',
          'googleMapsURI',
          'businessStatus',
        ],
        locationRestriction: {
          center: { lat: activeGeo.latitude, lng: activeGeo.longitude },
          radius: amenityRadius,
        },
        includedPrimaryTypes: [category.placeType],
        maxResultCount: 8,
        rankPreference: placesLib.SearchNearbyRankPreference.POPULARITY,
        language: 'en',
        region: 'IN',
        internalUsageAttributionIds: [GMP_ATTRIBUTION_ID],
      };
      activePromise = placesLib.Place.searchNearby(request);
      amenityInFlightRef.current = { key: cacheKey, promise: activePromise };
    }

    setAmenityLoading(true);
    setAmenityError(null);
    setActiveAmenityId(null);

    activePromise
      .then(({ places }) => {
        if (cancelled) return;
        if (amenityInFlightRef.current?.key === cacheKey) {
          amenityInFlightRef.current = null;
        }
        amenityLastKeyRef.current = cacheKey;

        const mapped: AmenityPlaceItem[] = (places ?? [])
          .filter((p) => Boolean(p.location))
          .map((p, idx) => ({
            id: p.id || `${category.id}-${idx}`,
            name: p.displayName || category.label,
            address: p.formattedAddress || 'Address available on Google Maps',
            lat: p.location!.lat(),
            lng: p.location!.lng(),
            rating: typeof p.rating === 'number' ? p.rating : null,
            reviewCount: typeof p.userRatingCount === 'number' ? p.userRatingCount : null,
            googleMapsUri: p.googleMapsURI || null,
            businessStatus: p.businessStatus || null,
            category,
          }));

        amenityCacheRef.current[cacheKey] = mapped;
        setAmenities(mapped);
        setAmenityLoading(false);

        if (coreLib && mapped.length > 0) {
          const bounds = new coreLib.LatLngBounds();
          bounds.extend({ lat: activeGeo.latitude, lng: activeGeo.longitude });
          mapped.forEach((item) => bounds.extend({ lat: item.lat, lng: item.lng }));
          map.fitBounds(bounds, 56);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (amenityInFlightRef.current?.key === cacheKey) {
          amenityInFlightRef.current = null;
        }
        amenityLastKeyRef.current = cacheKey;
        setAmenityLoading(false);
        setAmenities([]);
        if (isGmpQuotaError(err)) {
          notifyGmpQuotaExceeded();
          setAmenityError('Map service quota reached. Try again later or open Google Maps directly.');
        } else {
          setAmenityError('Unable to load nearby places right now. Please try again.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    selectedCategoryId,
    amenityRadius,
    selectedBranchId,
    activeGeo.latitude,
    activeGeo.longitude,
    placesLib,
    coreLib,
    map,
    status,
  ]);

  const drawRouteOnMap = useCallback(
    async (routeObj: google.maps.routes.Route, mode: SupportedTravelMode) => {
      if (!map) return;
      clearRouteOverlays();

      const modeCfg = TRAVEL_MODES.find((m) => m.mode === mode);
      const newPolylines = routeObj.createPolylines();
      newPolylines.forEach((polyline: google.maps.Polyline) => {
        polyline.setOptions({
          strokeColor: modeCfg?.strokeColor ?? '#0f5243',
          strokeOpacity: 0.9,
          strokeWeight: mode === 'WALKING' ? 5 : 6,
        });
        polyline.setMap(map);
      });
      routePolylinesRef.current = newPolylines;

      try {
        const waypointMarkers = await routeObj.createWaypointAdvancedMarkers();
        waypointMarkers.forEach((marker) => {
          marker.map = map;
        });
        routeMarkersRef.current = waypointMarkers;
      } catch {
        // Branch markers remain visible if waypoint creation fails
      }

      if (routeObj.viewport) {
        map.fitBounds(routeObj.viewport, 52);
      }
    },
    [map, clearRouteOverlays]
  );

  // Sync summary map when origin or destination changes
  useEffect(() => {
    if (!origin) {
      setRouteSummaries({});
      clearRouteOverlays();
      return;
    }
    const next: Partial<Record<SupportedTravelMode, RouteSummary>> = {};
    TRAVEL_MODES.forEach(({ mode }) => {
      const key = `${origin.key}->${destination.key}:${mode}`;
      if (routeCacheRef.current[key]) {
        next[mode] = routeCacheRef.current[key];
      }
    });
    setRouteSummaries(next);
  }, [origin, destination.key, clearRouteOverlays]);

  // Clear route polylines when leaving directions tab
  useEffect(() => {
    if (activeTab !== 'directions') {
      clearRouteOverlays();
    }
  }, [activeTab, clearRouteOverlays]);

  const originKey = origin?.key ?? '';
  const originLat = origin?.lat ?? 0;
  const originLng = origin?.lng ?? 0;
  const destKey = destination.key;
  const destLat = destination.lat;
  const destLng = destination.lng;

  // Compute route via modern Routes API (Route.computeRoutes)
  useEffect(() => {
    if (activeTab !== 'directions' || !originKey || !routesLib || !map || status !== APILoadingStatus.LOADED) {
      return;
    }

    const requestKey = `${originKey}->${destKey}:${travelMode}`;
    const cachedSummary = routeCacheRef.current[requestKey];
    const cachedRouteObj = routeObjectCacheRef.current[requestKey];

    if (cachedSummary && cachedRouteObj) {
      setRouteSummaries((prev) => ({ ...prev, [travelMode]: cachedSummary }));
      setRouteError(null);
      setRouteLoading(false);
      void drawRouteOnMap(cachedRouteObj, travelMode);
      return;
    }

    if (routeLastKeyRef.current === requestKey) return;

    let cancelled = false;
    let activePromise: ReturnType<typeof google.maps.routes.Route.computeRoutes>;

    if (routeInFlightRef.current?.key === requestKey) {
      activePromise = routeInFlightRef.current.promise;
    } else {
      const request: google.maps.routes.ComputeRoutesRequest = {
        origin: { lat: originLat, lng: originLng },
        destination: { lat: destLat, lng: destLng },
        travelMode,
        ...(travelMode === 'DRIVING' ? { routingPreference: 'TRAFFIC_AWARE' } : {}),
        language: 'en',
        region: 'IN',
        fields: ['path', 'distanceMeters', 'durationMillis', 'viewport', 'localizedValues', 'legs'],
        internalUsageAttributionIds: [GMP_ATTRIBUTION_ID],
      };
      activePromise = routesLib.Route.computeRoutes(request);
      routeInFlightRef.current = { key: requestKey, promise: activePromise };
    }

    setRouteLoading(true);
    setRouteError(null);

    activePromise
      .then(({ routes }) => {
        if (cancelled) return;
        if (routeInFlightRef.current?.key === requestKey) {
          routeInFlightRef.current = null;
        }
        routeLastKeyRef.current = requestKey;
        setRouteLoading(false);

        if (!routes || routes.length === 0) {
          clearRouteOverlays();
          setRouteError(
            travelMode === 'TRANSIT'
              ? 'No transit route found for this pair. Try Driving or Walking.'
              : 'No route found between these locations.'
          );
          return;
        }

        const primaryRoute = routes[0];
        const summary: RouteSummary = {
          mode: travelMode,
          distanceMeters: primaryRoute.distanceMeters ?? 0,
          durationMillis: primaryRoute.durationMillis ?? 0,
          distanceText:
            primaryRoute.localizedValues?.distance ||
            formatDistance(primaryRoute.distanceMeters ?? 0),
          durationText:
            primaryRoute.localizedValues?.duration ||
            formatDuration(primaryRoute.durationMillis ?? 0),
          steps: extractRouteSteps(primaryRoute),
        };

        routeCacheRef.current[requestKey] = summary;
        routeObjectCacheRef.current[requestKey] = primaryRoute;
        setRouteSummaries((prev) => ({ ...prev, [travelMode]: summary }));
        void drawRouteOnMap(primaryRoute, travelMode);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (routeInFlightRef.current?.key === requestKey) {
          routeInFlightRef.current = null;
        }
        routeLastKeyRef.current = requestKey;
        setRouteLoading(false);
        clearRouteOverlays();
        if (isGmpQuotaError(err)) {
          notifyGmpQuotaExceeded();
          setRouteError(
            'Google Maps quota reached. Please open directions directly in Google Maps.'
          );
        } else {
          setRouteError('Could not calculate route right now. Open Google Maps below instead.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    activeTab,
    originKey,
    originLat,
    originLng,
    destKey,
    destLat,
    destLng,
    travelMode,
    routesLib,
    map,
    status,
    drawRouteOnMap,
    clearRouteOverlays,
  ]);

  const handleCompareAllModes = async () => {
    if (!origin || !routesLib || comparingAll) return;
    const missingModes = TRAVEL_MODES.map((m) => m.mode).filter(
      (mode) => !routeCacheRef.current[`${origin.key}->${destination.key}:${mode}`]
    );
    if (missingModes.length === 0) return;

    setComparingAll(true);
    setRouteError(null);

    await Promise.allSettled(
      missingModes.map(async (mode) => {
        const key = `${origin.key}->${destination.key}:${mode}`;
        try {
          const { routes } = await routesLib.Route.computeRoutes({
            origin: { lat: origin.lat, lng: origin.lng },
            destination: { lat: destination.lat, lng: destination.lng },
            travelMode: mode,
            ...(mode === 'DRIVING' ? { routingPreference: 'TRAFFIC_AWARE' } : {}),
            language: 'en',
            region: 'IN',
            fields: ['path', 'distanceMeters', 'durationMillis', 'viewport', 'localizedValues', 'legs'],
            internalUsageAttributionIds: [GMP_ATTRIBUTION_ID],
          });
          if (!routes || routes.length === 0) return;
          const primaryRoute = routes[0];
          const summary: RouteSummary = {
            mode,
            distanceMeters: primaryRoute.distanceMeters ?? 0,
            durationMillis: primaryRoute.durationMillis ?? 0,
            distanceText:
              primaryRoute.localizedValues?.distance ||
              formatDistance(primaryRoute.distanceMeters ?? 0),
            durationText:
              primaryRoute.localizedValues?.duration ||
              formatDuration(primaryRoute.durationMillis ?? 0),
            steps: extractRouteSteps(primaryRoute),
          };
          routeCacheRef.current[key] = summary;
          routeObjectCacheRef.current[key] = primaryRoute;
          setRouteSummaries((prev) => ({ ...prev, [mode]: summary }));
        } catch (err) {
          if (isGmpQuotaError(err)) {
            notifyGmpQuotaExceeded();
          }
        }
      })
    );

    setComparingAll(false);
  };

  const handleUseMyLocation = () => {
    setGeoError(null);
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoError('Location services are not available in this browser.');
      return;
    }
    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoLoading(false);
        const lat = Number(pos.coords.latitude.toFixed(5));
        const lng = Number(pos.coords.longitude.toFixed(5));
        setOrigin({
          label: 'My Current Location',
          lat,
          lng,
          key: `geo:${lat},${lng}`,
        });
      },
      () => {
        setGeoLoading(false);
        setGeoError('Location permission denied. Search your area or pick a branch above.');
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 120000 }
    );
  };

  const handleFocusAmenity = (item: AmenityPlaceItem) => {
    setActiveAmenityId(item.id);
    if (map) {
      map.panTo({ lat: item.lat, lng: item.lng });
      map.setZoom(15);
    }
  };

  const handleRouteToAmenity = (item: AmenityPlaceItem) => {
    setCustomDestination({
      label: item.name,
      lat: item.lat,
      lng: item.lng,
      key: `place:${item.id}`,
    });
    setActiveTab('directions');
    setActiveAmenityId(null);
  };

  const handleClearAmenities = () => {
    setSelectedCategoryId(null);
    setAmenities([]);
    setActiveAmenityId(null);
    setAmenityError(null);
    amenityLastKeyRef.current = null;
  };

  const handleClearRoute = () => {
    setOrigin(null);
    setCustomDestination(null);
    setRouteError(null);
    setShowSteps(false);
    setRouteSummaries({});
    routeLastKeyRef.current = null;
    clearRouteOverlays();
  };

  if (
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE ||
    status !== APILoadingStatus.LOADED
  ) {
    return <>{fallback}</>;
  }

  const activeRouteSummary = routeSummaries[travelMode];
  const showingRoutePins = activeTab === 'directions' && Boolean(origin) && Boolean(activeRouteSummary);
  const otherBranches = BRANCH_ORDER.filter((id) => id !== selectedBranchId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12">
      {/* Left Map Canvas */}
      <div className="flex flex-col border-b border-slate-200 bg-slate-100 lg:col-span-8 lg:border-r lg:border-b-0">
        <div className="relative h-[400px] w-full sm:h-[480px]">
          <GoogleMap
            mapId="DEMO_MAP_ID"
            defaultCenter={{ lat: activeGeo.latitude, lng: activeGeo.longitude }}
            defaultZoom={viewMode === 'all' ? 12 : 14}
            gestureHandling="cooperative"
            internalUsageAttributionIds={[GMP_ATTRIBUTION_ID]}
          >
            {!showingRoutePins &&
              (singleBranchOnly ? [selectedBranchId] : BRANCH_ORDER).map((bId, idx) => {
                const g = BRANCH_GEO[bId];
                return (
                  <BranchAdvancedMarker
                    key={bId}
                    branchId={bId}
                    indexNumber={idx + 1}
                    position={{ lat: g.latitude, lng: g.longitude }}
                    isSelected={selectedBranchId === bId}
                    showInfo={
                      activeTab === 'info' &&
                      viewMode !== 'all' &&
                      selectedBranchId === bId &&
                      !activeAmenityId
                    }
                    onSelect={() => {
                      setActiveAmenityId(null);
                      onSelectBranch(bId);
                    }}
                  />
                );
              })}

            {activeTab === 'amenities' &&
              amenities.map((item) => (
                <AmenityAdvancedMarker
                  key={item.id}
                  item={item}
                  isActive={activeAmenityId === item.id}
                  onSelect={() => handleFocusAmenity(item)}
                  onClose={() => setActiveAmenityId(null)}
                  onRouteHere={() => handleRouteToAmenity(item)}
                />
              ))}
          </GoogleMap>
        </div>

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
                    onClick={() => onSelectBranch(bId)}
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
            {viewMode !== 'all' && onResetAllBranches && (
              <button
                type="button"
                onClick={onResetAllBranches}
                className="font-semibold text-teal-700 hover:underline whitespace-nowrap"
              >
                Show all 4 markers
              </button>
            )}
          </div>
        )}
      </div>

      {/* Right Interactive Panel */}
      <div className="flex flex-col lg:col-span-4 bg-white">
        {/* 3-Tab Switcher */}
        <div
          role="tablist"
          aria-label="Map panel tools"
          className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 text-xs font-semibold"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'info'}
            onClick={() => setActiveTab('info')}
            className={`inline-flex items-center justify-center gap-1.5 border-b-2 px-2 py-3 transition-colors ${
              activeTab === 'info'
                ? 'border-teal-700 bg-white text-teal-900'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building2 className="h-3.5 w-3.5 shrink-0" />
            <span>Branch</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'amenities'}
            onClick={() => setActiveTab('amenities')}
            className={`inline-flex items-center justify-center gap-1.5 border-b-2 px-2 py-3 transition-colors ${
              activeTab === 'amenities'
                ? 'border-teal-700 bg-white text-teal-900'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Compass className="h-3.5 w-3.5 shrink-0" />
            <span>Nearby</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'directions'}
            onClick={() => setActiveTab('directions')}
            className={`inline-flex items-center justify-center gap-1.5 border-b-2 px-2 py-3 transition-colors ${
              activeTab === 'directions'
                ? 'border-teal-700 bg-white text-teal-900'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <RouteIcon className="h-3.5 w-3.5 shrink-0" />
            <span>Directions</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="flex flex-1 flex-col justify-between p-5">
          {activeTab === 'info' && (
            <div className="flex flex-1 flex-col justify-between space-y-5">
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

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('amenities')}
                    className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:border-teal-700 hover:text-teal-800"
                  >
                    <Compass className="h-3.5 w-3.5 text-teal-700" />
                    Nearby Places
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('directions')}
                    className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:border-teal-700 hover:text-teal-800"
                  >
                    <RouteIcon className="h-3.5 w-3.5 text-teal-700" />
                    Plan Route
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href={buildMapDirectionsHref(selectedBranchId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Open in Google Maps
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
          )}

          {activeTab === 'amenities' && (
            <div className="flex flex-1 flex-col space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-medium text-teal-800">
                    Around {activeBranch.name}
                  </p>
                  <h4 className="font-display text-base font-bold text-slate-900">
                    Nearby Amenities Map
                  </h4>
                </div>
                {selectedCategoryId && (
                  <button
                    type="button"
                    onClick={handleClearAmenities}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  >
                    <X className="h-3 w-3" />
                    Clear
                  </button>
                )}
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                {AMENITY_CATEGORIES.map((cat) => {
                  const Icon = cat.Icon;
                  const isActive = selectedCategoryId === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategoryId(cat.id)}
                      className={`inline-flex flex-col items-center justify-center gap-1 rounded-lg border px-2 py-2 text-[11px] font-semibold transition-colors ${
                        isActive
                          ? 'border-teal-700 bg-teal-50 text-teal-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${isActive ? 'text-teal-700' : cat.iconClass}`} />
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
                <span className="font-medium text-slate-700">Search radius</span>
                <div className="flex items-center gap-1">
                  {RADIUS_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setAmenityRadius(opt.value)}
                      className={`rounded px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                        amenityRadius === opt.value
                          ? 'bg-teal-700 text-white'
                          : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="min-h-[180px] max-h-[250px] flex-1 overflow-y-auto space-y-2 pr-0.5">
                {!selectedCategoryId && (
                  <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50/70 p-4 text-center text-xs text-slate-600">
                    <Compass className="mx-auto mb-2 h-5 w-5 text-teal-700" />
                    <p className="font-semibold text-slate-800">Select a place category above</p>
                    <p className="mt-1">
                      Explore restaurants, parking, transit stations, parks, hospitals, and ATMs near{' '}
                      {activeBranch.shortName}.
                    </p>
                  </div>
                )}

                {amenityLoading && (
                  <div className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-6 text-xs text-slate-600">
                    <Loader2 className="h-4 w-4 animate-spin text-teal-700" />
                    <span>Searching nearby places...</span>
                  </div>
                )}

                {!amenityLoading && amenityError && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                    {amenityError}
                  </div>
                )}

                {!amenityLoading && !amenityError && selectedCategoryId && amenities.length === 0 && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-center text-xs text-slate-600">
                    No places found within {amenityRadius / 1000} km. Try expanding the radius.
                  </div>
                )}

                {!amenityLoading &&
                  !amenityError &&
                  amenities.map((item) => {
                    const isSelected = activeAmenityId === item.id;
                    return (
                      <div
                        key={item.id}
                        className={`rounded-lg border p-2.5 text-xs transition-colors ${
                          isSelected
                            ? 'border-teal-700 bg-teal-50/60'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleFocusAmenity(item)}
                          className="w-full text-left"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-semibold text-slate-900 leading-snug">{item.name}</p>
                            {item.rating !== null && (
                              <span className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-amber-700 tabular-nums">
                                <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                                {item.rating.toFixed(1)}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-600">
                            {item.address}
                          </p>
                        </button>
                        <div className="mt-2 flex items-center justify-between gap-2 border-t border-slate-100 pt-1.5 text-[11px]">
                          <button
                            type="button"
                            onClick={() => handleRouteToAmenity(item)}
                            className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline"
                          >
                            <RouteIcon className="h-3 w-3" />
                            Directions here
                          </button>
                          {item.googleMapsUri && (
                            <a
                              href={item.googleMapsUri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-slate-900 hover:underline"
                            >
                              View map
                              <ExternalLink className="h-2.5 w-2.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {activeTab === 'directions' && (
            <div className="flex flex-1 flex-col space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-medium text-teal-800">Multi-Mode Travel Time</p>
                  <h4 className="font-display text-base font-bold text-slate-900">
                    Directions Planner
                  </h4>
                </div>
                {(origin || customDestination) && (
                  <button
                    type="button"
                    onClick={handleClearRoute}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  >
                    <X className="h-3 w-3" />
                    Reset
                  </button>
                )}
              </div>

              {/* Destination box */}
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                    Destination
                  </span>
                  {customDestination && (
                    <button
                      type="button"
                      onClick={() => setCustomDestination(null)}
                      className="text-[11px] font-semibold text-teal-700 hover:underline"
                    >
                      Use {activeBranch.shortName} Branch
                    </button>
                  )}
                </div>
                <p className="mt-0.5 font-semibold text-slate-900 leading-snug">
                  {destination.label}
                </p>
              </div>

              {/* Starting point picker */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-semibold text-slate-700">
                  Starting point
                </label>
                <PlaceAutocompleteInput
                  onSelectOrigin={(pt) => {
                    setGeoError(null);
                    setOrigin(pt);
                  }}
                />
                {origin && (
                  <p className="text-[11px] text-teal-800">
                    From: <strong>{origin.label}</strong>
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <button
                    type="button"
                    onClick={handleUseMyLocation}
                    disabled={geoLoading}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold text-slate-800 hover:border-teal-700 hover:text-teal-800 disabled:opacity-60"
                  >
                    {geoLoading ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Crosshair className="h-3 w-3 text-teal-700" />
                    )}
                    Use My Location
                  </button>
                  {otherBranches.slice(0, 2).map((bId) => (
                    <button
                      key={bId}
                      type="button"
                      onClick={() => {
                        setGeoError(null);
                        setOrigin({
                          label: BRANCHES[bId].name,
                          lat: BRANCH_GEO[bId].latitude,
                          lng: BRANCH_GEO[bId].longitude,
                          key: `branch:${bId}`,
                        });
                      }}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 hover:border-slate-300 hover:text-slate-900"
                    >
                      From {BRANCHES[bId].shortName}
                    </button>
                  ))}
                </div>
                {geoError && <p className="text-[11px] text-amber-800">{geoError}</p>}
              </div>

              {/* Travel modes with ETA comparison */}
              <div className="space-y-1.5">
                <div className="grid grid-cols-3 gap-1.5">
                  {TRAVEL_MODES.map(({ mode, label, Icon }) => {
                    const isActive = travelMode === mode;
                    const summary = routeSummaries[mode];
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setTravelMode(mode)}
                        className={`flex flex-col items-center justify-center rounded-lg border px-2 py-2 text-[11px] transition-colors ${
                          isActive
                            ? 'border-teal-700 bg-teal-50 text-teal-900 font-bold'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 font-medium'
                        }`}
                      >
                        <Icon className={`h-4 w-4 ${isActive ? 'text-teal-700' : 'text-slate-600'}`} />
                        <span className="mt-0.5">{label}</span>
                        <span className="mt-0.5 text-[10px] tabular-nums text-slate-600">
                          {summary ? summary.durationText : '—'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {origin && Object.keys(routeSummaries).length < 3 && (
                  <button
                    type="button"
                    onClick={() => {
                      void handleCompareAllModes();
                    }}
                    disabled={comparingAll}
                    className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-semibold text-teal-800 hover:bg-teal-50 disabled:opacity-60"
                  >
                    {comparingAll
                      ? 'Comparing travel times...'
                      : 'Compare Driving, Transit & Walking times'}
                  </button>
                )}
              </div>

              {/* Route result */}
              <div className="flex-1 space-y-2 overflow-y-auto">
                {routeLoading && (
                  <div className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
                    <Loader2 className="h-4 w-4 animate-spin text-teal-700" />
                    <span>Calculating {travelMode.toLowerCase()} route...</span>
                  </div>
                )}

                {!routeLoading && routeError && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                    {routeError}
                  </div>
                )}

                {!routeLoading && !routeError && activeRouteSummary && (
                  <div className="rounded-lg border border-teal-200 bg-teal-50/50 p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-teal-900">
                        <Clock className="h-4 w-4 shrink-0" />
                        <span className="text-base font-bold tabular-nums">
                          {activeRouteSummary.durationText}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-slate-700 tabular-nums">
                        {activeRouteSummary.distanceText}
                      </span>
                    </div>

                    {activeRouteSummary.steps.length > 0 && (
                      <div className="border-t border-teal-200/70 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowSteps((prev) => !prev)}
                          className="flex w-full items-center justify-between text-[11px] font-semibold text-teal-900"
                        >
                          <span>Turn-by-turn steps ({activeRouteSummary.steps.length})</span>
                          {showSteps ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>
                        {showSteps && (
                          <ol className="mt-2 max-h-36 space-y-1.5 overflow-y-auto pl-4 text-[11px] text-slate-700 list-decimal">
                            {activeRouteSummary.steps.map((step, i) => (
                              <li key={i} className="leading-snug">
                                <span>{step.instruction}</span>
                                {step.distanceText && (
                                  <span className="ml-1 text-slate-500">({step.distanceText})</span>
                                )}
                              </li>
                            ))}
                          </ol>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {!origin && !routeLoading && (
                  <p className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3 text-center text-[11px] text-slate-600">
                    Search your starting area above, tap <strong>Use My Location</strong>, or pick
                    another branch to view live distance, travel time, and route line.
                  </p>
                )}
              </div>

              <a
                href={
                  origin
                    ? buildLiveRouteHref(origin, destination, travelMode)
                    : buildMapDirectionsHref(selectedBranchId)
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <Navigation className="h-3.5 w-3.5" />
                Open Route in Google Maps
                <ExternalLink className="h-3 w-3 opacity-80" />
              </a>
            </div>
          )}

          {/* Terms footer notice */}
          <p className="mt-4 border-t border-slate-100 pt-2.5 text-[10px] text-slate-500">
            Map data, amenities &amp; directions by Google Maps Platform ·{' '}
            <a
              href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-slate-700"
            >
              Terms
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Imperatively mounts Places API (New) PlaceAutocompleteElement using useRef + useEffect
 * to avoid React JSX attribute stringification issues (CF8).
 */
function PlaceAutocompleteInput({
  onSelectOrigin,
}: {
  onSelectOrigin: (pt: OriginPoint) => void;
}) {
  const placesLib = useMapsLibrary('places');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const onSelectOriginRef = useRef(onSelectOrigin);
  onSelectOriginRef.current = onSelectOrigin;

  useEffect(() => {
    const container = containerRef.current;
    if (!placesLib || !container) return;

    const autocomplete = new placesLib.PlaceAutocompleteElement({
      includedRegionCodes: ['in'],
      locationBias: {
        center: { lat: 19.3839, lng: 72.8254 },
        radius: 50000,
      },
    });
    autocomplete.setAttribute('placeholder', 'Search locality, station or address...');
    autocomplete.style.width = '100%';
    autocomplete.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(autocomplete);

    const handleSelect = (e: Event) => {
      const event = e as google.maps.places.PlacePredictionSelectEvent;
      if (!event?.placePrediction) return;
      const place = event.placePrediction.toPlace();
      void place
        .fetchFields({
          fields: ['location', 'displayName', 'formattedAddress'],
        })
        .then(() => {
          if (!place.location) return;
          const lat = place.location.lat();
          const lng = place.location.lng();
          const label = place.displayName || place.formattedAddress || 'Selected location';
          onSelectOriginRef.current({
            label,
            lat,
            lng,
            key: `place:${lat.toFixed(5)},${lng.toFixed(5)}`,
          });
        })
        .catch((err: unknown) => {
          if (isGmpQuotaError(err)) {
            notifyGmpQuotaExceeded();
          }
        });
    };

    autocomplete.addEventListener('gmp-select', handleSelect);

    return () => {
      autocomplete.removeEventListener('gmp-select', handleSelect);
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [placesLib]);

  return (
    <div
      ref={containerRef}
      className="min-h-10 w-full rounded-lg border border-slate-300 bg-white overflow-hidden focus-within:border-teal-700"
    />
  );
}

function BranchAdvancedMarker({
  branchId,
  indexNumber,
  position,
  isSelected,
  showInfo,
  onSelect,
}: {
  branchId: BranchId;
  indexNumber: number;
  position: { lat: number; lng: number };
  isSelected: boolean;
  showInfo: boolean;
  onSelect: () => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const branch = BRANCHES[branchId];
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        title={`${indexNumber}. ${branch.name}`}
        onClick={onSelect}
      >
        <Pin
          background={isSelected ? '#0f5243' : '#101e1a'}
          borderColor="#ffffff"
          glyphColor="#ffffff"
          glyphText={String(indexNumber)}
          scale={isSelected ? 1.2 : 1}
        />
      </AdvancedMarker>
      {mounted && showInfo && marker && (
        <InfoWindow anchor={marker} maxWidth={260}>
          <div className="space-y-1 p-1 text-xs text-slate-700">
            <p className="font-bold text-slate-900">{branch.name}</p>
            <p className="leading-snug">{branch.address}</p>
            <p className="font-semibold text-teal-800">{branch.phone}</p>
            <a
              href={buildMapDirectionsHref(branchId)}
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

function AmenityAdvancedMarker({
  item,
  isActive,
  onSelect,
  onClose,
  onRouteHere,
}: {
  item: AmenityPlaceItem;
  isActive: boolean;
  onSelect: () => void;
  onClose: () => void;
  onRouteHere: () => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: item.lat, lng: item.lng }}
        title={item.name}
        onClick={onSelect}
      >
        <Pin
          background={item.category.pinBg}
          borderColor="#ffffff"
          glyphColor="#ffffff"
          glyphText={item.category.glyph}
          scale={isActive ? 1.15 : 0.9}
        />
      </AdvancedMarker>
      {isActive && marker && (
        <InfoWindow anchor={marker} maxWidth={250} onCloseClick={onClose}>
          <div className="space-y-1.5 p-1 text-xs text-slate-700">
            <p className="font-bold text-slate-900">{item.name}</p>
            <p className="leading-snug text-slate-600">{item.address}</p>
            {item.rating !== null && (
              <p className="font-semibold text-amber-700">
                Rating: {item.rating.toFixed(1)}
                {item.reviewCount !== null ? ` (${item.reviewCount})` : ''}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onRouteHere}
                className="font-semibold text-teal-700 underline"
              >
                Directions here
              </button>
              {item.googleMapsUri && (
                <a
                  href={item.googleMapsUri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-slate-800 underline"
                >
                  Open in Maps
                </a>
              )}
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}
