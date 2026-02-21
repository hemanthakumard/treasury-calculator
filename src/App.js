import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, 
  LineElement, Title, Tooltip, Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function TreasuryApp() {
  const [investedAmount, setInvestedAmount] = useState(10000);
  const [rate, setRate] = useState(5.25);
  const [termDays, setTermDays] = useState(91);

  // Math Logic
  const price = investedAmount * (1 - (rate / 100 * termDays / 360));
  const profit = investedAmount - price;
  const bey = ((investedAmount - price) / price) * (365 / termDays) * 100;

  const chartData = {
    labels: ['Start', 'Month 1', 'Month 2', 'Maturity'],
    datasets: [{
      label: 'Investment Growth',
      data: [price, price + (profit * 0.3), price + (profit * 0.6), investedAmount],
      borderColor: '#3b82f6',
      tension: 0.3,
      fill: true,
    }]
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-800">TreasuryFlow <span className="text-blue-600">v1.0</span></h1>
        <p className="text-slate-500">Real-time T-Bill & Bond Tracking Dashboard</p>
      </header>

      {/* KPI Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Tile title="Purchase Price" value={`$${price.toLocaleString(undefined, {maximumFractionDigits: 2})}`} sub="Discounted Cost" />
        <Tile title="Projected Profit" value={`$${profit.toLocaleString(undefined, {maximumFractionDigits: 2})}`} sub="At Maturity" color="text-green-600" />
        <Tile title="Yield (BEY)" value={`${bey.toFixed(3)}%`} sub="Bond Equiv. Yield" color="text-blue-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Controls */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold mb-4">Investment Parameters</h2>
          <div className="space-y-4">
            <Input label="Face Value ($)" value={investedAmount} func={setInvestedAmount} />
            <Input label="Discount Rate (%)" value={rate} func={setRate} step="0.01" />
            <Input label="Days to Maturity" value={termDays} func={setTermDays} />
          </div>
          
          <div className="mt-8 p-4 bg-slate-100 rounded-xl">
            <h3 className="font-bold text-sm uppercase text-slate-500 mb-2">Break-Even Point (BEP)</h3>
            <p className="text-sm">To beat this T-Bill, a high-yield savings account must offer at least <span className="font-bold text-blue-600">{bey.toFixed(2)}%</span> APY to compensate for state tax exemptions.</p>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold mb-4">Maturity Timeline</h2>
          <Line data={chartData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
        </div>
      </div>
    </div>
  );
}

// Sub-components for clean code
function Tile({ title, value, sub, color = "text-slate-800" }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 border-b-4 border-b-blue-500">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{title}</p>
      <p className={`text-3xl font-black mt-1 ${color}`}>{value}</p>
      <p className="text-xs text-slate-400 mt-1">{sub}</p>
    </div>
  );
}

function Input({ label, value, func, step = "1" }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-600 mb-1">{label}</label>
      <input type="number" step={step} value={value} onChange={(e) => func(parseFloat(e.target.value) || 0)} 
        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
    </div>
  );
}
