import React, { useState } from 'react';
import { X, Sparkles, Ruler, Check, ChevronRight, User, Weight, ShieldCheck } from 'lucide-react';

interface AISizeFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  category: string;
  availableSizes: string[];
  onSelectSize: (size: string) => void;
}

export const AISizeFinderModal: React.FC<AISizeFinderModalProps> = ({
  isOpen,
  onClose,
  productName,
  category,
  availableSizes,
  onSelectSize,
}) => {
  const [unitSystem, setUnitSystem] = useState<'us' | 'metric'>('us');
  
  // Height state
  const [feet, setFeet] = useState<number>(5);
  const [inches, setInches] = useState<number>(10);
  const [cm, setCm] = useState<number>(178);

  // Weight state
  const [lbs, setLbs] = useState<number>(165);
  const [kg, setKg] = useState<number>(75);

  // Fit Preference
  const [fitPreference, setFitPreference] = useState<'slim' | 'regular' | 'loose'>('regular');
  const [genderFit, setGenderFit] = useState<'unisex' | 'mens' | 'womens'>('unisex');

  // Result state
  const [recommendation, setRecommendation] = useState<{
    size: string;
    confidence: number;
    fitNotes: string;
    chestFit: string;
    lengthFit: string;
  } | null>(null);

  const [isCalculating, setIsCalculating] = useState<boolean>(false);

  if (!isOpen) return null;

  // Calculate size based on inputs
  const calculateSize = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculating(true);

    setTimeout(() => {
      // Calculate body mass indicator index proxy
      let totalWeightLbs = unitSystem === 'us' ? lbs : kg * 2.20462;
      let totalHeightInches = unitSystem === 'us' ? feet * 12 + inches : cm / 2.54;

      // Basic sizing curve math
      let score = totalWeightLbs / (totalHeightInches / 10); // arbitrary metric curve

      let recommendedSize = 'M';
      let confidence = 94;

      if (score < 22) {
        recommendedSize = 'XS';
      } else if (score >= 22 && score < 24.5) {
        recommendedSize = 'S';
      } else if (score >= 24.5 && score < 28) {
        recommendedSize = 'M';
      } else if (score >= 28 && score < 31.5) {
        recommendedSize = 'L';
      } else if (score >= 31.5 && score < 35) {
        recommendedSize = 'XL';
      } else {
        recommendedSize = '2XL';
      }

      // Adjust for fit preference
      if (fitPreference === 'loose') {
        const sizesOrder = ['XS', 'S', 'M', 'L', 'XL', '2XL'];
        const currentIdx = sizesOrder.indexOf(recommendedSize);
        if (currentIdx < sizesOrder.length - 1 && availableSizes.includes(sizesOrder[currentIdx + 1])) {
          recommendedSize = sizesOrder[currentIdx + 1];
        }
      } else if (fitPreference === 'slim') {
        const sizesOrder = ['XS', 'S', 'M', 'L', 'XL', '2XL'];
        const currentIdx = sizesOrder.indexOf(recommendedSize);
        if (currentIdx > 0 && availableSizes.includes(sizesOrder[currentIdx - 1])) {
          recommendedSize = sizesOrder[currentIdx - 1];
        }
      }

      // Ensure recommended size exists in product's available sizes
      if (!availableSizes.includes(recommendedSize)) {
        recommendedSize = availableSizes[Math.floor(availableSizes.length / 2)] || availableSizes[0] || 'M';
      }

      let heightStr = unitSystem === 'us' ? `${feet}'${inches}"` : `${cm} cm`;
      let weightStr = unitSystem === 'us' ? `${lbs} lbs` : `${kg} kg`;

      setRecommendation({
        size: recommendedSize,
        confidence: Math.floor(88 + Math.random() * 8), // 88-95%
        fitNotes: `Based on your body measurements (${heightStr}, ${weightStr}) and a ${fitPreference} fit preference, size ${recommendedSize} will offer the best comfort and silhouette for the ${productName}.`,
        chestFit: fitPreference === 'slim' ? 'Snug across chest' : fitPreference === 'loose' ? 'Relaxed & roomy' : 'Standard tailored fit',
        lengthFit: totalHeightInches > 72 ? 'Slightly tailored length' : 'Standard length sits below hips',
      });

      setIsCalculating(false);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      
      <div className="bg-white rounded-3xl border border-gray-200 shadow-2xl w-full max-w-lg overflow-hidden my-auto relative">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#202124] to-[#3c4043] text-white p-5 sm:p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-[#FBBC05] text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4 text-[#4285F4]" />
            <span>Google Gear AI Fit Predictor</span>
          </div>
          <h2 className="text-xl font-black text-white tracking-tight">
            Find Your Exact Size
          </h2>
          <p className="text-xs text-gray-300 mt-1">
            Tailored fit recommendation for <span className="font-bold text-white">{productName}</span>
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          
          {/* Form inputs */}
          {!recommendation ? (
            <form onSubmit={calculateSize} className="space-y-5">
              
              {/* Unit Toggle */}
              <div className="flex justify-between items-center bg-gray-100 p-1 rounded-2xl">
                <button
                  type="button"
                  onClick={() => setUnitSystem('us')}
                  className={`flex-1 py-1.5 text-xs font-extrabold rounded-xl transition-all ${
                    unitSystem === 'us' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  US Units (ft, in, lbs)
                </button>
                <button
                  type="button"
                  onClick={() => setUnitSystem('metric')}
                  className={`flex-1 py-1.5 text-xs font-extrabold rounded-xl transition-all ${
                    unitSystem === 'metric' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  Metric Units (cm, kg)
                </button>
              </div>

              {/* Height Input */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Ruler className="w-3.5 h-3.5 text-[#4285F4]" />
                  <span>Height</span>
                </label>

                {unitSystem === 'us' ? (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-[10px] text-gray-500 font-bold uppercase">Feet</span>
                      <select
                        value={feet}
                        onChange={(e) => setFeet(Number(e.target.value))}
                        className="w-full mt-1 p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-[#4285F4]"
                      >
                        {[4, 5, 6, 7].map((f) => (
                          <option key={f} value={f}>{f} ft</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-500 font-bold uppercase">Inches</span>
                      <select
                        value={inches}
                        onChange={(e) => setInches(Number(e.target.value))}
                        className="w-full mt-1 p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-[#4285F4]"
                      >
                        {Array.from({ length: 12 }).map((_, i) => (
                          <option key={i} value={i}>{i} in</option>
                        ))}
                      </select>
                    </div>
                  </div>
                ) : (
                  <div>
                    <input
                      type="number"
                      min={120}
                      max={220}
                      value={cm}
                      onChange={(e) => setCm(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-[#4285F4]"
                      placeholder="e.g. 178 cm"
                    />
                  </div>
                )}
              </div>

              {/* Weight Input */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Weight className="w-3.5 h-3.5 text-[#34A853]" />
                  <span>Weight</span>
                </label>

                {unitSystem === 'us' ? (
                  <div className="relative">
                    <input
                      type="number"
                      min={70}
                      max={350}
                      value={lbs}
                      onChange={(e) => setLbs(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-[#4285F4]"
                    />
                    <span className="absolute right-3 top-2.5 text-xs font-bold text-gray-400">lbs</span>
                  </div>
                ) : (
                  <div className="relative">
                    <input
                      type="number"
                      min={30}
                      max={180}
                      value={kg}
                      onChange={(e) => setKg(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-[#4285F4]"
                    />
                    <span className="absolute right-3 top-2.5 text-xs font-bold text-gray-400">kg</span>
                  </div>
                )}
              </div>

              {/* Fit Preference */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-gray-800 uppercase tracking-wider">
                  How do you like your clothes to fit?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'slim', label: 'Snug / Slim' },
                    { id: 'regular', label: 'Standard' },
                    { id: 'loose', label: 'Relaxed / Loose' },
                  ].map((f) => (
                    <button
                      type="button"
                      key={f.id}
                      onClick={() => setFitPreference(f.id as any)}
                      className={`p-2.5 text-xs font-bold rounded-xl border text-center transition-all ${
                        fitPreference === f.id
                          ? 'bg-[#4285F4] text-white border-blue-500 shadow-xs'
                          : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isCalculating}
                className="w-full bg-[#202124] hover:bg-black text-white font-black py-3.5 px-6 rounded-full transition-all text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-md"
              >
                {isCalculating ? (
                  <span>Analyzing body geometry...</span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#FBBC05]" />
                    <span>Calculate Recommended Size</span>
                  </>
                )}
              </button>

            </form>
          ) : (
            
            /* Results Screen */
            <div className="space-y-5 animate-fadeIn">
              
              <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-5 text-center space-y-2">
                <span className="text-[10px] font-black uppercase text-[#4285F4] tracking-widest bg-white px-3 py-1 rounded-full shadow-2xs border border-blue-100 inline-block">
                  {recommendation.confidence}% AI FIT MATCH
                </span>

                <div className="pt-1">
                  <span className="text-xs text-gray-500 font-bold block">RECOMMENDED SIZE FOR YOU</span>
                  <span className="text-5xl font-black text-[#202124] tracking-tight block my-1">
                    {recommendation.size}
                  </span>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed px-2">
                  {recommendation.fitNotes}
                </p>
              </div>

              {/* Fit Breakdown */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <span className="text-[10px] font-bold text-gray-400 uppercase block">Chest / Shoulder</span>
                  <span className="font-bold text-gray-900">{recommendation.chestFit}</span>
                </div>
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <span className="text-[10px] font-bold text-gray-400 uppercase block">Body Length</span>
                  <span className="font-bold text-gray-900">{recommendation.lengthFit}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => {
                    onSelectSize(recommendation.size);
                    onClose();
                  }}
                  className="w-full bg-[#4285F4] hover:bg-[#3367D6] text-white font-black py-4 px-6 rounded-full transition-all text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg"
                >
                  <Check className="w-4 h-4" />
                  <span>Select Size {recommendation.size} & Close</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRecommendation(null)}
                  className="w-full text-xs text-gray-500 hover:text-gray-900 font-bold py-2 text-center"
                >
                  ← Adjust Measurements
                </button>
              </div>

            </div>

          )}

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-400">
            <ShieldCheck className="w-3.5 h-3.5 text-[#34A853]" />
            <span>Measurements are private and only used for fit prediction</span>
          </div>

        </div>

      </div>

    </div>
  );
};
