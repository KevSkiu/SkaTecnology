import { Button } from './Button';
import { Icons } from '../icons';

export function Navbar(): string {
    return `
    <nav class="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-slate-950/80 backdrop-blur-lg border-b border-white/5" id="navbar">
      <div class="container-custom flex justify-between items-center h-20">
        <!-- Logo -->
        <a href="#" class="flex items-center space-x-2 text-2xl font-bold tracking-tight text-white">
          <span class="text-cyan-500">${Icons.Shield}</span>
          <span>SkaTecnology</span>
        </a>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center space-x-8">
          <a href="#services" class="text-slate-300 hover:text-white transition-colors text-sm font-medium">Servicios</a>
          <a href="#security" class="text-slate-300 hover:text-white transition-colors text-sm font-medium">Seguridad</a>
          <a href="#technologies" class="text-slate-300 hover:text-white transition-colors text-sm font-medium">Tecnologías</a>
          <a href="#about" class="text-slate-300 hover:text-white transition-colors text-sm font-medium">Nosotros</a>
          ${Button({ text: 'Cotizar', variant: 'primary', href: '#contact' })}
        </div>

        <!-- Mobile Menu Button -->
        <button class="md:hidden text-white p-2" id="mobile-menu-btn" aria-label="Menu">
          ${Icons.Menu}
        </button>
      </div>

      <!-- Mobile Menu Overlay -->
      <div class="md:hidden fixed inset-0 bg-slate-950 z-40 transform translate-x-full transition-transform duration-300" id="mobile-menu">
        <div class="flex flex-col h-full p-8 space-y-8">
          <div class="flex justify-between items-center">
            <span class="flex items-center space-x-2 text-xl font-bold text-white">
               <span class="text-cyan-500">${Icons.Shield}</span>
               <span>SkaTecnology</span>
            </span>
            <button class="text-white p-2" id="close-menu-btn" aria-label="Close menu">
              ${Icons.X}
            </button>
          </div>
          <div class="flex flex-col space-y-6 text-lg">
            <a href="#services" class="mobile-link text-slate-300 hover:text-white">Servicios</a>
            <a href="#security" class="mobile-link text-slate-300 hover:text-white">Seguridad</a>
            <a href="#technologies" class="mobile-link text-slate-300 hover:text-white">Tecnologías</a>
            <a href="#about" class="mobile-link text-slate-300 hover:text-white">Nosotros</a>
          </div>
          <div class="mt-auto">
            ${Button({ text: 'Solicitar Cotización', variant: 'primary', href: '#contact', className: 'w-full' })}
          </div>
        </div>
      </div>
    </nav>
  `;
}
