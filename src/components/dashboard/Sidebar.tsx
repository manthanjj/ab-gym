"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  CreditCard, 
  Dumbbell, 
  TrendingUp, 
  Target, 
  LogOut,
  User as UserIcon
} from "lucide-react";
import { signOut } from "next-auth/react";

const navItems = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Membership", href: "/dashboard/membership", icon: CreditCard },
  { name: "Workouts", href: "/dashboard/workouts", icon: Dumbbell },
  { name: "Progress", href: "/dashboard/progress", icon: TrendingUp },
  { name: "Goals", href: "/dashboard/goals", icon: Target },
];

export default function Sidebar({ user }: { user: any }) {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <Link href="/" className="logo" style={{ marginBottom: '1rem' }}>
        <Dumbbell className="text-gradient" />
        <span>AB GYM</span>
      </Link>

      <div className="glass-panel p-4 mb-6 mt-4" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <UserIcon size={20} color="white" />
        </div>
        <div style={{ overflow: 'hidden' }}>
          <p style={{ fontWeight: '600', fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</p>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{user?.role}</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href} 
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <button 
        onClick={() => signOut({ callbackUrl: "/" })}
        className="nav-item" 
        style={{ marginTop: 'auto', border: 'none', background: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' }}
      >
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </aside>
  );
}
