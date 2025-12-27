import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, DollarSign, ShoppingBag, Activity, Menu, Bell, Search } from 'lucide-react';

const data = [
  { name: 'Jan', revenu: 4000, visites: 2400 },
  { name: 'Fév', revenu: 3000, visites: 1398 },
  { name: 'Mar', revenu: 2000, visites: 9800 },
  { name: 'Avr', revenu: 2780, visites: 3908 },
  { name: 'Mai', revenu: 1890, visites: 4800 },
  { name: 'Juin', revenu: 2390, visites: 3800 },
  { name: 'Juil', revenu: 3490, visites: 4300 },
];

const recentOrders = [
  { id: 1, user: "Thomas Durant", status: "Payé", amount: "120.00€", date: "2 mins" },
  { id: 2, user: "Sarah Croche", status: "En attente", amount: "75.50€", date: "15 mins" },
  { id: 3, user: "Marc Assin", status: "Annulé", amount: "350.00€", date: "1 heure" },
  { id: 4, user: "Elie Copter", status: "Payé", amount: "210.20€", date: "3 heures" },
];

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
    <div className={`p-4 rounded-full ${color} bg-opacity-20`}>
      <Icon size={24} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-gray-500 text-sm">{title}</p>
      <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
    </div>
  </div>
);

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white hidden md:flex flex-col">
        <div className="p-6 text-2xl font-bold text-indigo-400">SaaS Admin</div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-indigo-600 rounded-lg text-white">
            <Activity size={20} /> Tableau de bord
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-slate-800 rounded-lg hover:text-white transition">
            <Users size={20} /> Utilisateurs
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-slate-800 rounded-lg hover:text-white transition">
            <ShoppingBag size={20} /> Commandes
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-slate-800 rounded-lg hover:text-white transition">
            <DollarSign size={20} /> Finances
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        
        {/* Header */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-8">
          <div className="flex items-center gap-4 text-gray-500">
            <Menu className="md:hidden cursor-pointer" />
            <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg">
              <Search size={18} />
              <input type="text" placeholder="Rechercher..." className="bg-transparent outline-none text-sm" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Bell size={20} className="text-gray-500 cursor-pointer hover:text-indigo-600" />
            <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">A</div>
          </div>
        </header>

        {/* Scrollable Dashboard */}
        <div className="flex-1 overflow-auto p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-800">Vue d'ensemble</h1>
            <p className="text-gray-500">Voici ce qui se passe sur votre plateforme aujourd'hui.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard title="Revenu Total" value="54,230€" icon={DollarSign} color="bg-green-500" />
            <StatCard title="Nouveaux Clients" value="1,203" icon={Users} color="bg-blue-500" />
            <StatCard title="Commandes" value="432" icon={ShoppingBag} color="bg-orange-500" />
            <StatCard title="Taux de Rebond" value="12.5%" icon={Activity} color="bg-red-500" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Évolution du Revenu</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                    <XAxis dataKey="name" stroke="#888" />
                    <YAxis stroke="#888" />
                    <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px' }} />
                    <Line type="monotone" dataKey="revenu" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Dernières Commandes</h3>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition">
                    <div>
                      <p className="font-medium text-gray-800">{order.user}</p>
                      <p className="text-xs text-gray-500">{order.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-indigo-600">{order.amount}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        order.status === 'Payé' ? 'bg-green-100 text-green-700' : 
                        order.status === 'Annulé' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}