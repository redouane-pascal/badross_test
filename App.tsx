
import React, { useState } from 'react';
import type { DateDifference } from './types';

// Helper component for displaying result items, defined outside App to prevent re-creation on render.
interface ResultCardProps {
  value: number;
  label: string;
}

const ResultCard: React.FC<ResultCardProps> = ({ value, label }) => (
  <div className="flex flex-col items-center justify-center bg-indigo-100 p-4 rounded-lg text-center transform transition-transform hover:scale-105">
    <span className="text-4xl font-bold text-indigo-600">{value}</span>
    <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">{label}</span>
  </div>
);


function App() {
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [difference, setDifference] = useState<DateDifference | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = () => {
    if (!startDate || !endDate) {
      setError('Veuillez sélectionner les deux dates.');
      setDifference(null);
      return;
    }

    const d1 = new Date(startDate);
    const d2 = new Date(endDate);

    if (d1.getTime() > d2.getTime()) {
      setError('La date de début doit être antérieure à la date de fin.');
      setDifference(null);
      return;
    }
    
    setError(null);

    // To handle timezone issues, we work with UTC dates
    const d1UTC = new Date(Date.UTC(d1.getFullYear(), d1.getMonth(), d1.getDate()));
    const d2UTC = new Date(Date.UTC(d2.getFullYear(), d2.getMonth(), d2.getDate()));

    let years = d2UTC.getUTCFullYear() - d1UTC.getUTCFullYear();
    let months = d2UTC.getUTCMonth() - d1UTC.getUTCMonth();
    let days = d2UTC.getUTCDate() - d1UTC.getUTCDate();

    if (days < 0) {
      months--;
      const lastDayOfPrevMonth = new Date(d2UTC.getUTCFullYear(), d2UTC.getUTCMonth(), 0).getUTCDate();
      days += lastDayOfPrevMonth;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setDifference({ years, months, days });
  };

  return (
    <main className="bg-slate-900 min-h-screen w-full flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl p-6 md:p-10 space-y-8">
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">Calculateur de Durée</h1>
          <p className="text-slate-500 mt-2">Calculez la différence exacte entre deux dates.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
          <div className="space-y-2">
            <label htmlFor="start-date" className="block text-sm font-medium text-slate-600">Date de début</label>
            <input
              type="date"
              id="start-date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="end-date" className="block text-sm font-medium text-slate-600">Date de fin</label>
            <input
              type="date"
              id="end-date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </div>
        </div>

        <div>
          <button
            onClick={handleCalculate}
            className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 active:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105"
          >
            Calculer la différence
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-center" role="alert">
            <p>{error}</p>
          </div>
        )}

        {difference !== null && (
          <div className="pt-6 border-t border-slate-200 animate-fade-in">
            <h2 className="text-center text-xl font-semibold text-slate-700 mb-4">La durée est de :</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <ResultCard value={difference.years} label="Années" />
              <ResultCard value={difference.months} label="Mois" />
              <ResultCard value={difference.days} label="Jours" />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
