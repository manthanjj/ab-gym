export default function Testimonials() {
  return (
    <section className="section" style={{ background: 'linear-gradient(to bottom, transparent, rgba(139, 92, 246, 0.05))' }}>
      <div className="container">
        <div className="glass-panel p-12" style={{ textAlign: 'center', position: 'relative' }}>
          <p style={{ fontSize: '1.75rem', fontStyle: 'italic', maxWidth: '800px', margin: '0 auto 2rem', fontWeight: '500' }}>
            "The scientific approach at AB Gym changed my perspective on fitness. 
            The equipment selection is unmatched and the community drives you to push your limits every single day."
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
            <div style={{ width: '3rem', height: '3rem', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontWeight: 'bold' }}>VJ</div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 'bold' }}>Vikram Jethwani</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>National Athlete</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
