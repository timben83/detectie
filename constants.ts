import { DetectionLevel, DetectionArea, Language } from './types';
import { Home, Trees, Car, Box, Sparkles } from 'lucide-react';

export const TRANSLATIONS = {
  en: {
    title: 'Detection Training',
    subtitle: 'Select your current competition level and the search element you want to practice today.',
    chooseLevel: 'Choose Level',
    chooseArea: 'Choose Area',
    findExercises: 'Find Exercises',
    generating: 'Generating Plan...',
    back: 'Back to config',
    sessionTitle: 'Training Session',
    sessionSubtitle: 'Select an exercise below to view full details.',
    duration: 'Duration',
    focus: 'Focus',
    setup: 'Setup Instructions',
    steps: 'Execution Steps',
    tips: 'Handler Tips',
    markComplete: 'Mark as Complete',
    errorTitle: 'Something went wrong',
    tryAgain: 'Try Again',
    footer: 'ScentWork Pro. AI generated content.',
    safety: 'Always prioritize safety for you and your dog.',
  },
  nl: {
    title: 'Detectie Training',
    subtitle: 'Selecteer je huidige competitieniveau en het zoekonderdeel dat je vandaag wilt oefenen.',
    chooseLevel: 'Kies Niveau',
    chooseArea: 'Kies Onderdeel',
    findExercises: 'Zoek Oefeningen',
    generating: 'Plan Genereren...',
    back: 'Terug naar configuratie',
    sessionTitle: 'Trainingssessie',
    sessionSubtitle: 'Selecteer een oefening hieronder voor details.',
    duration: 'Duur',
    focus: 'Focus',
    setup: 'Instructies Opstelling',
    steps: 'Uitvoering',
    tips: 'Tips voor de Handler',
    markComplete: 'Markeer als Voltooid',
    errorTitle: 'Er ging iets mis',
    tryAgain: 'Probeer opnieuw',
    footer: 'ScentWork Pro. AI gegenereerde inhoud.',
    safety: 'Geef altijd prioriteit aan veiligheid voor jou en je hond.',
  }
};

export const getLevels = (lang: Language) => [
  { 
    value: DetectionLevel.LEVEL_1, 
    label: lang === 'nl' ? 'Niveau 1' : 'Level 1', 
    description: lang === 'nl' ? 'Instapniveau. Enkele geurbron, duidelijke grenzen.' : 'Entry level. Single hide, clear boundaries.' 
  },
  { 
    value: DetectionLevel.LEVEL_2, 
    label: lang === 'nl' ? 'Niveau 2' : 'Level 2', 
    description: lang === 'nl' ? 'Meerdere geurbronnen, variatie in hoogte (laag/middel).' : 'Multiple hides, varied heights (low/medium).' 
  },
  { 
    value: DetectionLevel.LEVEL_3, 
    label: lang === 'nl' ? 'Niveau 3' : 'Level 3', 
    description: lang === 'nl' ? 'Onbereikbare bronnen, afleidingen geïntroduceerd.' : 'Inaccessible hides, distractions introduced.' 
  },
  { 
    value: DetectionLevel.LEVEL_4, 
    label: lang === 'nl' ? 'Niveau 4' : 'Level 4', 
    description: lang === 'nl' ? 'Onbekend aantal bronnen, grotere zoekgebieden.' : 'Unknown number of hides, larger search areas.' 
  },
  { 
    value: DetectionLevel.LEVEL_5, 
    label: lang === 'nl' ? 'Niveau 5' : 'Level 5', 
    description: lang === 'nl' ? 'Complexe puzzels, hoog uithoudingsvermogen, samenvloeiende geuren.' : 'Complex puzzles, high endurance, converging odors.' 
  },
  { 
    value: DetectionLevel.ERE_KLASSE, 
    label: lang === 'nl' ? 'Ere-Klasse' : 'Ere-Klasse', 
    description: lang === 'nl' ? 'Hoogste niveau van precisie en moeilijkheidsgraad.' : 'Honor Class. The highest level of precision and difficulty.' 
  },
];

export const getAreas = (lang: Language) => [
  { 
    value: DetectionArea.INTERIOR, 
    label: lang === 'nl' ? 'Binnen' : 'Interior', 
    icon: Home, 
    color: 'bg-blue-100 text-blue-600' 
  },
  { 
    value: DetectionArea.EXTERIOR, 
    label: lang === 'nl' ? 'Buiten' : 'Exterior', 
    icon: Trees, 
    color: 'bg-green-100 text-green-600' 
  },
  { 
    value: DetectionArea.VEHICLE, 
    label: lang === 'nl' ? 'Voertuigen' : 'Vehicles', 
    icon: Car, 
    color: 'bg-orange-100 text-orange-600' 
  },
  { 
    value: DetectionArea.CONTAINERS, 
    label: lang === 'nl' ? 'Kisten/Containers' : 'Containers', 
    icon: Box, 
    color: 'bg-purple-100 text-purple-600' 
  },
  { 
    value: DetectionArea.MYSTERY, 
    label: lang === 'nl' ? 'Mysterie Zoeking' : 'Mystery Search', 
    icon: Sparkles, 
    color: 'bg-pink-100 text-pink-600' 
  },
];
