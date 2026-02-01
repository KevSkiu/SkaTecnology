import { Section } from './Section';
import { Icons } from '../icons';

export function WhyChooseUs(): string {
    const reasons = [
        {
            icon: Icons.Lock,
            title: 'Seguridad Empresarial',
            desc: 'No es un añadido, es el núcleo. Protección de datos de grado bancario para tu negocio.'
        },
        {
            icon: Icons.Zap,
            title: 'Performance Extrema',
            desc: 'Sitios y aplicaciones optimizados para cargar en milisegundos, mejorando SEO y conversión.'
        },
        {
            icon: Icons.Globe,
            title: 'Escalabilidad Global',
            desc: 'Arquitecturas preparadas para crecer contigo, desde 100 hasta 1 millón de usuarios.'
        },
        {
            icon: Icons.Code,
            title: 'Código Limpio',
            desc: 'Entregables mantenibles, documentados y construidos con los últimos estándares de la industria.'
        }
    ];

    const listHtml = reasons.map(r => `
    <div class="flex gap-4 items-start group">
      <div class="bg-cyan-900/30 p-3 rounded-lg text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-colors duration-300 shrink-0">
        ${r.icon}
      </div>
      <div>
        <h3 class="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">${r.title}</h3>
        <p class="text-slate-400 leading-relaxed">${r.desc}</p>
      </div>
    </div>
  `).join('');

    return Section({
        id: 'why-us',
        className: 'bg-slate-900/30',
        title: '¿Por qué SkaTecnology?',
        content: `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8">
        <div class="space-y-8">
          ${listHtml}
        </div>
        <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden glass-card flex items-center justify-center p-8">
           <div class="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-blue-900/20 z-0"></div>
           <!-- Abstract visual representation of scale/growth -->
           <div class="relative z-10 text-center space-y-4">
              <div class="text-6xl font-bold text-white">+200%</div>
              <p class="text-xl text-slate-300">Eficiencia Operativa</p>
              <div class="text-6xl font-bold text-white mt-8">99.9%</div>
              <p class="text-xl text-slate-300">Uptime Garantizado</p>
           </div>
        </div>
      </div>
    `
    });
}
