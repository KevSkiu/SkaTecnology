import { Icons } from '../icons';

export function Footer(): string {
    const currentYear = new Date().getFullYear();

    return `
    <footer class="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div class="space-y-4">
            <a href="#" class="flex items-center space-x-2 text-2xl font-bold tracking-tight text-white mb-4">
               <span class="text-cyan-500">${Icons.Shield}</span>
               <span>SkaTecnology</span>
            </a>
            <p class="text-slate-400 text-sm leading-relaxed">
              Expertos en arquitectura de software segura y desarrollo de sistemas empresariales escalables.
            </p>
          </div>
          
          <div>
            <h4 class="text-white font-semibold mb-6">Servicios</h4>
            <ul class="space-y-3 text-slate-400 text-sm">
              <li><a href="#" class="hover:text-cyan-400 transition-colors">Desarrollo a Medida</a></li>
              <li><a href="#" class="hover:text-cyan-400 transition-colors">Consultoría de Seguridad</a></li>
              <li><a href="#" class="hover:text-cyan-400 transition-colors">Modernización Cloud</a></li>
              <li><a href="#" class="hover:text-cyan-400 transition-colors">Automatización</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-white font-semibold mb-6">Empresa</h4>
            <ul class="space-y-3 text-slate-400 text-sm">
              <li><a href="#about" class="hover:text-cyan-400 transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" class="hover:text-cyan-400 transition-colors">Casos de Éxito</a></li>
              <li><a href="#" class="hover:text-cyan-400 transition-colors">Blog</a></li>
              <li><a href="#contact" class="hover:text-cyan-400 transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-white font-semibold mb-6">Legal</h4>
            <ul class="space-y-3 text-slate-400 text-sm">
              <li><a href="#" class="hover:text-cyan-400 transition-colors">Privacidad</a></li>
              <li><a href="#" class="hover:text-cyan-400 transition-colors">Términos de Servicio</a></li>
            </ul>
          </div>

        </div>
        
        <div class="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; ${currentYear} SkaTecnology. Todos los derechos reservados.</p>
          <div class="flex space-x-6 mt-4 md:mt-0">
            <!-- Social links placeholder -->
            <a href="#" class="hover:text-white transition-colors">Twitter</a>
            <a href="#" class="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" class="hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}
