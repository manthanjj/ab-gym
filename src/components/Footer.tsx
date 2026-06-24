import Link from "next/link";
import { Dumbbell, ChevronRight } from "lucide-react";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem', marginBottom: '4rem' }}>
          <div>
            <Link href="/" className="logo" style={{ marginBottom: '1.5rem' }}>
              <Dumbbell className="text-gradient" />
              <span>AB GYM</span>
            </Link>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
              Redefining the standards of fitness through science, strategy, and superior infrastructure.
            </p>
          </div>
          <div>
            <h5 style={{ color: 'white', marginBottom: '1.5rem' }}>Quick Links</h5>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem' }}>
              <li><a href="#features">Our Strategy</a></li>
              <li><a href="#pricing">Memberships</a></li>
              <li><a href="#locations">Center Locations</a></li>
              <li><Link href="/register">Join the Community</Link></li>
            </ul>
          </div>
          <div>
            <h5 style={{ color: 'white', marginBottom: '1.5rem' }}>Centers</h5>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem' }}>
              <li>Mumbai</li>
              <li>Bangalore</li>
              <li>New Delhi</li>
              <li>Hyderabad</li>
            </ul>
          </div>
          <div>
            <h5 style={{ color: 'white', marginBottom: '1.5rem' }}>Newsletter</h5>
            <p style={{ fontSize: '0.8rem', marginBottom: '1rem' }}>Subscribe for training protocols and center updates.</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input type="email" placeholder="Email address" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--card-border)', borderRadius: '0.5rem', padding: '0.5rem 1rem', color: 'white', flexGrow: 1 }} />
              <button className="btn btn-primary" style={{ padding: '0.5rem' }}><ChevronRight /></button>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', fontSize: '0.8rem' }}>
          <p>&copy; 2026 AB GYM. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Cookie Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
