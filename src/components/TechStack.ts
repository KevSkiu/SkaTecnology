import { Section } from './Section';

export function TechStack(): string {
    return Section({
        id: 'technologies',
        title: 'Stack Tecnológico Moderno',
        subtitle: 'Utilizamos las herramientas más eficientes y escalables del mercado actual.',
        content: `
      <div class="relative mt-8">
        <div class="flex flex-wrap justify-center gap-4 md:gap-8">
           <!-- Badges -->
           <div class="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
             Vite
           </div>
           <div class="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
             TypeScript
           </div>
           <div class="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
             Tailwind CSS
           </div>
           <div class="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
             Web Components
           </div>
           <div class="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
             Node.js
           </div>
           <div class="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
             PostgreSQL
           </div>
           <div class="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
             Docker
           </div>
           <div class="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
             AWS / Azure
           </div>
        </div>
      </div>
    `
    });
}
