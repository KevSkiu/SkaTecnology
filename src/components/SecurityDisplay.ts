import { Section } from './Section';
import { Icons } from '../icons';

export function SecurityDisplay(): string {
    return Section({
        id: 'security',
        className: 'bg-slate-950/50',
        content: `
      <div class="flex flex-col lg:flex-row items-center gap-16">
        
        <!-- Interactive/Visual Side -->
        <div class="w-full lg:w-1/2 relative">
          <div class="relative z-10 bg-slate-900 border border-slate-800 rounded-xl p-8 shadow-2xl overflow-hidden group hover:border-cyan-500/50 transition-colors duration-500">
            <!-- Code snippet simulation -->
            <div class="flex space-x-2 mb-6">
              <div class="w-3 h-3 rounded-full bg-red-500"></div>
              <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div class="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div class="text-sm font-mono text-slate-300 space-y-2 opacity-80">
              <p><span class="text-purple-400">const</span> <span class="text-blue-400">secureAccess</span> = <span class="text-purple-400">async</span> (user) => {</p>
              <p class="pl-4"><span class="text-purple-400">await</span> Auth.<span class="text-yellow-400">validateMFAToken</span>(user.token);</p>
              <p class="pl-4"><span class="text-purple-400">if</span> (!user.hasPermission(<span class="text-green-400">'ADMIN'</span>)) {</p>
              <p class="pl-8"><span class="text-purple-400">throw</span> <span class="text-purple-400">new</span> Error(<span class="text-green-400">'Access Denied'</span>);</p>
              <p class="pl-4">}</p>
              <p class="pl-4"><span class="text-slate-500">// Encryption active</span></p>
              <p class="pl-4"><span class="text-purple-400">return</span> Encrypt.<span class="text-yellow-400">aes256</span>(data);</p>
              <p>}</p>
            </div>
            
            <div class="absolute -right-10 -bottom-10 w-40 h-40 bg-cyan-500/10 blur-3xl rounded-full group-hover:bg-cyan-500/20 transition-all duration-500"></div>
          </div>
          
          <!-- Decorative elements -->
          <div class="absolute top-10 -left-10 w-24 h-24 bg-blue-600/20 blur-2xl rounded-full"></div>
        </div>

        <!-- Text Content Side -->
        <div class="w-full lg:w-1/2 space-y-8">
           <h2 class="text-3xl md:text-4xl font-bold text-white">
             Seguridad sin compromisos
           </h2>
           <p class="text-lg text-slate-400">
             En un mundo digital hostil, la seguridad no es una característica opcional, es la base de nuestra arquitectura.
           </p>

           <div class="space-y-6">
             <div class="flex items-start space-x-4">
               <div class="p-2 bg-green-900/20 text-green-400 rounded-lg mt-1">
                 ${Icons.Lock}
               </div>
               <div>
                 <h4 class="text-xl font-semibold text-white mb-2">Security by Design</h4>
                 <p class="text-slate-400">Integramos controles de seguridad en cada fase del ciclo de desarrollo, no al final.</p>
               </div>
             </div>
             
             <div class="flex items-start space-x-4">
               <div class="p-2 bg-purple-900/20 text-purple-400 rounded-lg mt-1">
                 ${Icons.Shield}
               </div>
               <div>
                 <h4 class="text-xl font-semibold text-white mb-2">Normativas y Compliance</h4>
                 <p class="text-slate-400">Sistemas preparados para cumplir con normativas de protección de datos y auditorías empresariales.</p>
               </div>
             </div>
           </div>
        </div>

      </div>
    `
    });
}
