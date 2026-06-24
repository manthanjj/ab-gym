import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Check, CreditCard, Calendar, Zap } from "lucide-react";
import SubscriptionButton from "@/components/membership/SubscriptionButton";
import MembershipManageButtons from "@/components/membership/MembershipManageButtons";

export default async function MembershipPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) return null;

  // Fetch current active membership
  const currentMembership = await db.membership.findFirst({
    where: { 
      userId: session.user.id,
      status: "ACTIVE"
    },
    include: { plan: true }
  });

  // Fetch available plans
  const plans = await db.plan.findMany({
    orderBy: { price: 'asc' }
  });

  return (
    <div>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Membership Plan</h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage your elite access and training privileges.</p>
      </div>

      {currentMembership ? (
        <div className="glass-panel p-8 mb-8" style={{ background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1), transparent)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem' }}>
            <div>
              <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '1px' }}>Active Membership</span>
              <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem' }}>{currentMembership.plan.name}</h2>
              <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>You have full access to all AB Gym centers and elite protocols.</p>
            </div>
            <div className="glass-panel p-6" style={{ minWidth: '250px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <Calendar size={20} className="text-gradient" />
                <div>
                   <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Renewals on</p>
                   <p style={{ fontWeight: '600' }}>{new Date(currentMembership.endDate).toLocaleDateString()}</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <CreditCard size={20} className="text-gradient" />
                <div>
                   <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Amount</p>
                   <p style={{ fontWeight: '600' }}>₹{currentMembership.plan.price}/mo</p>
                </div>
              </div>
              
              <MembershipManageButtons 
                membershipId={currentMembership.id} 
                status={currentMembership.status}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-panel p-8 mb-8 bg-red-500/5 border-red-500/20" style={{ textAlign: 'center' }}>
          <Zap size={40} className="text-gradient" style={{ marginBottom: '1.5rem' }} />
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No Active Membership</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto 1.5rem' }}>
            To start your transformation and access the training dashboard features, please select one of our premium plans below.
          </p>
        </div>
      )}

      <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>{currentMembership ? "Change Your Plan" : "Choose a Plan"}</h3>
      
      <div className="grid grid-3">
        {plans.map((plan) => (
          <div key={plan.id} className={`glass-panel p-8 pricing-card ${currentMembership?.planId === plan.id ? 'active-plan' : ''}`} style={{ 
            display: 'flex', 
            flexDirection: 'column',
            borderColor: currentMembership?.planId === plan.id ? 'var(--primary)' : 'var(--card-border)',
            background: currentMembership?.planId === plan.id ? 'rgba(139, 92, 246, 0.05)' : 'var(--card-bg)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--primary)', textTransform: 'uppercase' }}>{plan.tier}</span>
              {currentMembership?.planId === plan.id && (
                <span style={{ background: 'var(--primary)', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.7rem', fontWeight: 'bold' }}>CURRENT</span>
              )}
            </div>
            <h4 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{plan.name}</h4>
            <div style={{ margin: '1rem 0', display: 'flex', alignItems: 'baseline' }}>
              <span style={{ fontSize: '2rem', fontWeight: '800' }}>₹{plan.price}</span>
              <span style={{ color: 'var(--text-muted)', marginLeft: '0.5rem' }}>/month</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', flexGrow: 1 }}>{plan.description}</p>
            
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Check size={14} className="text-gradient" /> Unlimited access</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Check size={14} className="text-gradient" /> Strategy protocols</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Check size={14} className="text-gradient" /> Smart locker</li>
            </ul>

            <SubscriptionButton 
              planId={plan.id} 
              isCurrent={currentMembership?.planId === plan.id}
              planName={plan.name}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
