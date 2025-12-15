import React from 'react';

const MyDonations = () => {
  return (
    <div className="space-y-8 text-white">
      <h2 className="text-3xl font-bold">My Donations</h2>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Donated", value: "5.0 ETH", sub: "$8,600" },
          { label: "Projects Supported", value: "4", sub: "campaigns" },
          { label: "Successful Projects", value: "3", sub: "completed" },
          { label: "Total Rewards", value: "2", sub: "NFTs claimed" },
        ].map((stat, i) => (
          <div key={i} className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-2xl font-bold text-blue-400">{stat.value}</h3>
            <p className="text-white font-medium">{stat.label}</p>
            <p className="text-xs text-slate-500 mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-900/50 text-slate-400 uppercase font-medium">
            <tr>
              <th className="px-6 py-4">Campaign</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Rewards</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {/* Row 1 */}
            <tr className="hover:bg-slate-700/20 transition">
              <td className="px-6 py-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-900 rounded-md"></div>
                <div>
                  <div className="font-bold text-white">Eco-Friendly Crypto Mining</div>
                  <div className="text-xs text-slate-500">Green energy powered</div>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="text-white font-bold">1.5 ETH</div>
                <div className="text-xs text-slate-500">$2,580</div>
              </td>
              <td className="px-6 py-4 text-slate-300">Apr 12, 2023</td>
              <td className="px-6 py-4"><span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">Funded</span></td>
              <td className="px-6 py-4"><span className="bg-purple-500/20 text-purple-400 text-xs px-2 py-1 rounded">Early Access</span></td>
            </tr>
            {/* Row 2 */}
            <tr className="hover:bg-slate-700/20 transition">
              <td className="px-6 py-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-900 rounded-md"></div>
                <div>
                  <div className="font-bold text-white">DeFi Education Platform</div>
                  <div className="text-xs text-slate-500">Learn DeFi strategies</div>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="text-white font-bold">0.8 ETH</div>
                <div className="text-xs text-slate-500">$1,376</div>
              </td>
              <td className="px-6 py-4 text-slate-300">Mar 28, 2023</td>
              <td className="px-6 py-4"><span className="bg-yellow-500/20 text-yellow-400 text-xs px-2 py-1 rounded">In Progress</span></td>
              <td className="px-6 py-4"><span className="bg-slate-700 text-slate-400 text-xs px-2 py-1 rounded">None</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyDonations;