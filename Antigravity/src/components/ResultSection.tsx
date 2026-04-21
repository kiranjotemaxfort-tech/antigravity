import { CheckCircle2, Youtube, RefreshCcw, DollarSign, Lightbulb, Recycle, ArrowLeft } from "lucide-react";

interface Idea {
  title: string;
  description: string;
  tutorialUrl: string;
  difficulty: string;
}

interface ResultProps {
  result: {
    identifiedItem: string;
    summary: string;
    ideas: Idea[];
    recycling: string;
    marketValue: string;
  };
  onReset: () => void;
}

export default function ResultSection({ result, onReset }: ResultProps) {
  return (
    <div className="w-full space-y-8 animate-fade-in-up">
      <button 
        onClick={onReset}
        className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary-500 transition-colors mb-4"
      >
        <ArrowLeft size={16} />
        Analyze another item
      </button>

      {/* Hero Summary Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
          <CheckCircle2 size={120} className="text-primary-500" />
        </div>
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 text-sm font-semibold mb-4">
            <CheckCircle2 size={16} />
            Item Identified
          </div>
          <h2 className="text-3xl font-bold mb-4">{result.identifiedItem}</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
            {result.summary}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Value Card */}
        <div className="bg-gradient-to-br from-teal-500 to-emerald-600 rounded-3xl p-6 text-white shadow-lg flex flex-col justify-between">
          <div>
            <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <DollarSign size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Estimated Value</h3>
            <p className="text-teal-100 text-sm mb-4">If upcycled and sold locally</p>
          </div>
          <div className="text-3xl font-extrabold">{result.marketValue}</div>
        </div>

        {/* Recycling Card */}
        <div className="bg-slate-800 rounded-3xl p-6 text-white shadow-lg md:col-span-2 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 opacity-20 pointer-events-none">
            <Recycle size={150} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-slate-700 w-10 h-10 rounded-full flex items-center justify-center">
                <RefreshCcw size={20} className="text-blue-400" />
              </div>
              <h3 className="text-xl font-bold">Standard Recycling</h3>
            </div>
            <p className="text-slate-300 leading-relaxed">
              {result.recycling}
            </p>
          </div>
        </div>
      </div>

      {/* Upcycling Ideas */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Lightbulb className="text-amber-500" size={24} />
          <h3 className="text-2xl font-bold">Creative Upcycling Ideas</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {result.ideas.map((idea, index) => (
            <div key={index} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:shadow-xl transition-shadow flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xl font-semibold">{idea.title}</h4>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  idea.difficulty === 'Easy' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 
                  idea.difficulty === 'Medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : 
                  'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                  {idea.difficulty}
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 flex-grow mb-6">
                {idea.description}
              </p>
              <a 
                href={idea.tutorialUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 dark:text-red-400 font-medium transition-colors"
              >
                <Youtube size={18} />
                Watch Tutorial
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
