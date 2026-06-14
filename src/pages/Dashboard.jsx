import React from 'react';
import { stats, recentOrders } from '../data/mockData';
import { ShoppingBag, Users, Star, DollarSign } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white rounded-xl shadow p-6">
    <div className="flex justify-between items-start">
      <div><p className="text-gray-500 text-sm">{title}</p><p className="text-2xl font-bold mt-1">{value}</p></div>
      <Icon className={`w-8 h-8 text-${color}`} />
    </div>
  </div>
);

export const Dashboard = () => {
  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Orders" value={stats.totalOrders} icon={ShoppingBag} color="primary" />
        <StatCard title="Customers" value={stats.totalCustomers} icon={Users} color="blue-500" />
        <StatCard title="Avg Rating" value={stats.avgRating} icon={Star} color="yellow-500" />
        <StatCard title="Monthly Sales" value={`₦${stats.monthlySales.toLocaleString()}`} icon={DollarSign} color="green-500" />
      </div>
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr><th className="p-2 text-left">Order ID</th><th>Customer</th><th>Amount</th><th>Status</th></tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order.id} className="border-t">
                  <td className="p-2">{order.id}</td>
                  <td>{order.customer}</td>
                  <td>₦{order.amount.toLocaleString()}</td>
                  <td><span className={`px-2 py-1 rounded-full text-xs ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : order.status === 'Processing' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{order.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};