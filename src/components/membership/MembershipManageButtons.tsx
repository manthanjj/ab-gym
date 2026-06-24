"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, RefreshCw, XCircle } from "lucide-react";

interface MembershipManageButtonsProps {
  membershipId: string;
  status: string;
}

export default function MembershipManageButtons({ membershipId, status }: MembershipManageButtonsProps) {
  const [loading, setLoading] = useState<string | null>(null);
  const router = useRouter();

  const handleAction = async (action: "RENEW" | "CANCEL") => {
    setLoading(action);
    try {
      const response = await fetch("/api/membership/manage", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ membershipId, action }),
      });

      if (response.ok) {
        router.refresh();
      } else {
        const data = await response.json();
        alert(data.message || "Action failed");
      }
    } catch (error) {
      alert("Something went wrong");
    } finally {
      setLoading(null);
    }
  };

  if (status === "CANCELLED") {
    return (
      <div style={{ color: '#F87171', fontSize: '0.8rem', fontWeight: '600', textAlign: 'center' }}>
        MEMBERSHIP CANCELLED
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <button
        onClick={() => handleAction("RENEW")}
        disabled={!!loading}
        className="btn btn-primary"
        style={{ width: '100%', fontSize: '0.85rem', padding: '0.5rem' }}
      >
        {loading === "RENEW" ? (
          <Loader2 className="animate-spin" size={16} />
        ) : (
          <><RefreshCw size={14} /> Renew Membership</>
        )}
      </button>
      
      <button
        onClick={() => handleAction("CANCEL")}
        disabled={!!loading}
        className="btn btn-outline"
        style={{ width: '100%', fontSize: '0.85rem', padding: '0.5rem', color: '#F87171', borderColor: 'rgba(248, 113, 113, 0.2)' }}
      >
        {loading === "CANCEL" ? (
          <Loader2 className="animate-spin" size={16} />
        ) : (
          <><XCircle size={14} /> Cancel Plan</>
        )}
      </button>
    </div>
  );
}
