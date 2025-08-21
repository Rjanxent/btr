import React from 'react';
import seal from './assets/seal.png';

function AssetDashboard() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="bg-yellow-300 border border-yellow-300 flex items-center justify-center relative p-2">
        <div className="absolute left-24 flex items-center h-full">
          <img src={seal} alt="Seal Logo" className="h-16 w-16 object-contain" />
        </div>
        <div className="text-center">
          <div className="text-green-900 text-sm font-serif tracking-wide">
            REPUBLIC OF THE PHILIPPINES
          </div>
          <div className="text-blue-900 text-2xl font-bold font-serif tracking-wider">
            BUREAU OF THE TREASURY
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 p-4 space-x-4">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-200 p-4 rounded-lg shadow-md flex-shrink-0 flex flex-col justify-between">
          <div>
            <div className="p-3 mb-4 bg-white rounded-md shadow-sm h-10">repairTeam@gmail.com</div>
            <div className="space-y-3">
              <div className="p-3 bg-white rounded-md shadow-sm h-10">Dashboard</div>
              <div className="p-3 bg-white rounded-md shadow-sm h-10">Calendar</div>
            </div>
          </div>
          <div className="mt-auto">
            <div className="flex items-center justify-center p-3 bg-white rounded-md shadow-sm h-10">Sign Out</div>
          </div>
        </aside>

        {/* Asset List Section */}
        <section className="flex-1 bg-gray-100 p-6 rounded-lg shadow-inner">
          {/* Search and Sort */}
          <div className="flex justify-between items-center mb-6">   
            <input
              type="text"
              placeholder="Search assets..."
              className="p-2 border border-gray-300 rounded-md w-1/2"
            />
            <select className="p-2 border border-gray-300 rounded-md" defaultValue="">
            <option value="" disabled hidden>Sort by</option>
            <option value="article">Article</option>
            <option value="serviceType">Service Type</option>
            </select>

          </div>

          {/* Asset Entry */}
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold mb-2">AIRCONDITIONER</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><strong>Description:</strong> Model 42CSH018308/38CSH01830</div>
              <div><strong>Remarks:</strong> --</div>
              <div><strong>Maintenance Company:</strong> Juan Repairs LLC.</div>
              <div><strong>Service Type:</strong> Appliances</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AssetDashboard;
