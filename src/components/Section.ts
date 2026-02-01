export function Section({ id, content, className = '', title, subtitle }: { id: string, content: string, className?: string, title?: string, subtitle?: string }): string {
    const headerHtml = (title || subtitle) ? `
    <div class="text-center mb-16 max-w-3xl mx-auto space-y-4">
      ${title ? `<h2 class="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">${title}</h2>` : ''}
      ${subtitle ? `<p class="text-slate-400 text-lg">${subtitle}</p>` : ''}
    </div>
  ` : '';

    return `
    <section id="${id}" class="py-20 md:py-24 relative overflow-hidden ${className}">
      <div class="container-custom relative z-10">
        ${headerHtml}
        ${content}
      </div>
    </section>
  `;
}
