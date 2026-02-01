import { Button } from './Button';

export function Hero(): string {
  return `
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden py-16 lg:py-24">
      <!-- Background Effects -->
      <div class="absolute inset-0 bg-hero-gradient z-0"></div>
      <div class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-0"></div>
      
      <!-- Animated Background Blobs -->
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>

      <div class="container-custom relative z-10 text-center max-w-5xl mx-auto px-4">
        
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-800/50 text-cyan-400 text-sm font-medium mb-8 animate-fade-in">
          <span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          Ingeniería de Software Segura
        </div>

        <h1 class="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight animate-slide-up">
          <span class="text-white">Sistemas Empresariales</span>
          <br />
          <span class="text-gradient">Seguros y Escalables</span>
        </h1>

        <p class="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto animate-slide-up" style="animation-delay: 0.1s;">
          Dispeñamos arquitecturas robustas que protegen tus datos y potencian el crecimiento de tu negocio con tecnología de vanguardia.
        </p>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style="animation-delay: 0.2s;">
          ${Button({ text: 'Solicitar Cotización', variant: 'primary', href: '#contact', className: 'w-full sm:w-auto text-lg px-8 py-4' })}
          ${Button({ text: 'Agenda una Asesoría', variant: 'outline', href: '#contact', className: 'w-full sm:w-auto text-lg px-8 py-4' })}
        </div>
        
        <!-- Stats/Trusted by Preview (Optional) -->
        <div class="mt-20 pt-10 border-t border-white/5 animate-slide-up" style="animation-delay: 0.3s;">
           <p class="text-slate-500 text-sm mb-6 uppercase tracking-widest font-semibold">Tecnologías que dominamos</p>
           <div class="flex flex-wrap justify-center gap-8 md:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              <!-- Simple text representation for now, or icons -->
              <span class="text-xl font-bold text-slate-300">Vite</span>
              <span class="text-xl font-bold text-slate-300">Tailwind</span>
              <span class="text-xl font-bold text-slate-300">TypeScript</span>
              <span class="text-xl font-bold text-slate-300">Node.js</span>
              <span class="text-xl font-bold text-slate-300">PostgreSQL</span>
           </div>
        </div>
      </div>
    </section>
  `;
}
