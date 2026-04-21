export default function Footer() {
  return (
    <footer className="w-full py-8 text-center text-slate-500 dark:text-slate-400 text-sm border-t border-slate-200 dark:border-slate-800 mt-auto">
      <p>&copy; {new Date().getFullYear()} EcoVision. Helping the planet one idea at a time.</p>
    </footer>
  );
}
