"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

interface DashboardData {
  user: {
    id: string;
    name: string;
    email: string;
    phone: string;
    referralCode: string;
    rank: string;
    totalPoints: number;
    activePoints: number;
    isActive: boolean;
    bundle: { name: string; price: number; points: number } | null;
    referredBy: { name: string; referralCode: string } | null;
    createdAt: string;
  };
  referrals: {
    id: string;
    name: string;
    rank: string;
    activePoints: number;
    isActive: boolean;
    bundle: { name: string } | null;
    referralCount: number;
  }[];
  stats: {
    directReferrals: number;
    teamSize: number;
    teamPoints: number;
    personalPoints: number;
  };
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }
    if (status === "authenticated") {
      fetch("/api/dashboard")
        .then((res) => res.json())
        .then((d) => {
          setData(d);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [status, router]);

  if (loading || !data) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const referralLink = `${typeof window !== "undefined" ? window.location.origin : ""}/register?ref=${data.user.referralCode}`;

  const copyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const rankColors: Record<string, string> = {
    Consultant: "bg-gray-100 text-gray-800",
    "Assistant Manager": "bg-blue-100 text-blue-800",
    Manager: "bg-green-100 text-green-800",
    "Senior Manager": "bg-purple-100 text-purple-800",
    Director: "bg-yellow-100 text-yellow-800",
  };

  return (
    <div className="bg-gray-50 min-h-[80vh] py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary-dark">
            Welcome back, {data.user.name}!
          </h1>
          <p className="text-gray-600">Here&apos;s your business overview</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-sm text-gray-500 mb-1">Your Rank</div>
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${rankColors[data.user.rank] || "bg-gray-100"}`}>
              {data.user.rank}
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-sm text-gray-500 mb-1">Active Points</div>
            <div className="text-2xl font-bold text-primary">{data.user.activePoints}</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-sm text-gray-500 mb-1">Direct Referrals</div>
            <div className="text-2xl font-bold text-primary">{data.stats.directReferrals}</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-sm text-gray-500 mb-1">Total Team Size</div>
            <div className="text-2xl font-bold text-primary">{data.stats.teamSize}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Referral Link */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h2 className="text-lg font-bold text-primary-dark mb-4">Your Referral Link</h2>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={referralLink}
                  readOnly
                  className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                />
                <button
                  onClick={copyLink}
                  className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-light transition whitespace-nowrap"
                >
                  {copied ? "Copied!" : "Copy Link"}
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Referral Code: <span className="font-mono font-bold text-primary">{data.user.referralCode}</span>
              </p>
            </div>

            {/* Team Members */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-primary-dark mb-4">
                Your Direct Referrals ({data.referrals.length})
              </h2>
              {data.referrals.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p>No referrals yet. Share your referral link to grow your team!</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-2 font-semibold text-gray-600">Name</th>
                        <th className="text-left py-3 px-2 font-semibold text-gray-600">Rank</th>
                        <th className="text-left py-3 px-2 font-semibold text-gray-600">Points</th>
                        <th className="text-left py-3 px-2 font-semibold text-gray-600">Bundle</th>
                        <th className="text-left py-3 px-2 font-semibold text-gray-600">Team</th>
                        <th className="text-left py-3 px-2 font-semibold text-gray-600">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.referrals.map((ref) => (
                        <tr key={ref.id} className="border-b border-gray-100">
                          <td className="py-3 px-2 font-medium">{ref.name}</td>
                          <td className="py-3 px-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${rankColors[ref.rank] || "bg-gray-100"}`}>
                              {ref.rank}
                            </span>
                          </td>
                          <td className="py-3 px-2">{ref.activePoints}</td>
                          <td className="py-3 px-2">{ref.bundle?.name || "-"}</td>
                          <td className="py-3 px-2">{ref.referralCount}</td>
                          <td className="py-3 px-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${ref.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                              {ref.isActive ? "Active" : "Inactive"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-primary-dark mb-4">Your Profile</h2>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-500">Email:</span>
                  <span className="ml-2 font-medium">{data.user.email}</span>
                </div>
                <div>
                  <span className="text-gray-500">Phone:</span>
                  <span className="ml-2 font-medium">{data.user.phone || "Not set"}</span>
                </div>
                <div>
                  <span className="text-gray-500">Bundle:</span>
                  <span className="ml-2 font-medium">{data.user.bundle?.name || "None"}</span>
                </div>
                <div>
                  <span className="text-gray-500">Referred By:</span>
                  <span className="ml-2 font-medium">{data.user.referredBy?.name || "Direct"}</span>
                </div>
                <div>
                  <span className="text-gray-500">Joined:</span>
                  <span className="ml-2 font-medium">{new Date(data.user.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Points Breakdown */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-primary-dark mb-4">Points Overview</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">Personal Points</span>
                  <span className="font-bold">{data.stats.personalPoints}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Team Points</span>
                  <span className="font-bold">{data.stats.teamPoints}</span>
                </div>
                <div className="border-t pt-3 flex justify-between">
                  <span className="text-gray-700 font-semibold">Total Network Points</span>
                  <span className="font-bold text-primary">
                    {data.stats.personalPoints + data.stats.teamPoints}
                  </span>
                </div>
              </div>
            </div>

            {/* Rank Progress */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-primary-dark mb-4">Rank Progress</h2>
              <div className="space-y-2">
                {["Consultant", "Assistant Manager", "Manager", "Senior Manager", "Director"].map((rank) => (
                  <div
                    key={rank}
                    className={`px-3 py-2 rounded-lg text-sm ${
                      data.user.rank === rank
                        ? "bg-primary text-white font-semibold"
                        : "bg-gray-50 text-gray-500"
                    }`}
                  >
                    {rank}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
