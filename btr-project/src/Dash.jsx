import React from 'react';
import seal from './assets/seal.png';

function Dashboard() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth(); // 0-indexed
  const firstDay = new Date(year, month, 1).getDay(); // Day of week (0 = Sunday)
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null); // Empty slots before the 1st
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Top Bar */}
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

      {/* Content area */}
      <main className="flex flex-1 p-4 space-x-4">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-200 p-4 rounded-lg shadow-md flex-shrink-0 flex flex-col justify-between">
          <div>
            <div className="p-3 mb-4 bg-white rounded-md shadow-sm h-10">RepairTeam@gmail.com</div>
            <div className="space-y-3">
              <div className="p-3 bg-white rounded-md shadow-sm h-10">Dashboard</div>
              <div className="p-3 bg-white rounded-md shadow-sm h-10">Message</div>
              <div className="p-3 bg-white rounded-md shadow-sm h-10">Settings</div>
            </div>
          </div>
          <div className="mt-auto">
            <div className="flex items-center justify-center p-3 bg-white rounded-md shadow-sm h-10">Sign Out</div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 grid grid-cols-2 gap-4">
          {/* Left Column */}
          <div className="space-y-4">
            <div className="p-4 bg-gray-200 rounded-lg shadow-sm h-32">Asset to be repaired</div>
            <div className="p-4 bg-gray-200 rounded-lg shadow-md">
              <div className="flex items-center justify-center p-3 h-6 w-24 rounded-sm mb-4">Reminders</div>
              <div className="space-y-2">
                <div className="h-16 bg-white rounded-md"></div>
                <div className="h-16 bg-white rounded-md"></div>
                <div className="h-16 bg-white rounded-md"></div>
              </div>
            </div>
          </div>

          {/* Calendar */}
          <div>
            <div className="p-4 bg-white rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-2 text-center">
                {today.toLocaleString('default', { month: 'long' })} {year}
              </h3>
              <div className="grid grid-cols-7 gap-1 text-center text-sm font-medium text-gray-700 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day}>{day}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-sm">
                {calendarDays.map((day, i) => (
                  <div
                    key={i}
                    className={`h-10 w-10 flex items-center justify-center rounded-sm ${
                      day === today.getDate() ? 'bg-yellow-300 font-bold' : 'bg-gray-200'
                    }`}
                  >
                    {day || ''}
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

export default Dashboard;
