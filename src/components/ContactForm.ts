import { Section } from './Section';
import { Input, TextArea } from './Input';
import { Button } from './Button';

export function ContactForm(): string {
    return Section({
        id: 'contact',
        title: 'Hablemos de tu Proyecto',
        subtitle: 'Agenda una asesoría gratuita o solicita una cotización personalizada.',
        content: `
      <div class="max-w-2xl mx-auto glass-card p-6 md:p-10 relative overflow-hidden">
        <!-- Glow effect -->
        <div class="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-3xl -translate-y-1/2 translate-x-1/2 rounded-full pointer-events-none"></div>

        <form id="contact-form" class="space-y-6 relative z-10">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${Input({ id: 'name', name: 'name', label: 'Nombre Completo', placeholder: 'Juan Pérez', required: true })}
            ${Input({ id: 'company', name: 'company', label: 'Empresa', placeholder: 'Mi Empresa S.A.' })}
          </div>
          
          ${Input({ id: 'email', name: 'email', type: 'email', label: 'Correo Corporativo', placeholder: 'juan@empresa.com', required: true })}
          
          ${TextArea({ id: 'message', name: 'message', label: 'Detalles del Proyecto', placeholder: 'Cuéntanos qué necesitas construir...', required: true })}
          
          <div class="pt-4">
            ${Button({ text: 'Enviar Solicitud', variant: 'primary', type: 'submit', className: 'w-full text-lg', id: 'submit-btn' })}
          </div>
          
          <p class="text-center text-slate-500 text-sm mt-4">
            Tus datos están protegidos. Respondemos en menos de 24 horas.
          </p>
        </form>
      </div>
    `
    });
}
