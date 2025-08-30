import { Play } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

// ✅ Match actual filenames from your assets folder
import farmVideo from "../assets/farm-bg.jpg"; // fallback image if video missing
import henVideo from "../assets/hygiene.mp4";
import hygiene1Video from "../assets/hygiene1.mp4";
import hygiene2Video from "../assets/hygiene3.mp4";
import pigVideo from "../assets/pig.mp4";

interface TrainingModule {
  id: string;
  title: { en: string; hi: string };
  description: { en: string; hi: string };
  duration: number;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  videoUrl: string;
  completionRate: number;
  participants: number;
}

const trainingModules: TrainingModule[] = [
  {
    id: '1',
    title: { en: 'Basic Farm Hygiene', hi: 'मूलभूत फार्म स्वच्छता' },
    description: {
      en: 'Essential hygiene practices for daily farm operations',
      hi: 'दैनिक फार्म संचालन के लिए आवश्यक स्वच्छता प्रथाएं'
    },
    duration: 5,
    category: 'Hygiene',
    difficulty: 'beginner',
    videoUrl: hygiene1Video,
    completionRate: 95,
    participants: 1250
  },
  {
    id: '2',
    title: { en: 'Animal Quarantine Protocols', hi: 'पशु क्वारंटाइन प्रोटोकॉल' },
    description: {
      en: 'How to safely isolate new or sick animals',
      hi: 'नए या बीमार जानवरों को सुरक्षित रूप से अलग करना'
    },
    duration: 8,
    category: 'Quarantine',
    difficulty: 'intermediate',
    videoUrl: henVideo,
    completionRate: 87,
    participants: 980
  },
  {
    id: '3',
    title: { en: 'Vaccination Schedule Management', hi: 'टीकाकरण शेड्यूल प्रबंधन' },
    description: {
      en: 'Planning and tracking animal vaccinations',
      hi: 'पशुओं के टीकाकरण की योजना और ट्रैकिंग'
    },
    duration: 6,
    category: 'Vaccination',
    difficulty: 'intermediate',
    videoUrl: pigVideo,
    completionRate: 92,
    participants: 1100
  },
  {
    id: '4',
    title: { en: 'Waste Management Best Practices', hi: 'कचरा प्रबंधन सर्वोत्तम प्रथाएं' },
    description: {
      en: 'Safe disposal of animal waste and farm materials',
      hi: 'पशु कचरे और फार्म सामग्री का सुरक्षित निपटान'
    },
    duration: 7,
    category: 'Waste',
    difficulty: 'beginner',
    videoUrl: farmVideo, // fallback image used here
    completionRate: 89,
    participants: 850
  },
  {
    id: '5',
    title: { en: 'Disease Recognition Signs', hi: 'बीमारी की पहचान के संकेत' },
    description: {
      en: 'Early identification of common livestock diseases',
      hi: 'सामान्य पशुधन बीमारियों की प्रारंभिक पहचान'
    },
    duration: 10,
    category: 'Health',
    difficulty: 'advanced',
    videoUrl: hygiene2Video,
    completionRate: 78,
    participants: 650
  }
];

const Training = () => {
  const { language } = useLanguage();
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            {language === 'en' ? 'Expert Training Modules' : 'विशेषज्ञ प्रशिक्षण मॉड्यूल'}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {language === 'en'
              ? 'Learn from veterinary experts with practical, easy-to-follow training modules'
              : 'पशु चिकित्सा विशेषज्ञों से व्यावहारिक, आसान प्रशिक्षण मॉड्यूल के साथ सीखें'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainingModules.map((module) => (
            <div
              key={module.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="relative h-48 bg-gradient-to-br from-teal-100 to-blue-100 flex items-center justify-center">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                <button
                  type="button"
                  onClick={() => setActiveVideo(module.videoUrl)}
                  className="relative bg-white/90 backdrop-blur-sm rounded-full p-4 hover:bg-white hover:scale-110 transition-all"
                  aria-label="Play Video"
                >
                  <Play className="h-8 w-8 text-teal-600 ml-1" />
                </button>
                <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                  {module.duration} min
                </div>
                <div className={`absolute top-4 left-4 px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(module.difficulty)}`}>
                  {module.difficulty}
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {module.title[language]}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {module.description[language]}
                </p>
                <p className="text-xs text-gray-500">
                  {language === 'en' ? 'Participants:' : 'प्रतिभागी:'} {module.participants}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeVideo && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-lg p-4 max-w-3xl w-full relative">
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              className="absolute top-2 right-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-full p-2"
              aria-label="Close Video"
            >
              ✕
            </button>
            <video controls autoPlay className="w-full rounded-lg">
              <source src={activeVideo} type="video/mp4" />
              <p className="text-center text-sm text-gray-500 mt-2">
                Your browser does not support the video tag.
              </p>
            </video>
          </div>
        </div>
      )}
    </div>
  );
};

export default Training;