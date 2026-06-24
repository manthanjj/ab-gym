import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg-glow hero-glow-1"></div>
      <div className="hero-bg-glow hero-glow-2"></div>
      <div className="container hero-content">
        <h1 className="font-outfit">
          Master Your <span className="text-gradient">Physique</span> <br />
          With Premium Strategy
        </h1>
        <p>
          Experience next-generation training protocols, world-class equipment, 
          and a community dedicated to absolute performance.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link href="/register" className="btn btn-primary">Start Your Journey</Link>
          <Link href="#pricing" className="btn btn-glass">View Membership</Link>
        </div>
      </div>
    </section>
  );
}
