
import React, { useState, useMemo } from 'react';
import { ServiceCategory } from '../types';

interface QuoteCalculatorProps {
  category: ServiceCategory;
}

const QuoteCalculator: React.FC<QuoteCalculatorProps> = ({ category }) => {
  const [area, setArea] = useState(500);
  const [serviceType, setServiceType] = useState('Deep Cleaning');
  const [submitted, setSubmitted] = useState(false);

  const price = useMemo(() => {
    const baseRates: Record<string, number> = {
      'Deep Cleaning': 5,
      'Sofa Cleaning': 250, // per seat
      'Pest Control': 2,
      'Kitchen Deep Cleaning': 15,
      'Office Sanitation': 3
    };
    
    const rate = baseRates[serviceType] || 5;
    if (serviceType === 'Sofa Cleaning') return 1000 + (rate * 4); // assume min 4 seats
    return Math.max(1200, area * rate);
  }, [area, serviceType]);

  const services = category === ServiceCategory.HOME 
    ? ['Deep Cleaning', 'Sofa Cleaning', 'Kitchen Deep Cleaning', 'Pest Control']
    : ['Office Sanitation', 'Facade Cleaning', 'Carpet Shampooing', 'Industrial Cleaning'];

  if (submitted) {
    return (
      <div className="bg-white rounded-3xl p-8 shadow-2xl border border-blue-50 border-t-4 border-t-blue-600 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <i className="fas fa-check text-green-600 text-2xl"></i>
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-2">Estimate Sent!</h3>
        <p className="text-slate-600 mb-6">Our agent will call you within 15 minutes to confirm details and apply special cash discounts.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="text-blue-600 font-semibold hover:underline"
        >
          Calculate Another
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-8 shadow-2xl border border-blue-50 border-t-4 border-t-blue-600">
      <h3 className="text-xl font-bold text-slate-900 mb-6">
        <i className="fas fa-calculator mr-2 text-blue-500"></i>
        Get Instant Quote
      </h3>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Select Service</label>
          <div className="grid grid-cols-2 gap-2">
            {services.map(s => (
              <button
                key={s}
                onClick={() => setServiceType(s)}
                className={`py-2 px-3 rounded-lg text-xs font-medium border transition-all ${
                  serviceType === s ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-200 text-slate-500 hover:border-blue-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {serviceType !== 'Sofa Cleaning' && (
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Approx Area (Sq.Ft.)</label>
            <input 
              type="range" 
              min="200" 
              max="5000" 
              step="100"
              value={area}
              onChange={(e) => setArea(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between mt-2 text-sm text-slate-500 font-medium">
              <span>200 sqft</span>
              <span className="text-blue-600 font-bold">{area} sqft</span>
              <span>5000+ sqft</span>
            </div>
          </div>
        )}

        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <div className="flex justify-between items-center">
            <span className="text-slate-600 font-medium">Estimated Price:</span>
            <div className="text-right">
              <span className="text-3xl font-extrabold text-blue-600">₹{price}*</span>
              <p className="text-[10px] text-slate-400">Exclusive of GST</p>
            </div>
          </div>
        </div>

        <button 
          onClick={() => setSubmitted(true)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95"
        >
          Proceed to Booking
        </button>
        <p className="text-center text-xs text-slate-400">
          <i className="fas fa-info-circle mr-1"></i>
          10% Flat Discount for Cash/Online Prepayment
        </p>
      </div>
    </div>
  );
};

export default QuoteCalculator;
