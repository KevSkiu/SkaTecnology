import { Section } from './Section';
import { Card } from './Card';
import { Icons } from '../icons';

export function Services(): string {
    const services = [
        {
            icon: Icons.Code,
            title: 'Desarrollo a Medida',
            desc: 'Sistemas empresariales construidos específicamente para tus necesidades operativas, sin dependencias innecesarias.'
        },
        {
            icon: Icons.Shield,
            title: 'Arquitecturas Seguras',
            desc: 'Diseño de software con seguridad integrada desde la base (Security by Design) para proteger tus activos digitales.'
        },
        {
            icon: Icons.Zap,
            title: 'Automatización',
            desc: 'Optimiza flujos de trabajo complejos y reduce errores humanos mediante procesos automatizados inteligentes.'
        },
        {
            icon: Icons.Server,
            title: 'Migración Cloud',
            desc: 'Modernización de sistemas legacy hacia infraestructuras escalables y resilientes en la nube.'
        }
    ];

    const cardsHtml = services.map(s => Card(`
    <div class="space-y-4">
      <div class="p-3 bg-cyan-950/50 rounded-lg w-fit text-cyan-400">
        ${s.icon}
      </div>
      <h3 class="text-xl font-bold text-white">${s.title}</h3>
      <p class="text-slate-400 leading-relaxed">${s.desc}</p>
    </div>
  `)).join('');

    return Section({
        id: 'services',
        title: 'Nuestros Servicios',
        subtitle: 'Soluciones tecnológicas de alto nivel para empresas que exigen lo mejor.',
        content: `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        ${cardsHtml}
      </div>
    `
    });
}
