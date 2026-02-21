'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import Link from 'next/link';

// Fix for default marker icons in Leaflet with Next.js
const DefaultIcon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface EventMapProps {
    events: any[];
}

// Helper to center map if no coordinates provided
function RecenterMap({ lat, lng }: { lat: number, lng: number }) {
    const map = useMap();
    useEffect(() => {
        map.setView([lat, lng]);
    }, [lat, lng, map]);
    return null;
}

export default function EventMap({ events }: EventMapProps) {
    const [mounted, setMounted] = useState(false);

    // Default center (e.g. Northeast Minneapolis/Portland/etc.)
    const defaultCenter: [number, number] = [45.00, -93.25];

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="h-[600px] w-full bg-surface-card rounded-2xl flex items-center justify-center border border-surface-border">
            <p className="text-text-tertiary">Loading map component...</p>
        </div>;
    }

    return (
        <div className="h-[650px] w-full rounded-2xl overflow-hidden border border-surface-border shadow-soft z-0">
            <MapContainer
                center={defaultCenter}
                zoom={13}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={true}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {events.map((event) => {
                    // Fallback coordinates if none exist
                    const lat = event.latitude || (defaultCenter[0] + (Math.random() - 0.5) * 0.05);
                    const lng = event.longitude || (defaultCenter[1] + (Math.random() - 0.5) * 0.05);

                    return (
                        <Marker key={event.id} position={[lat, lng]}>
                            <Popup>
                                <div className="p-1 max-w-[200px]">
                                    <h4 className="font-bold text-sm mb-1">{event.title}</h4>
                                    <p className="text-xs text-text-secondary line-clamp-2 mb-2">{event.description}</p>
                                    <div className="flex justify-between items-center text-xs">
                                        <span className="text-brand-600 font-semibold">{event.category}</span>
                                        <Link href={`/events/${event.id}`} className="text-blue-500 hover:underline">View Details</Link>
                                    </div>
                                </div>
                            </Popup>
                        </Marker>
                    );
                })}
            </MapContainer>
        </div>
    );
}
