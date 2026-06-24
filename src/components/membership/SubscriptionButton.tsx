"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Zap } from "lucide-react";

interface SubscriptionButtonProps {
  planId: string;
  isCurrent: boolean;
  planName: string;
}

export default function SubscriptionButton({ planId, isCurrent, planName }: SubscriptionButtonProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubscribe = async () => {
    if (isCurrent) return;
    
    setLoading(true);
    try {
      const response = await fetch("/api/membership/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ planId }),
      });

      if (response.ok) {
        // Success
        router.refresh();
      } else {
        const data = await response.json();
        alert(data.message || "Failed to subscribe");
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleSubscribe}
      disabled={loading || isCurrent}
      className={`btn ${isCurrent ? 'btn-glass' : 'btn-primary'}`}
      style={{ width: '100%', marginTop: 'auto' }}
    >
      {loading ? (
        <Loader2 className="animate-spin" size={20} />
      ) : isCurrent ? (
        "Active Plan"
      ) : (
        <><Zap size={16} /> Subscribe to {planName}</>
      )}
    </button>
  );
}
