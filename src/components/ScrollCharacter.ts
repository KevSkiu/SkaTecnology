
export function ScrollCharacter(): string {
    return `
    <div id="character-wrapper" class="fixed bottom-10 right-10 z-50 pointer-events-none hidden md:block" style="perspective: 1000px;">
       
       <div id="char-bubble" class="absolute bottom-[95%] right-[25%] mb-2 bg-slate-900/80 backdrop-blur-md border border-cyan-500/30 text-cyan-50 px-4 py-2 rounded-xl rounded-br-none shadow-[0_0_15px_rgba(6,182,212,0.2)] opacity-0 transform translate-y-2 scale-95 transition-all duration-300 w-max max-w-[180px] text-xs font-medium z-50">
         <span id="char-text" class="leading-relaxed"></span><span class="inline-block w-1.5 h-3 bg-cyan-400 ml-1 animate-pulse align-middle"></span>
       </div>

       <svg id="ska-bot" width="120" height="180" viewBox="0 0 100 150" class="drop-shadow-2xl overflow-visible">
          
          <g id="bot-thrusters" transform="translate(50, 130)">
             <path d="M-10 0 L10 0 L5 15 L-5 15 Z" fill="#0e7490" />
             <ellipse cx="0" cy="18" rx="8" ry="3" fill="#22d3ee" class="animate-pulse" opacity="0.8" />
             <path d="M-12 5 L-18 12" stroke="#06b6d4" stroke-width="2" />
             <path d="M12 5 L18 12" stroke="#06b6d4" stroke-width="2" />
          </g>

          <g id="bot-torso" transform="translate(50, 90)">
             <rect x="-20" y="-30" width="40" height="50" rx="10" fill="#155e75" stroke="#22d3ee" stroke-width="1.5" />
             <circle cx="0" cy="-5" r="8" fill="#06b6d4" class="animate-pulse-slow" />
             <circle cx="0" cy="-5" r="4" fill="#ecfeff" />
             <path d="M-15 -20 L-5 -20 L-5 -15 L-15 -15 Z" fill="#0891b2" />
             <path d="M5 -20 L15 -20 L15 -15 L5 -15 Z" fill="#0891b2" />
          </g>

          <g id="bot-arm-l" transform="translate(25, 70)">
             <circle cx="0" cy="0" r="6" fill="#0891b2" />
             <path d="M0 0 L-10 20" stroke="#22d3ee" stroke-width="4" stroke-linecap="round" />
             <path d="M-10 20 L-5 35" stroke="#22d3ee" stroke-width="3" stroke-linecap="round" />
             <circle cx="-5" cy="35" r="4" fill="#ecfeff" />
          </g>

          <g id="bot-arm-r" transform="translate(75, 70)">
             <circle cx="0" cy="0" r="6" fill="#0891b2" />
             <path d="M0 0 L10 20" stroke="#22d3ee" stroke-width="4" stroke-linecap="round" />
             <path d="M10 20 L15 35" stroke="#22d3ee" stroke-width="3" stroke-linecap="round" />
             <circle cx="15" cy="35" r="4" fill="#ecfeff" />
          </g>

          <g id="bot-head" transform="translate(50, 50)">
             <path d="M-18 -25 L18 -25 L18 5 L10 12 L-10 12 L-18 5 Z" fill="#0e7490" stroke="#22d3ee" stroke-width="1.5" />
             <rect x="-14" y="-15" width="28" height="10" rx="2" fill="#020617" />
             <rect id="bot-eyes" x="-10" y="-12" width="20" height="4" rx="1" fill="#22d3ee" class="animate-blink" />
             <line x1="-18" y1="-10" x2="-22" y2="-20" stroke="#06b6d4" stroke-width="1" />
             <circle cx="-22" cy="-20" r="2" fill="#ef4444" class="animate-ping" />
          </g>

       </svg>
    </div>
  `;
}

export function initScrollCharacter() {
    const wrapper = document.getElementById('character-wrapper');
    const torso = document.getElementById('bot-torso');
    const head = document.getElementById('bot-head');
    const armL = document.getElementById('bot-arm-l');
    const armR = document.getElementById('bot-arm-r');
    const bubble = document.getElementById('char-bubble');
    const bubbleText = document.getElementById('char-text');

    if (!wrapper || !torso || !head) return;

    let lastScrollY = window.scrollY;
    let currentPose = 'idle';
    let targetRotation = 0;
    let currentRotation = 0;
    let floatY = 0;
    let floatPhase = 0;
    let typeTimeout: number;

    const sections = [
        { id: 'navbar', msg: '¡Sistemas listos!', pose: 'wave' },
        { id: 'services', msg: 'Analizando requerimientos...', pose: 'point-left' },
        { id: 'security', msg: ' Protocolo de defensa: ACTIVO', pose: 'guard' },
        { id: 'technologies', msg: 'Tecnología de punta.', pose: 'idle' },
        { id: 'why-us', msg: 'Optimización al 100%.', pose: 'flex' },
        { id: 'contact', msg: '¡Trabajemos juntos!', pose: 'point-down' },
    ];

    function update() {
        const scrollY = window.scrollY;
        const deltaY = scrollY - lastScrollY;
        const isMoving = Math.abs(deltaY) > 1;

        if (isMoving) {
            targetRotation = deltaY * 0.15;
            targetRotation = Math.max(-15, Math.min(15, targetRotation));
        } else {
            targetRotation = 0;
        }

        currentRotation += (targetRotation - currentRotation) * 0.1;

        if (!isMoving) {
            floatPhase += 0.05;
            floatY = Math.sin(floatPhase) * 5;
        } else {
            floatY = floatY * 0.9;
        }

        torso!.setAttribute('transform', `translate(50, ${90 + floatY}) rotate(${currentRotation})`);

        head!.setAttribute('transform', `translate(50, ${50 + floatY}) rotate(${-currentRotation * 0.5})`);

        const thrusterOffset = 130 + floatY - (currentRotation * 0.5);
        document.getElementById('bot-thrusters')?.setAttribute('transform', `translate(${50 - currentRotation}, ${thrusterOffset})`);

        applypose(currentPose, floatY, currentRotation);

        lastScrollY = scrollY;
        requestAnimationFrame(update);
    }

    function applypose(pose: string, float: number, rot: number) {
        if (!armL || !armR) return;
        const baseY = 70 + float;
        let lRot = 0 + rot;
        let rRot = 0 + rot;
        let lX = 25; let rX = 75;

        switch (pose) {
            case 'wave': rRot = -140 + Math.sin(Date.now() / 100) * 20; break;
            case 'point-left': lRot = -90; break;
            case 'point-down': lRot = 30; rRot = 30; break;
            case 'guard': lRot = -45; rRot = 45; lX = 35; rX = 65; break;
            case 'flex': lRot = -120; rRot = 120; break;
        }
        armL.setAttribute('transform', `translate(${lX}, ${baseY}) rotate(${lRot})`);
        armR.setAttribute('transform', `translate(${rX}, ${baseY}) rotate(${rRot})`);
    }

    function typeText(text: string) {
        if (!bubbleText) return;
        bubbleText.textContent = '';
        let i = 0;
        clearTimeout(typeTimeout);

        function type() {
            if (i < text.length) {
                bubbleText!.textContent += text.charAt(i);
                i++;
                typeTimeout = setTimeout(type, 60);
            }
        }
        type();
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id || (entry.target.tagName === 'NAV' ? 'navbar' : '');
                const sectionConfig = sections.find(s => s.id === id);

                if (sectionConfig) {
                    currentPose = sectionConfig.pose;
                    if (bubble && bubbleText && sectionConfig.msg !== bubbleText.textContent) {
                        bubble.classList.remove('opacity-0', 'translate-y-4', 'scale-95');
                        typeText(sectionConfig.msg);
                        setTimeout(() => bubble.classList.add('opacity-0', 'translate-y-4', 'scale-95'), 4000);
                    }
                }
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('section, nav').forEach(el => observer.observe(el));
    requestAnimationFrame(update);
}
