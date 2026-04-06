"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

interface User {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  referralCode: string;
  rank: string;
  totalPoints: number;
  activePoints: number;
  isActive: boolean;
  createdAt: string;
  bundle: { name: string; price: number } | null;
  referredBy: { name: string; referralCode: string } | null;
  _count: { referrals: number };
}

interface Order {
  id: string;
  amount: number;
  points: number;
  status: string;
  createdAt: string;
  user: { name: string; email: string };
  bundle: { name: string; price: number; points: number };
}

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [tab, setTab] = useState<"users" | "orders">("users");
  const [users, setUsers] = useState<User[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState({ totalUsers: 0, activeUsers: 0, totalPoints: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }
    if (status === "authenticated") {
      const role = (session?.user as { role?: string })?.role;
      if (role !== "admin") {
        router.push("/dashboard");
        return;
      }
      loadData();
    }
  }, [status, session, router]);

  const loadData = async () => {
    try {
      const [usersRes, ordersRes] = await Promise.all([
        fetch("/api/admin/users"),
        fetch("/api/admin/orders"),
      ]);
      const usersData = await usersRes.json();
      const ordersData = await ordersRes.json();
      setUsers(usersData.users || []);
      setStats(usersData.stats || { totalUsers: 0, activeUsers: 0, totalPoints: 0 });
      setOrders(ordersData || []);
    } catch (err) {
      console.error("Failed to load admin data", err);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, status: newStatus }),
    });
    loadData();
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-[80vh] py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-primary-dark mb-8">Admin Dashboard</h1>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-sm text-gray-500">Total Users</div>
            <div className="text-3xl font-bold text-primary">{stats.totalUsers}</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-sm text-gray-500">Active Users</div>
            <div className="text-3xl font-bold text-green-600">{stats.activeUsers}</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-sm text-gray-500">Total Points Issued</div>
            <div className="text-3xl font-bold text-gold">{stats.totalPoints}</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setTab("users")}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              tab === "users" ? "bg-primary text-white" : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            Users ({users.length})
          </button>
          <button
            onClick={() => setTab("orders")}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              tab === "orders" ? "bg-primary text-white" : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            Orders ({orders.length})
          </button>
        </div>

        {/* Users Tab */}
        {tab === "users" && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b">
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">Name</th>
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">Email</th>
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">Referral Code</th>
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">Rank</th>
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">Points</th>
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">Bundle</th>
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">Referred By</th>
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">Referrals</th>
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">Status</th>
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{user.name}</td>
                      <td className="py-3 px-4">{user.email}</td>
                      <td className="py-3 px-4 font-mono text-xs">{user.referralCode}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                          {user.rank}
                        </span>
                      </td>
                      <td className="py-3 px-4">{user.activePoints}</td>
                      <td className="py-3 px-4">{user.bundle?.name || "-"}</td>
                      <td className="py-3 px-4">{user.referredBy?.name || "Direct"}</td>
                      <td className="py-3 px-4">{user._count.referrals}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                          {user.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs">{new Date(user.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {tab === "orders" && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b">
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">User</th>
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">Bundle</th>
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">Amount</th>
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">Points</th>
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">Status</th>
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">Date</th>
                    <th className="py-3 px-4 text-left font-semibold text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="font-medium">{order.user.name}</div>
                        <div className="text-xs text-gray-500">{order.user.email}</div>
                      </td>
                      <td className="py-3 px-4">{order.bundle.name}</td>
                      <td className="py-3 px-4 font-semibold">PKR {order.amount.toLocaleString()}</td>
                      <td className="py-3 px-4">{order.points}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          order.status === "completed" ? "bg-green-100 text-green-700" :
                          order.status === "pending" ? "bg-yellow-100 text-yellow-700" :
                          "bg-red-100 text-red-700"
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs">{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td className="py-3 px-4">
                        {order.status === "pending" && (
                          <div className="flex gap-1">
                            <button
                              onClick={() => updateOrderStatus(order.id, "completed")}
                              className="px-3 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold hover:bg-green-200"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => updateOrderStatus(order.id, "rejected")}
                              className="px-3 py-1 bg-red-100 text-red-700 rounded text-xs font-semibold hover:bg-red-200"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
