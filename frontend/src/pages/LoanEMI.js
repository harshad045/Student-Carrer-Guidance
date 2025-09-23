import React, { useMemo, useState } from 'react';

const LoanEMI = () => {
  const [amount, setAmount] = useState(300000);
  const [rate, setRate] = useState(9.0);
  const [tenure, setTenure] = useState(48);

  const emi = useMemo(() => {
    const r = rate / (12 * 100);
    const n = tenure;
    return Math.round((amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
  }, [amount, rate, tenure]);

  const total = emi * tenure;
  const interest = total - amount;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Education Loan EMI Simulator</h1>
        <div className="card space-y-6">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Loan Amount (₹)</label>
            <input type="range" min="50000" max="2000000" step="10000" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full" />
            <div className="text-gray-800 font-medium">₹{amount.toLocaleString()}</div>
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Interest Rate (% p.a.)</label>
            <input type="range" min="5" max="15" step="0.1" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full" />
            <div className="text-gray-800 font-medium">{rate.toFixed(1)}%</div>
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Tenure (months)</label>
            <input type="range" min="12" max="84" step="6" value={tenure} onChange={(e) => setTenure(Number(e.target.value))} className="w-full" />
            <div className="text-gray-800 font-medium">{tenure} months</div>
          </div>
        </div>

        <div className="card mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-blue-50">
            <div className="text-sm text-gray-600">Monthly EMI</div>
            <div className="text-2xl font-bold">₹{emi.toLocaleString()}</div>
          </div>
          <div className="p-4 rounded-lg bg-green-50">
            <div className="text-sm text-gray-600">Total Interest</div>
            <div className="text-2xl font-bold">₹{Math.round(interest).toLocaleString()}</div>
          </div>
          <div className="p-4 rounded-lg bg-purple-50">
            <div className="text-sm text-gray-600">Total Payment</div>
            <div className="text-2xl font-bold">₹{Math.round(total).toLocaleString()}</div>
          </div>
        </div>

        <div className="mt-6 text-sm text-gray-600">
          Tip: Compare EMI with expected stipend/salary to plan finances.
        </div>
      </div>
    </div>
  );
};

export default LoanEMI;
