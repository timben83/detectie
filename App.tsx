import React, { useState } from 'react';
import { SelectionForm } from './components/SelectionForm';
import { ExerciseList } from './components/ExerciseList';
import { generateExercises } from './services/geminiService';
import { DetectionLevel, DetectionArea, Exercise, GenerationStatus, Language } from './types';
import { getLevels, getAreas, TRANSLATIONS } from './constants';
import { Languages } from 'lucide-react';

const App: React.FC = () => {
  const [level, setLevel] = useState<DetectionLevel | null>(null);
  const [area, setArea] = useState<DetectionArea | null>(null);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [status, setStatus] = useState<GenerationStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>('en');

  const t = TRANSLATIONS[language];

  const handleSubmit = async () => {
    if (!level || !area) return;

    setStatus('loading');
    setError(null);

    try {
      const results = await generateExercises(level, area, language);
      setExercises(results);
      setStatus('success');
    } catch (err: any) {
      console.error(err);
      setError("Failed to generate exercises. Please check your connection or API key.");
      setStatus('error');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setExercises([]);
    setError(null);
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'nl' : 'en');
  };

  const getLevelLabel = () => getLevels(language).find(l => l.value === level)?.label || '';
  const getAreaLabel = () => getAreas(language).find(a => a.value === area)?.label || '';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8 relative">
      
      {/* Language Switcher */}
      <button 
        onClick={toggleLanguage}
        className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-white rounded-full shadow-sm border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
      >
        <Languages className="w-4 h-4" />
        {language === 'en' ? 'EN' : 'NL'}
      </button>

      <div className="w-full max-w-lg mt-8">
        
        {/* Error Notification */}
        {status === 'error' && error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 text-red-700 animate-in fade-in slide-in-from-top-2">
             <div className="mt-0.5">⚠️</div>
             <div>
               <p className="font-bold text-sm">{t.errorTitle}</p>
               <p className="text-sm">{error}</p>
               <button 
                 onClick={() => setStatus('idle')} 
                 className="mt-2 text-xs font-bold underline hover:no-underline"
               >
                 {t.tryAgain}
               </button>
             </div>
          </div>
        )}

        {/* Views */}
        {status === 'idle' || status === 'loading' ? (
          <SelectionForm
            selectedLevel={level}
            selectedArea={area}
            onSelectLevel={setLevel}
            onSelectArea={setArea}
            onSubmit={handleSubmit}
            isGenerating={status === 'loading'}
            language={language}
          />
        ) : (
          <ExerciseList
            exercises={exercises}
            onReset={handleReset}
            levelLabel={getLevelLabel()}
            areaLabel={getAreaLabel()}
            language={language}
          />
        )}

      </div>
      
      <footer className="mt-12 text-center text-slate-400 text-xs">
        <p>© {new Date().getFullYear()} {t.footer}</p>
        <p className="mt-1">{t.safety}</p>
      </footer>
    </div>
  );
};

export default App;
