import React from 'react';
import { getAreas, getLevels, TRANSLATIONS } from '../constants';
import { DetectionLevel, DetectionArea, Language } from '../types';
import { Dog, CheckCircle2 } from 'lucide-react';

interface SelectionFormProps {
  selectedLevel: DetectionLevel | null;
  selectedArea: DetectionArea | null;
  onSelectLevel: (level: DetectionLevel) => void;
  onSelectArea: (area: DetectionArea) => void;
  onSubmit: () => void;
  isGenerating: boolean;
  language: Language;
}

export const SelectionForm: React.FC<SelectionFormProps> = ({
  selectedLevel,
  selectedArea,
  onSelectLevel,
  onSelectArea,
  onSubmit,
  isGenerating,
  language
}) => {
  const t = TRANSLATIONS[language];
  const levels = getLevels(language);
  const areas = getAreas(language);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Introduction */}
      <div className="text-center space-y-2">
        <div className="mx-auto w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center shadow-lg mb-4">
          <Dog className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{t.title}</h1>
        <p className="text-slate-500 max-w-md mx-auto">
          {t.subtitle}
        </p>
      </div>

      {/* Level Selection */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-xs">1</span>
          {t.chooseLevel}
        </h2>
        <div className="grid gap-3">
          {levels.map((level) => (
            <button
              key={level.value}
              onClick={() => onSelectLevel(level.value)}
              className={`text-left p-3 rounded-xl transition-all duration-200 border-2 flex items-center justify-between ${
                selectedLevel === level.value
                  ? 'border-indigo-600 bg-indigo-50 shadow-sm'
                  : 'border-transparent bg-slate-50 hover:bg-slate-100'
              }`}
            >
              <div>
                <div className={`font-medium ${selectedLevel === level.value ? 'text-indigo-900' : 'text-slate-900'}`}>
                  {level.label}
                </div>
                <div className="text-xs text-slate-500">{level.description}</div>
              </div>
              {selectedLevel === level.value && <CheckCircle2 className="w-5 h-5 text-indigo-600" />}
            </button>
          ))}
        </div>
      </div>

      {/* Area Selection */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-xs">2</span>
          {t.chooseArea}
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {areas.map((area) => {
            const Icon = area.icon;
            const isSelected = selectedArea === area.value;
            return (
              <button
                key={area.value}
                onClick={() => onSelectArea(area.value)}
                className={`p-4 rounded-xl transition-all duration-200 border-2 flex flex-col items-center justify-center text-center gap-2 ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50 shadow-sm'
                    : 'border-slate-100 bg-white hover:border-slate-300'
                }`}
              >
                <div className={`p-2 rounded-lg ${isSelected ? 'bg-indigo-100 text-indigo-700' : area.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className={`text-sm font-medium ${isSelected ? 'text-indigo-900' : 'text-slate-700'}`}>
                  {area.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Submit Button */}
      <div className="sticky bottom-4 z-10">
        <button
          onClick={onSubmit}
          disabled={!selectedLevel || !selectedArea || isGenerating}
          className={`w-full py-4 px-6 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 transform active:scale-95 ${
            selectedLevel && selectedArea && !isGenerating
              ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-900/20'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {isGenerating ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {t.generating}
            </span>
          ) : (
            t.findExercises
          )}
        </button>
      </div>
    </div>
  );
};
