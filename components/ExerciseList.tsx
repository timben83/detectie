import React, { useState } from 'react';
import { Exercise, Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { Clock, Target, ArrowLeft, Check, ChevronDown, ChevronUp, AlertCircle, Sparkles } from 'lucide-react';

interface ExerciseListProps {
  exercises: Exercise[];
  onReset: () => void;
  levelLabel: string;
  areaLabel: string;
  language: Language;
}

export const ExerciseList: React.FC<ExerciseListProps> = ({ exercises, onReset, levelLabel, areaLabel, language }) => {
  const [activeExercise, setActiveExercise] = useState<string | null>(null);
  const t = TRANSLATIONS[language];

  const toggleExercise = (id: string) => {
    if (activeExercise === id) {
      setActiveExercise(null);
    } else {
      setActiveExercise(id);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      
      {/* Header with back button */}
      <div className="flex items-center justify-between">
        <button 
          onClick={onReset}
          className="flex items-center text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-1" />
          <span className="font-medium">{t.back}</span>
        </button>
        <div className="text-right">
           <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full uppercase tracking-wider">
            {levelLabel} • {areaLabel}
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">{t.sessionTitle}</h2>
        <p className="text-slate-500">{t.sessionSubtitle}</p>
      </div>

      {/* Exercises Cards */}
      <div className="space-y-4">
        {exercises.map((exercise, index) => {
          const isActive = activeExercise === exercise.id;
          return (
            <div 
              key={exercise.id}
              className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                isActive 
                  ? 'border-indigo-500 shadow-xl shadow-indigo-500/10 ring-1 ring-indigo-500' 
                  : 'border-slate-200 shadow-sm hover:border-indigo-300'
              }`}
            >
              <button
                onClick={() => toggleExercise(exercise.id)}
                className="w-full text-left p-5 flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">
                      {index + 1}
                    </span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded text-white ${
                      exercise.difficulty.toLowerCase().includes('hard') ? 'bg-red-500' :
                      exercise.difficulty.toLowerCase().includes('medium') ? 'bg-amber-500' : 'bg-green-500'
                    }`}>
                      {exercise.difficulty}
                    </span>
                  </div>
                  <h3 className={`font-bold text-lg leading-tight ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>
                    {exercise.title}
                  </h3>
                  <p className="text-slate-500 text-sm line-clamp-1">{exercise.objective}</p>
                </div>
                <div className={`p-2 rounded-full transition-colors ${isActive ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-50 text-slate-400'}`}>
                  {isActive ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {isActive && (
                <div className="px-5 pb-6 pt-0 space-y-6 animate-in fade-in zoom-in-95 duration-200">
                  <hr className="border-slate-100" />
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="bg-slate-50 p-3 rounded-lg">
                      <div className="flex items-center text-slate-500 mb-1">
                        <Clock className="w-4 h-4 mr-1.5" />
                        {t.duration}
                      </div>
                      <div className="font-semibold text-slate-900">{exercise.duration}</div>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-lg">
                      <div className="flex items-center text-slate-500 mb-1">
                        <Target className="w-4 h-4 mr-1.5" />
                        {t.focus}
                      </div>
                      <div className="font-semibold text-slate-900 truncate">{exercise.objective}</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900 mb-2 flex items-center">
                      <AlertCircle className="w-4 h-4 text-indigo-500 mr-2" />
                      {t.setup}
                    </h4>
                    <p className="text-slate-700 text-sm leading-relaxed bg-indigo-50/50 p-4 rounded-lg border border-indigo-100">
                      {exercise.setup}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">{t.steps}</h4>
                    <ol className="space-y-3">
                      {exercise.steps.map((step, idx) => (
                        <li key={idx} className="flex gap-3 text-sm text-slate-700">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-xs mt-0.5">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900 mb-2 flex items-center">
                      <Sparkles className="w-4 h-4 text-amber-500 mr-2" />
                      {t.tips}
                    </h4>
                    <div className="text-sm text-slate-700 bg-amber-50 p-4 rounded-lg border border-amber-100 italic">
                      "{exercise.tips}"
                    </div>
                  </div>

                  <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                    <Check className="w-5 h-5" />
                    {t.markComplete}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
