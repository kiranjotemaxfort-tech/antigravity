import { Leaf } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full py-4 px-6 md:px-12 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 glass-dark sticky top-0 z-50">
      <div className="flex items-center gap-2 cursor-pointer">
        <div className="bg-primary-500 p-2 rounded-lg text-white">
          <Leaf size={24} />
        </div>
        <span className="text-xl font-bold tracking-tight">Eco<span className="text-primary-500">Vision</span></span>
      </div>
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
        <a href="#" className="hover:text-primary-500 transition-colors">How it Works</a>
        <a href="#" className="hover:text-primary-500 transition-colors">Success Stories</a>
        <a href="#" className="hover:text-primary-500 transition-colors">Pricing</a>
      </nav>
      <button className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-5 py-2.5 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-primary-500/20 transition-all active:scale-95">
        Get Started
      </button>
    </header>
  );
}
