(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))l(e);new MutationObserver(e=>{for(const a of e)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&l(c)}).observe(document,{childList:!0,subtree:!0});function o(e){const a={};return e.integrity&&(a.integrity=e.integrity),e.referrerPolicy&&(a.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?a.credentials="include":e.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function l(e){if(e.ep)return;e.ep=!0;const a=o(e);fetch(e.href,a)}})();function d({text:t,variant:s="primary",type:o="button",className:l="",href:e,id:a}){const c=`btn btn-${s} ${l}`;return e?`<a href="${e}" class="${c} inline-flex text-center justify-center items-center no-underline" ${a?`id="${a}"`:""}>${t}</a>`:`<button type="${o}" class="${c}" ${a?`id="${a}"`:""}>${t}</button>`}const i={Shield:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',Lock:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',Server:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',Menu:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',X:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',Code:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',Globe:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',Zap:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'};function b(){return`
    <nav class="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-slate-950/80 backdrop-blur-lg border-b border-white/5" id="navbar">
      <div class="container-custom flex justify-between items-center h-20">
        <!-- Logo -->
        <a href="#" class="flex items-center space-x-2 text-2xl font-bold tracking-tight text-white">
          <span class="text-cyan-500">${i.Shield}</span>
          <span>SkaTecnology</span>
        </a>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center space-x-8">
          <a href="#services" class="text-slate-300 hover:text-white transition-colors text-sm font-medium">Servicios</a>
          <a href="#security" class="text-slate-300 hover:text-white transition-colors text-sm font-medium">Seguridad</a>
          <a href="#technologies" class="text-slate-300 hover:text-white transition-colors text-sm font-medium">Tecnologías</a>
          <a href="#about" class="text-slate-300 hover:text-white transition-colors text-sm font-medium">Nosotros</a>
          ${d({text:"Cotizar",variant:"primary",href:"#contact"})}
        </div>

        <!-- Mobile Menu Button -->
        <button class="md:hidden text-white p-2" id="mobile-menu-btn" aria-label="Menu">
          ${i.Menu}
        </button>
      </div>

      <!-- Mobile Menu Overlay -->
      <div class="md:hidden fixed inset-0 bg-slate-950 z-40 transform translate-x-full transition-transform duration-300" id="mobile-menu">
        <div class="flex flex-col h-full p-8 space-y-8">
          <div class="flex justify-between items-center">
            <span class="flex items-center space-x-2 text-xl font-bold text-white">
               <span class="text-cyan-500">${i.Shield}</span>
               <span>SkaTecnology</span>
            </span>
            <button class="text-white p-2" id="close-menu-btn" aria-label="Close menu">
              ${i.X}
            </button>
          </div>
          <div class="flex flex-col space-y-6 text-lg">
            <a href="#services" class="mobile-link text-slate-300 hover:text-white">Servicios</a>
            <a href="#security" class="mobile-link text-slate-300 hover:text-white">Seguridad</a>
            <a href="#technologies" class="mobile-link text-slate-300 hover:text-white">Tecnologías</a>
            <a href="#about" class="mobile-link text-slate-300 hover:text-white">Nosotros</a>
          </div>
          <div class="mt-auto">
            ${d({text:"Solicitar Cotización",variant:"primary",href:"#contact",className:"w-full"})}
          </div>
        </div>
      </div>
    </nav>
  `}function y(){return`
    <section class="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      <!-- Background Effects -->
      <div class="absolute inset-0 bg-hero-gradient z-0"></div>
      <div class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-0"></div>
      
      <!-- Animated Background Blobs -->
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>

      <div class="container-custom relative z-10 text-center max-w-5xl mx-auto px-4">
        
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-800/50 text-cyan-400 text-sm font-medium mb-8 animate-fade-in">
          <span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          Ingeniería de Software Segura
        </div>

        <h1 class="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight animate-slide-up">
          <span class="text-white">Sistemas Empresariales</span>
          <br />
          <span class="text-gradient">Seguros y Escalables</span>
        </h1>

        <p class="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto animate-slide-up" style="animation-delay: 0.1s;">
          Dispeñamos arquitecturas robustas que protegen tus datos y potencian el crecimiento de tu negocio con tecnología de vanguardia.
        </p>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style="animation-delay: 0.2s;">
          ${d({text:"Solicitar Cotización",variant:"primary",href:"#contact",className:"w-full sm:w-auto text-lg px-8 py-4"})}
          ${d({text:"Agenda una Asesoría",variant:"outline",href:"#contact",className:"w-full sm:w-auto text-lg px-8 py-4"})}
        </div>
        
        <!-- Stats/Trusted by Preview (Optional) -->
        <div class="mt-20 pt-10 border-t border-white/5 animate-slide-up" style="animation-delay: 0.3s;">
           <p class="text-slate-500 text-sm mb-6 uppercase tracking-widest font-semibold">Tecnologías que dominamos</p>
           <div class="flex flex-wrap justify-center gap-8 md:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              <!-- Simple text representation for now, or icons -->
              <span class="text-xl font-bold text-slate-300">Vite</span>
              <span class="text-xl font-bold text-slate-300">Tailwind</span>
              <span class="text-xl font-bold text-slate-300">TypeScript</span>
              <span class="text-xl font-bold text-slate-300">Node.js</span>
              <span class="text-xl font-bold text-slate-300">PostgreSQL</span>
           </div>
        </div>
      </div>
    </section>
  `}function u({id:t,content:s,className:o="",title:l,subtitle:e}){const a=l||e?`
    <div class="text-center mb-16 max-w-3xl mx-auto space-y-4">
      ${l?`<h2 class="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">${l}</h2>`:""}
      ${e?`<p class="text-slate-400 text-lg">${e}</p>`:""}
    </div>
  `:"";return`
    <section id="${t}" class="py-20 md:py-24 relative overflow-hidden ${o}">
      <div class="container-custom relative z-10">
        ${a}
        ${s}
      </div>
    </section>
  `}function w(t,s=""){return`
    <div class="glass-card p-6 md:p-8 transition-all duration-300 hover:bg-white/5 ${s}">
      ${t}
    </div>
  `}function $(){const s=[{icon:i.Code,title:"Desarrollo a Medida",desc:"Sistemas empresariales construidos específicamente para tus necesidades operativas, sin dependencias innecesarias."},{icon:i.Shield,title:"Arquitecturas Seguras",desc:"Diseño de software con seguridad integrada desde la base (Security by Design) para proteger tus activos digitales."},{icon:i.Zap,title:"Automatización",desc:"Optimiza flujos de trabajo complejos y reduce errores humanos mediante procesos automatizados inteligentes."},{icon:i.Server,title:"Migración Cloud",desc:"Modernización de sistemas legacy hacia infraestructuras escalables y resilientes en la nube."}].map(o=>w(`
    <div class="space-y-4">
      <div class="p-3 bg-cyan-950/50 rounded-lg w-fit text-cyan-400">
        ${o.icon}
      </div>
      <h3 class="text-xl font-bold text-white">${o.title}</h3>
      <p class="text-slate-400 leading-relaxed">${o.desc}</p>
    </div>
  `)).join("");return u({id:"services",title:"Nuestros Servicios",subtitle:"Soluciones tecnológicas de alto nivel para empresas que exigen lo mejor.",content:`
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        ${s}
      </div>
    `})}function k(){return u({id:"security",className:"bg-slate-950/50",content:`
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
                 ${i.Lock}
               </div>
               <div>
                 <h4 class="text-xl font-semibold text-white mb-2">Security by Design</h4>
                 <p class="text-slate-400">Integramos controles de seguridad en cada fase del ciclo de desarrollo, no al final.</p>
               </div>
             </div>
             
             <div class="flex items-start space-x-4">
               <div class="p-2 bg-purple-900/20 text-purple-400 rounded-lg mt-1">
                 ${i.Shield}
               </div>
               <div>
                 <h4 class="text-xl font-semibold text-white mb-2">Normativas y Compliance</h4>
                 <p class="text-slate-400">Sistemas preparados para cumplir con normativas de protección de datos y auditorías empresariales.</p>
               </div>
             </div>
           </div>
        </div>

      </div>
    `})}function S(){return u({id:"technologies",title:"Stack Tecnológico Moderno",subtitle:"Utilizamos las herramientas más eficientes y escalables del mercado actual.",content:`
      <div class="relative mt-8">
        <div class="flex flex-wrap justify-center gap-4 md:gap-8">
           <!-- Badges -->
           <div class="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
             Vite
           </div>
           <div class="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
             TypeScript
           </div>
           <div class="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
             Tailwind CSS
           </div>
           <div class="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
             Web Components
           </div>
           <div class="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
             Node.js
           </div>
           <div class="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
             PostgreSQL
           </div>
           <div class="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
             Docker
           </div>
           <div class="px-6 py-3 rounded-full bg-slate-900 border border-slate-700 text-slate-300 font-medium hover:border-cyan-500 hover:text-cyan-400 transition-colors cursor-default">
             AWS / Azure
           </div>
        </div>
      </div>
    `})}function L(){const s=[{icon:i.Lock,title:"Seguridad Empresarial",desc:"No es un añadido, es el núcleo. Protección de datos de grado bancario para tu negocio."},{icon:i.Zap,title:"Performance Extrema",desc:"Sitios y aplicaciones optimizados para cargar en milisegundos, mejorando SEO y conversión."},{icon:i.Globe,title:"Escalabilidad Global",desc:"Arquitecturas preparadas para crecer contigo, desde 100 hasta 1 millón de usuarios."},{icon:i.Code,title:"Código Limpio",desc:"Entregables mantenibles, documentados y construidos con los últimos estándares de la industria."}].map(o=>`
    <div class="flex gap-4 items-start group">
      <div class="bg-cyan-900/30 p-3 rounded-lg text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-colors duration-300 shrink-0">
        ${o.icon}
      </div>
      <div>
        <h3 class="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">${o.title}</h3>
        <p class="text-slate-400 leading-relaxed">${o.desc}</p>
      </div>
    </div>
  `).join("");return u({id:"why-us",className:"bg-slate-900/30",title:"¿Por qué SkaTecnology?",content:`
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8">
        <div class="space-y-8">
          ${s}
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
    `})}function x({type:t="text",placeholder:s="",label:o,id:l,name:e,required:a=!1}){return`
    <div class="space-y-2">
      ${o?`<label for="${l}" class="block text-sm font-medium text-slate-300">${o}</label>`:""}
      <input 
        type="${t}" 
        id="${l}" 
        name="${e}" 
        placeholder="${s}"
        ${a?"required":""}
        class="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-white placeholder-slate-500 transition-all duration-300 hover:border-slate-600"
      />
    </div>
  `}function E({placeholder:t="",label:s,id:o,name:l,required:e=!1,rows:a=4}){return`
    <div class="space-y-2">
      ${`<label for="${o}" class="block text-sm font-medium text-slate-300">${s}</label>`}
      <textarea 
        id="${o}" 
        name="${l}" 
        rows="${a}"
        placeholder="${t}"
        ${e?"required":""}
        class="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-white placeholder-slate-500 transition-all duration-300 hover:border-slate-600 resize-none"
      ></textarea>
    </div>
  `}function C(){return u({id:"contact",title:"Hablemos de tu Proyecto",subtitle:"Agenda una asesoría gratuita o solicita una cotización personalizada.",content:`
      <div class="max-w-2xl mx-auto glass-card p-6 md:p-10 relative overflow-hidden">
        <!-- Glow effect -->
        <div class="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-3xl -translate-y-1/2 translate-x-1/2 rounded-full pointer-events-none"></div>

        <form id="contact-form" class="space-y-6 relative z-10">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${x({id:"name",name:"name",label:"Nombre Completo",placeholder:"Juan Pérez",required:!0})}
            ${x({id:"company",name:"company",label:"Empresa",placeholder:"Mi Empresa S.A."})}
          </div>
          
          ${x({id:"email",name:"email",type:"email",label:"Correo Corporativo",placeholder:"juan@empresa.com",required:!0})}
          
          ${E({id:"message",name:"message",label:"Detalles del Proyecto",placeholder:"Cuéntanos qué necesitas construir...",required:!0})}
          
          <div class="pt-4">
            ${d({text:"Enviar Solicitud",variant:"primary",type:"submit",className:"w-full text-lg",id:"submit-btn"})}
          </div>
          
          <p class="text-center text-slate-500 text-sm mt-4">
            Tus datos están protegidos. Respondemos en menos de 24 horas.
          </p>
        </form>
      </div>
    `})}function T(){const t=new Date().getFullYear();return`
    <footer class="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div class="space-y-4">
            <a href="#" class="flex items-center space-x-2 text-2xl font-bold tracking-tight text-white mb-4">
               <span class="text-cyan-500">${i.Shield}</span>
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
          <p>&copy; ${t} SkaTecnology. Todos los derechos reservados.</p>
          <div class="flex space-x-6 mt-4 md:mt-0">
            <!-- Social links placeholder -->
            <a href="#" class="hover:text-white transition-colors">Twitter</a>
            <a href="#" class="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" class="hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  `}document.querySelector("#app").innerHTML=`
  <div class="bg-slate-950 min-h-screen text-slate-50 overflow-x-hidden">
    ${b()}
    <main>
      ${y()}
      ${$()}
      ${k()}
      ${S()}
      ${L()}
      ${C()}
    </main>
    ${T()}
  </div>
`;const m=document.getElementById("mobile-menu-btn"),v=document.getElementById("close-menu-btn"),g=document.getElementById("mobile-menu"),z=document.querySelectorAll(".mobile-link");function h(){g==null||g.classList.toggle("translate-x-full")}m==null||m.addEventListener("click",h);v==null||v.addEventListener("click",h);z.forEach(t=>t.addEventListener("click",h));const r=document.getElementById("navbar");window.addEventListener("scroll",()=>{window.scrollY>50?(r==null||r.classList.add("shadow-lg","bg-slate-950/95"),r==null||r.classList.remove("bg-slate-950/80")):(r==null||r.classList.remove("shadow-lg","bg-slate-950/95"),r==null||r.classList.add("bg-slate-950/80"))});const p=document.getElementById("contact-form"),n=document.getElementById("submit-btn");p==null||p.addEventListener("submit",t=>{if(t.preventDefault(),n){const s=n.innerHTML;n.innerHTML="Enviando...",n.disabled=!0,setTimeout(()=>{n.innerHTML="¡Mensaje Enviado!",n.classList.remove("btn-primary"),n.classList.add("bg-green-600","text-white"),p.reset(),setTimeout(()=>{n.innerHTML=s,n.disabled=!1,n.classList.add("btn-primary"),n.classList.remove("bg-green-600","text-white")},3e3)},1500)}});const j={threshold:.1,rootMargin:"0px 0px -50px 0px"},f=new IntersectionObserver(t=>{t.forEach(s=>{s.isIntersecting&&(s.target.classList.add("animate-slide-up"),s.target.classList.remove("opacity-0"),f.unobserve(s.target))})},j);document.querySelectorAll("section > div > div, .glass-card, h2").forEach(t=>{t.classList.add("opacity-0","transition-all","duration-700"),f.observe(t)});
