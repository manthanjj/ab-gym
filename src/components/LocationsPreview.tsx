import Link from "next/link";
import { Star, MapPin, ChevronRight } from "lucide-react";
import { GymLocation } from "@prisma/client";

interface LocationsProps {
  locations: GymLocation[];
}

export default function LocationsPreview({ locations }: LocationsProps) {
  return (
    <section id="locations" className="section container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Global <span className="text-gradient">Presence</span></h2>
          <p style={{ color: 'var(--text-muted)' }}>Find an AB Gym center near you and step into elite performance.</p>
        </div>
        <Link href="/locations" className="btn btn-outline">Explore All Centers <ChevronRight size={16} /></Link>
      </div>
      <div className="grid grid-3">
        {locations.map((loc) => (
          <div key={loc.id} className="glass-panel p-6">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span className="text-gradient" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Star size={16} fill="currentColor" /> {loc.rating.toFixed(1)}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{loc.city}</span>
            </div>
            <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{loc.name}</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MapPin size={14} /> {loc.address}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
