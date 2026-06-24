import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { 
  Users, 
  CreditCard, 
  MapPin, 
  Dumbbell, 
  TrendingUp, 
  LayoutDashboard,
  LogOut,
  ArrowRight
} from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "ADMIN") {
    redirect("/");
  }

  return (
    <div className="dashboard-layout">
      {/* Admin Sidebar */}
      <aside className="sidebar">
        <Link href="/" className="logo" style={{ marginBottom: '1rem' }}>
          <Dumbbell className="text-gradient" />
          <span>AB ADMIN</span>
        </Link>

        <div className="sidebar-nav" style={{ marginTop: '2rem' }}>
          <Link href="/admin" className="nav-item active">
            <LayoutDashboard size={20} />
            <span>HQ Overview</span>
          </Link>
          <Link href="/admin/members" className="nav-item">
            <Users size={20} />
            <span>Members</span>
          </Link>
          <Link href="/admin/memberships" className="nav-item">
            <CreditCard size={20} />
            <span>Memberships</span>
          </Link>
          <Link href="/admin/locations" className="nav-item">
            <MapPin size={20} />
            <span>Locations</span>
          </Link>
          <Link href="/admin/workouts" className="nav-item">
            <TrendingUp size={20} />
            <span>Global Activity</span>
          </Link>
        </div>

        <Link 
          href="/dashboard"
          className="nav-item" 
          style={{ marginTop: 'auto', color: 'var(--accent)' }}
        >
          <ArrowRight size={20} />
          <span>Member App</span>
        </Link>
      </aside>

      <main className="main-content">
        {children}
      </main>
    </div>
  );
}
