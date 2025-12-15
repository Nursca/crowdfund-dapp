import React from 'react';
import { LayoutDashboard, Compass, PlusCircle, Info, History, Wallet, Home } from 'lucide-react';

const Sidebar = ({ activePage, setActivePage }) => {
  const menuItems = [
    { name: 'Home', icon: Home, id: 'home' },
    { name: 'Dashboard', icon: LayoutDashboard, id: 'dashboard' },
    { name: 'Explore', icon: Compass, id: 'explore' },
    { name: 'Create Campaign', icon: PlusCircle, id: 'create' },
    { name: 'Campaign Details', icon: Info, id: 'details' },
    { name: 'My Donations', icon: History, id: 'donations' },
  ];

  return (
    <div className="w-64 h-screen bg-slate-900 border-r border-slate-800 flex flex-col fixed left-0 top-0">
      {/* Logo */}
      <div className="p-6 flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">C</div>
        <h1 className="text-xl font-bold text-white">crowd<span className="text-blue-500">FUND</span></h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activePage === item.id 
                ? 'bg-blue-600/10 text-blue-500 border-l-4 border-blue-500' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.name}</span>
          </button>
        ))}
      </nav>

      {/* Wallet Connection (Mock) */}
      <div className="p-4 border-t border-slate-800">
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
          <Wallet size={18} />
          <span>Connect Wallet</span>
        </button>
      </div>
    </div>
  );
};

export const Layout = ({ children, activePage, setActivePage }) => {
  return (
    <div className="min-h-screen bg-slate-950 font-sans flex">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};