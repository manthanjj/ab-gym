import { Zap, Shield, Star } from "lucide-react";

export default function Features() {
  return (
    <section id="features" className="section container">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Engineered for Excellence</h2>
        <p style={{ color: 'var(--text-muted)' }}>Why elite athletes choose AB Gym for their transformation.</p>
      </div>
      <div className="grid grid-3">
        <div className="glass-panel p-8">
          <div className="feature-icon"><Zap /></div>
          <h3>Smart Training</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Advanced tracking systems linked to your personalized workout protocols.</p>
        </div>
        <div className="glass-panel p-8">
          <div className="feature-icon"><Shield /></div>
          <h3>Elite Equipment</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Curated selection of biomechanically superior machines from around the globe.</p>
        </div>
        <div className="glass-panel p-8">
          <div className="feature-icon"><Star /></div>
          <h3>Expert Coaching</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Mentorship from certified professionals who understand science-based fitness.</p>
        </div>
      </div>
    </section>
  );
}
