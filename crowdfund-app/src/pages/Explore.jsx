import React, { useState } from 'react';
import { Search, Users, Clock } from 'lucide-react';

const Explore = () => {
  const [filter, setFilter] = useState('All');

  // Dummy Data for cards
  const campaigns = [
    { title: "Eco-Friendly Crypto Mining", raised: 124.85, goal: 200, backers: 142, days: 42, color: "bg-blue-900" },
    { title: "DeFi Education Platform", raised: 89.2, goal: 100, backers: 98, days: 18, color: "bg-purple-900" },
    { title: "Web3 Game Development", raised: 312.45, goal: 500, backers: 210, days: 65, color: "bg-teal-900" },
  ];

  return (
    <div className="space-y-8 text-white">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-3xl font-bold">Explore Campaigns</h2>
        
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search campaigns..." 
              className="bg-slate-800 border border-slate-700 text-white pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:border-blue-500 w-64"
            />
          </div>
          <div className="bg-slate-800 p-1 rounded-lg border border-slate-700 flex">
            {['All', 'Active', 'Completed'].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1 rounded-md text-sm transition ${filter === f ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {campaigns.map((camp, idx) => (
          <div key={idx} className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-blue-500/50 transition group">
            {/* Image Placeholder */}
            <div className={`h-40 w-full ${camp.color} relative`}>
                <div className="absolute top-4 right-4 bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded backdrop-blur-md">Active</div>
            </div>
            
            <div className="p-5">
              <h3 className="font-bold text-lg mb-2">{camp.title}</h3>
              <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                A revolutionary project aiming to change the landscape of Web3 crowdfunding...
              </p>

              {/* Progress */}
              <div className="flex justify-between text-xs mb-1">
                <span className="text-white font-bold">Raised: {camp.raised} ETH</span>
                <span className="text-slate-400">Goal: {camp.goal} ETH</span>
              </div>
              <div className="w-full bg-slate-700 h-2 rounded-full mb-4">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${(camp.raised / camp.goal) * 100}%` }}></div>
              </div>

              {/* Footer */}
              <div className="flex justify-between items-center pt-4 border-t border-slate-700">
                <div className="text-xs text-slate-400 space-y-1">
                  <div className="flex items-center gap-1"><Users size={12} /> {camp.backers} backers</div>
                  <div className="flex items-center gap-1"><Clock size={12} /> {camp.days} days left</div>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg transition">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;