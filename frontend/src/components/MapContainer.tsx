'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MapContainerProps {
    center: [number, number];
    zoom?: number;
    markers?: Array<{
        id: number;
        position: [number, number];
        title: string;
        description?: string;
        onClick?: () => void;
    }>;
    className?: string;
    onMapClick?: (e: L.LeafletMouseEvent) => void;
}

export default function MapContainer({
    center,
    zoom = 13,
    markers = [],
    className = 'h-96',
    onMapClick
}: MapContainerProps) {
    const mapRef = useRef<L.Map | null>(null);
    const mapContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!mapContainerRef.current || mapRef.current) return;

        // Initialize map
        const map = L.map(mapContainerRef.current).setView(center, zoom);

        // Add tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19,
        }).addTo(map);

        mapRef.current = map;

        return () => {
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };
    }, []);

    // Handle map clicks
    useEffect(() => {
        if (!mapRef.current || !onMapClick) return;

        const handler = (e: L.LeafletMouseEvent) => {
            onMapClick(e);
        };

        mapRef.current.on('click', handler);

        return () => {
            mapRef.current?.off('click', handler);
        };
    }, [onMapClick]);

    // Update markers
    useEffect(() => {
        if (!mapRef.current) return;

        // Clear existing markers
        mapRef.current.eachLayer((layer) => {
            if (layer instanceof L.Marker) {
                mapRef.current?.removeLayer(layer);
            }
        });

        // Custom paw icon
        const pawIcon = L.divIcon({
            html: '<div style="font-size: 32px;">🐾</div>',
            className: 'custom-paw-marker',
            iconSize: [32, 32],
            iconAnchor: [16, 32],
        });

        // Add new markers
        markers.forEach((marker) => {
            const leafletMarker = L.marker(marker.position, { icon: pawIcon })
                .addTo(mapRef.current!);

            if (marker.title || marker.description) {
                leafletMarker.bindPopup(`
          <div class="p-2">
            <h3 class="font-semibold text-darkTeal">${marker.title}</h3>
            ${marker.description ? `<p class="text-sm text-darkTeal/70 mt-1">${marker.description}</p>` : ''}
          </div>
        `);
            }

            if (marker.onClick) {
                leafletMarker.on('click', marker.onClick);
            }
        });

        // Fit bounds if there are markers (unless editing location)
        if (markers.length > 0 && !onMapClick) {
            const bounds = L.latLngBounds(markers.map(m => m.position));
            mapRef.current.fitBounds(bounds, { padding: [50, 50] });
        }
    }, [markers, onMapClick]);

    // Update center
    useEffect(() => {
        if (mapRef.current) {
            mapRef.current.setView(center, zoom);
        }
    }, [center, zoom]);

    return <div ref={mapContainerRef} className={`rounded-2xl ${className}`} />;
}
