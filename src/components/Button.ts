export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

interface ButtonProps {
    text: string;
    variant?: ButtonVariant;
    type?: 'button' | 'submit' | 'reset';
    className?: string;
    onClick?: string; // Global function name or inline handler if needed, though event delegation is better
    href?: string;
    id?: string;
}

export function Button({ text, variant = 'primary', type = 'button', className = '', href, id }: ButtonProps): string {
    const baseClass = `btn btn-${variant} ${className}`;

    if (href) {
        return `<a href="${href}" class="${baseClass} inline-flex text-center justify-center items-center no-underline" ${id ? `id="${id}"` : ''}>${text}</a>`;
    }

    return `<button type="${type}" class="${baseClass}" ${id ? `id="${id}"` : ''}>${text}</button>`;
}
