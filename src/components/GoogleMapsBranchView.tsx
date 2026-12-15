import { useEffect, useState } from 'react';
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
import { BRANCHES, BRANCH_GEO, BUSINESS } from '../data/business';

export type BranchId = 'nalasopara' | 'vasai' | 'virar' | 'naigaon';
export type MapViewMode = 'all' | BranchId;

const BRANCH_ORDER: BranchId[] = ['nalasopara', 'vasai', 'virar', 'naigaon'];

function buildMapDirectionsHref(branchId: BranchId): string {
  const b = BRANCHES[branchId];
  return (
    b.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${BUSINESS.brandName} ${b.address}`)}`
  );
}

interface GoogleMapsBranchViewProps {
  apiKey: string;
  selectedBranchId: BranchId;
  viewMode: MapViewMode;
  singleBranchOnly: boolean;
  onSelectBranch: (id: BranchId) => void;
  onAuthError?: () => void;
  fallback: React.ReactNode;
}

export default function GoogleMapsBranchView({
  apiKey,
  selectedBranchId,
  viewMode,
  singleBranchOnly,
  onSelectBranch,
  onAuthError,
  fallback,
}: GoogleMapsBranchViewProps) {
  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['marker', 'core']}
      language="en"
      region="IN"
    >
      <GoogleMapsApiInner
        selectedBranchId={selectedBranchId}
        viewMode={viewMode}
        singleBranchOnly={singleBranchOnly}
        onSelectBranch={onSelectBranch}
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
  onAuthError,
  fallback,
}: Omit<GoogleMapsBranchViewProps, 'apiKey'>) {
  const status = useApiLoadingStatus();
  const coreLib = useMapsLibrary('core');
  const map = useMap();
  const activeGeo = BRANCH_GEO[selectedBranchId];

  useEffect(() => {
    if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
      onAuthError?.();
    }
  }, [status, onAuthError]);

  useEffect(() => {
    if (!map || status !== APILoadingStatus.LOADED) return;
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
      onAuthError?.();
    }
  }, [map, coreLib, status, viewMode, singleBranchOnly, selectedBranchId, onAuthError]);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE || status !== APILoadingStatus.LOADED) {
    return <>{fallback}</>;
  }

  return (
    <div className="h-[360px] w-full sm:h-[420px]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: activeGeo.latitude, lng: activeGeo.longitude }}
        defaultZoom={viewMode === 'all' ? 12 : 14}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      >
        {(singleBranchOnly ? [selectedBranchId] : BRANCH_ORDER).map((bId, idx) => {
          const g = BRANCH_GEO[bId];
          return (
            <BranchAdvancedMarker
              key={bId}
              branchId={bId}
              indexNumber={idx + 1}
              position={{ lat: g.latitude, lng: g.longitude }}
              isSelected={selectedBranchId === bId}
              showInfo={viewMode !== 'all' && selectedBranchId === bId}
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
          background={isSelected ? '#0f766e' : '#0f172a'}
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
