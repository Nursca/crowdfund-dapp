import React from 'react';
import { Clock, Users } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="space-y-8 text-white">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Dashboard</h2>
        <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
          <p className="text-xs text-slate-400">Account Balance</p>
          <p className="text-lg font-bold">2.45 ETH <span className="text-slate-500 text-sm">($4,210)</span></p>
        </div>
      </div>

      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700">
        <h3 className="text-xl font-semibold mb-2">Welcome back, <span className="text-blue-500">0x9f8...3f21</span></h3>
        <p className="text-slate-400">Here's an overview of your campaigns and recent activity.</p>
      </div>

      {/* My Campaigns Section */}
      <div>
        <h3 className="text-xl font-bold mb-4">My Campaigns</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Card 1: Active */}
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <div className="flex justify-between mb-2">
              <h4 className="font-bold text-lg">NFT Art Gallery</h4>
              <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded-full">Active</span>
            </div>
            <p className="text-slate-400 text-sm mb-4">Digital art platform for emerging NFT artists</p>
            
            <div className="flex justify-between text-sm mb-1">
              <span className="text-blue-400 font-semibold">Raised: 45.2 ETH</span>
              <span className="text-slate-400">Goal: 80 ETH</span>
            </div>
            <div className="w-full bg-slate-700 h-2 rounded-full mb-4">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '56%' }}></div>
            </div>
            
            <div className="flex justify-between text-slate-400 text-sm">
              <div className="flex items-center gap-1"><Users size={14} /> 142 backers</div>
              <div className="flex items-center gap-1"><Clock size={14} /> 32 days left</div>
            </div>
          </div>

          {/* Card 2: Draft */}
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 opacity-75">
            <div className="flex justify-between mb-2">
              <h4 className="font-bold text-lg">DAO Governance Tool</h4>
              <span className="bg-slate-600/20 text-slate-400 text-xs px-2 py-1 rounded-full">Draft</span>
            </div>
            <p className="text-slate-400 text-sm mb-4">Platform for decentralized autonomous organizations</p>
            
            <div className="flex justify-between text-sm mb-1">
              <span className="text-slate-400">Raised: 0 ETH</span>
              <span className="text-slate-400">Goal: 50 ETH</span>
            </div>
            <div className="w-full bg-slate-700 h-2 rounded-full mb-4"></div>
            
            <div className="flex justify-between text-slate-400 text-sm">
              <div className="flex items-center gap-1"><Users size={14} /> 0 backers</div>
              <div className="text-slate-500 italic">Not launched</div>
            </div>
          </div>

        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
        <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="p-4 border-b border-slate-700 grid grid-cols-12 text-slate-400 text-sm">
            <div className="col-span-6">Transaction</div>
            <div className="col-span-2">Amount</div>
            <div className="col-span-2">Date</div>
            <div className="col-span-2 text-right">Status</div>
          </div>
          {/* Item 1 */}
          <div className="p-4 border-b border-slate-700/50 grid grid-cols-12 items-center hover:bg-slate-700/30 transition">
            <div className="col-span-6 flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-500">💸</div>
              <div>
                <p className="font-medium text-white">Donation to "Eco Mining"</p>
                <p className="text-xs text-slate-500">Tx: 0x8f9a...</p>
              </div>
            </div>
            <div className="col-span-2">
              <p className="text-white">1.5 ETH</p>
              <p className="text-xs text-slate-500">$2,580</p>
            </div>
            <div className="col-span-2 text-slate-400 text-sm">2 days ago</div>
            <div className="col-span-2 text-right"><span className="text-green-400 text-xs bg-green-900/30 px-2 py-1 rounded">Confirmed</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;