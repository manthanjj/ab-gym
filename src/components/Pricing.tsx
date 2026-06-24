import Link from "next/link";
import { Check } from "lucide-react";
import { Plan } from "@prisma/client";

interface PricingProps {
  plans: Plan[];
}

export default function Pricing({ plans }: PricingProps) {
  return (
    <section id="pricing" className="section" style={{ background: 'rgba(255,255,255,0.02)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Choose Your <span className="text-gradient">Tier</span></h2>
          <p style={{ color: 'var(--text-muted)' }}>Flexible membership options designed for every stage of your fitness evolution.</p>
        </div>
        <div className="grid grid-3">
          {plans.map((plan) => (
            <div key={plan.id} className="glass-panel pricing-card p-8" style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '1px' }}>{plan.tier}</span>
              <h3 style={{ fontSize: '1.75rem', marginTop: '0.5rem' }}>{plan.name}</h3>
              <div style={{ margin: '1.5rem 0', display: 'flex', alignItems: 'baseline' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: '800' }}>₹{plan.price}</span>
                <span style={{ color: 'var(--text-muted)', marginLeft: '0.5rem' }}>/month</span>
              </div>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', flexGrow: 1 }}>{plan.description}</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Check size={16} className="text-gradient" /> Full facility access</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Check size={16} className="text-gradient" /> Smart locker usage</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Check size={16} className="text-gradient" /> 2 Guest passes per month</li>
              </ul>
              <Link href="/register" className="btn btn-primary" style={{ width: '100%' }}>Select Plan</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
