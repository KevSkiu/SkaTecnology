export function Card(content: string, className: string = ''): string {
    return `
    <div class="glass-card p-6 md:p-8 transition-all duration-300 hover:bg-white/5 ${className}">
      ${content}
    </div>
  `;
}
