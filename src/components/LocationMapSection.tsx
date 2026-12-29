import {useEffect, useRef, useState} from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {ArrowUpRight, MapPin} from 'lucide-react';
import {COMPANY, buildWhatsAppUrl} from '../data/siteData';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

interface ServiceArea {
  id: string;
  label: string;
  query: string;
  note: string;
  zoom: number;
}

const SERVICE_AREAS: ServiceArea[] = [
  {
    id: 'brait-hq',
    label: 'Brait CCTV & Computer',
    query:
      'Brait CCTV & Computer, Perumahan Puri Saujana 1, Jl. Annur Blok C3, Sukabumi Indah, Sukabumi, Kota Bandar Lampung, Lampung 35134',
    note: COMPANY.address,
    zoom: 17,
  },
  {
    id: 'kedaton',
    label: 'Kedaton',
    query: 'Kedaton, Kota Bandar Lampung, Lampung, Indonesia',
    note: 'Area layanan prioritas rumah, kos & ruko',
    zoom: 14,
  },
  {
    id: 'panjang',
    label: 'Panjang',
    query: 'Panjang, Kota Bandar Lampung, Lampung, Indonesia',
    note: 'Area gudang logistik, pabrik & pelabuhan',
    zoom: 13,
  },
  {
    id: 'way-halim',
    label: 'Way Halim',
    query: 'Way Halim, Kota Bandar Lampung, Lampung, Indonesia',
    note: 'Area perkantoran, klinik & residensial',
    zoom: 14,
  },
  {
    id: 'natar',
    label: 'Natar',
    query: 'Natar, Lampung Selatan, Lampung, Indonesia',
    note: 'Jangkauan luar kota & akses bandara',
    zoom: 12,
  },
  {
    id: 'metro',
    label: 'Kota Metro',
    query: 'Kota Metro, Lampung, Indonesia',
    note: 'Jadwal pemasangan & survei terencana',
    zoom: 13,
  },
];

interface ResolvedPlace {
  name: string;
  address: string;
  lat: number;
  lng: number;
  mapsUri?: string;
}

interface MapInnerProps {
  activeArea: ServiceArea;
  onPlaceResolved: (place: ResolvedPlace | null) => void;
  onError: (message: string | null) => void;
}

function isQuotaError(err: unknown): boolean {
  const text = String(err ?? '');
  return (
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('429') ||
    text.includes('QuotaExceeded')
  );
}

function BandarLampungMapInner({activeArea, onPlaceResolved, onError}: MapInnerProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [selectedPlace, setSelectedPlace] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);

  const cacheRef = useRef<Record<string, ResolvedPlace>>({});
  const inFlightRef = useRef<string | null>(null);
  const failedKeysRef = useRef<Record<string, boolean>>({});
  const onPlaceResolvedRef = useRef(onPlaceResolved);
  const onErrorRef = useRef(onError);
  onPlaceResolvedRef.current = onPlaceResolved;
  onErrorRef.current = onError;

  const areaId = activeArea.id;
  const areaQuery = activeArea.query;
  const areaZoom = activeArea.zoom;

  useEffect(() => {
    if (!map || !placesLib) return;

    const cached = cacheRef.current[areaId];
    if (cached) {
      setSelectedPlace(cached);
      setInfoOpen(true);
      onPlaceResolvedRef.current(cached);
      onErrorRef.current(null);
      map.panTo({lat: cached.lat, lng: cached.lng});
      map.setZoom(areaZoom);
      return;
    }

    if (failedKeysRef.current[areaId] || inFlightRef.current === areaId) {
      return;
    }

    let cancelled = false;
    inFlightRef.current = areaId;

    const fetchArea = async () => {
      try {
        let {places} = await placesLib.Place.searchByText({
          textQuery: areaQuery,
          fields: ['displayName', 'location', 'formattedAddress', 'googleMapsURI'],
          maxResultCount: 1,
          language: 'id',
          region: 'ID',
        });

        // If exact business + block returns empty, try the street address fallback once
        if ((!places || places.length === 0) && areaId === 'brait-hq' && !cancelled) {
          const fallbackRes = await placesLib.Place.searchByText({
            textQuery:
              'Perumahan Puri Saujana 1, Jl. Annur, Sukabumi Indah, Sukabumi, Kota Bandar Lampung, Lampung 35134',
            fields: ['displayName', 'location', 'formattedAddress', 'googleMapsURI'],
            maxResultCount: 1,
            language: 'id',
            region: 'ID',
          });
          places = fallbackRes.places;
        }

        if (cancelled) return;

        const first = places?.[0];
        if (!first?.location) {
          failedKeysRef.current[areaId] = true;
          onPlaceResolvedRef.current(null);
          onErrorRef.current('Koordinat lokasi belum ditemukan dari layanan peta.');
          return;
        }

        const resolved: ResolvedPlace = {
          name: first.displayName || activeArea.label,
          address: first.formattedAddress || activeArea.label,
          lat: first.location.lat(),
          lng: first.location.lng(),
          mapsUri: first.googleMapsURI ?? undefined,
        };

        cacheRef.current[areaId] = resolved;
        setSelectedPlace(resolved);
        setInfoOpen(true);
        onPlaceResolvedRef.current(resolved);
        onErrorRef.current(null);
        map.panTo({lat: resolved.lat, lng: resolved.lng});
        map.setZoom(areaZoom);
      } catch (err) {
        if (cancelled) return;
        failedKeysRef.current[areaId] = true;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onErrorRef.current('Gagal memuat detail lokasi pada peta saat ini.');
      } finally {
        if (inFlightRef.current === areaId) {
          inFlightRef.current = null;
        }
      }
    };

    void fetchArea();

    return () => {
      cancelled = true;
    };
  }, [map, placesLib, areaId, areaQuery, areaZoom, activeArea.label]);

  if (!selectedPlace) return null;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{lat: selectedPlace.lat, lng: selectedPlace.lng}}
        title={`${COMPANY.name} — ${selectedPlace.name}`}
        onClick={() => setInfoOpen(true)}
      >
        <Pin background="#2563EB" borderColor="#1D4ED8" glyphColor="#FFFFFF" scale={1.1} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#0B0F14] font-sans">
            <p className="font-display font-bold text-[0.9375rem] leading-tight">
              {activeArea.id === 'brait-hq' ? 'Brait CCTV & Computer' : COMPANY.name}
            </p>
            <p className="mt-1 text-[0.75rem] text-[#424C5B] leading-snug">
              {activeArea.id === 'brait-hq' ? COMPANY.address : selectedPlace.address}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
              <a
                href={buildWhatsAppUrl(
                  `Halo Brait CCTV, saya ingin menjadwalkan survei di area ${selectedPlace.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[0.75rem] font-semibold text-[#2563EB] hover:underline"
              >
                WhatsApp · {COMPANY.phoneDisplay}
              </a>
              {activeArea.id === 'brait-hq' && (
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.75rem] font-semibold text-[#0B0F14] hover:underline"
                >
                  Rute peta
                </a>
              )}
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function LocationMapSection() {
  const [activeArea, setActiveArea] = useState<ServiceArea>(SERVICE_AREAS[0]);
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);

  const mapsLink =
    activeArea.id === 'brait-hq'
      ? COMPANY.mapsUrl
      : resolvedPlace?.mapsUri
        ? resolvedPlace.mapsUri
        : resolvedPlace
          ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${resolvedPlace.name} ${resolvedPlace.address}`)}`
          : COMPANY.mapsUrl;

  return (
    <section
      id="lokasi"
      className="bg-[#0C1016] text-[#F5F7FA] border-b border-white/10 py-16 sm:py-22"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-[0.8125rem] font-semibold text-[#60A5FA] mb-2">
              Lokasi Toko & Area Layanan
            </p>
            <h2
              className="font-display font-bold text-white tracking-[-0.03em] leading-[1.08]"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.4rem)'}}
            >
              Temukan Brait CCTV & Computer di Bandar Lampung.
            </h2>
          </div>

          <a
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-[0.8125rem] font-semibold text-white bg-white/8 hover:bg-white/15 border border-white/15 rounded-xl transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>Buka di Google Maps</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Service area quick selector */}
        <div
          role="tablist"
          aria-label="Pilih area layanan di peta"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          {SERVICE_AREAS.map((area) => {
            const active = activeArea.id === area.id;
            return (
              <button
                key={area.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveArea(area)}
                className={`px-3.5 py-2 text-[0.8125rem] font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#2563EB] text-white border-[#2563EB]'
                    : 'bg-[#141A23] text-[#CBD5E1] border-white/10 hover:border-white/25 hover:text-white'
                }`}
              >
                {area.label}
              </button>
            );
          })}
        </div>

        {/* Explicit height container for Google Map (CF2) */}
        <div className="mt-5 rounded-2xl overflow-hidden border border-white/12 bg-[#141A23]">
          {MAPS_API_KEY ? (
            <div className="relative h-[380px] sm:h-[440px] w-full">
              <APIProvider
                apiKey={MAPS_API_KEY}
                libraries={['places', 'marker']}
                language="id"
                region="ID"
              >
                <GoogleMap
                  mapId="DEMO_MAP_ID"
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  defaultCenter={{lat: -2.5, lng: 118.0}}
                  defaultZoom={5}
                  gestureHandling="cooperative"
                  mapTypeControl={false}
                  streetViewControl={false}
                  fullscreenControl={true}
                >
                  <BandarLampungMapInner
                    activeArea={activeArea}
                    onPlaceResolved={setResolvedPlace}
                    onError={setMapError}
                  />
                </GoogleMap>
              </APIProvider>
            </div>
          ) : (
            <div className="h-[340px] w-full flex flex-col items-center justify-center text-center px-6">
              <MapPin className="w-8 h-8 text-[#60A5FA] mb-3" strokeWidth={1.75} aria-hidden="true" />
              <p className="font-display font-semibold text-[1.125rem] text-white">
                {COMPANY.name} — {COMPANY.city}
              </p>
              <p className="mt-1.5 text-[0.875rem] text-[#9FB0C4] max-w-md">
                Peta interaktif memerlukan konfigurasi kunci Google Maps. Anda tetap dapat melihat wilayah layanan langsung di Google Maps.
              </p>
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-[0.8125rem] font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
              >
                <span>Lihat di Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          )}

          {/* Compact bottom caption strip */}
          <div className="px-5 py-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[0.8125rem]">
            <div className="text-[#D8E0EB] min-w-0">
              <span className="font-semibold text-white">
                {activeArea.id === 'brait-hq'
                  ? 'Brait CCTV & Computer'
                  : resolvedPlace
                    ? resolvedPlace.name
                    : activeArea.label}
              </span>
              <span aria-hidden="true" className="mx-2 text-white/30">·</span>
              <span className="text-[#9FB0C4]">
                {activeArea.id === 'brait-hq' ? COMPANY.address : activeArea.note}
              </span>
              {mapError && (
                <span className="ml-2 text-[#FCA5A5]">{mapError}</span>
              )}
            </div>
            <span className="font-mono text-[0.75rem] text-[#93C5FD] tabular-nums whitespace-nowrap shrink-0">
              WhatsApp {COMPANY.phoneDisplay}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
