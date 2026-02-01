interface InputProps {
    type?: string;
    placeholder?: string;
    label?: string;
    id: string;
    name: string;
    required?: boolean;
}

export function Input({ type = 'text', placeholder = '', label, id, name, required = false }: InputProps): string {
    return `
    <div class="space-y-2">
      ${label ? `<label for="${id}" class="block text-sm font-medium text-slate-300">${label}</label>` : ''}
      <input 
        type="${type}" 
        id="${id}" 
        name="${name}" 
        placeholder="${placeholder}"
        ${required ? 'required' : ''}
        class="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-white placeholder-slate-500 transition-all duration-300 hover:border-slate-600"
      />
    </div>
  `;
}

export function TextArea({ placeholder = '', label, id, name, required = false, rows = 4 }: InputProps & { rows?: number }): string {
    return `
    <div class="space-y-2">
      ${label ? `<label for="${id}" class="block text-sm font-medium text-slate-300">${label}</label>` : ''}
      <textarea 
        id="${id}" 
        name="${name}" 
        rows="${rows}"
        placeholder="${placeholder}"
        ${required ? 'required' : ''}
        class="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-white placeholder-slate-500 transition-all duration-300 hover:border-slate-600 resize-none"
      ></textarea>
    </div>
  `;
}
