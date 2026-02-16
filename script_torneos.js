/* =============================================
   PÚBLICO - VISTA FIXTURE XL (SIN AMONTONAR)
   ============================================= */

window.renderizarModuloTorneos = function() {
    const view = document.getElementById('view-modulo');
    if (!view) return;

    const torneos = JSON.parse(localStorage.getItem('torneos_xpadel')) || [];
    if (torneos.length === 0) {
        view.innerHTML = "<p class='text-center py-20 text-zinc-600 uppercase font-black text-[10px]'>Próximamente nuevos torneos</p>";
        return;
    }

    const t = torneos[torneos.length - 1]; 
    const cats = ["7ma", "6ta", "5ta", "4ta"];
    let hayFixture = cats.some(c => localStorage.getItem(`zonas_${t.id}_${c}`));

    view.innerHTML = `
        <div class="bg-zinc-900 p-10 rounded-[3.5rem] border border-white/10 text-white shadow-2xl max-w-4xl mx-auto fade-in text-center relative overflow-hidden">
            <div class="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-orange-500/10 to-transparent pointer-events-none"></div>
            <h1 class="text-6xl font-black italic uppercase leading-none tracking-tighter mb-4">${t.nombre}</h1>
            <p class="text-orange-500 font-bold uppercase text-sm tracking-widest mb-10">${t.fecha}</p>
            
            <div class="flex flex-col md:flex-row gap-4">
                <button onclick="window.abrirFormInscripcion('${t.id}', '${t.nombre}')" class="flex-1 bg-orange-600 text-white font-black py-5 rounded-2xl uppercase text-xs shadow-xl active:scale-95 transition-all">Inscribirme</button>
                ${hayFixture ? `<button onclick="window.verFixturePublico('${t.id}', '${t.nombre}')" class="flex-1 bg-white text-black font-black py-5 rounded-2xl uppercase text-xs shadow-xl active:scale-95 transition-all">Ver Grupos y Fixture</button>` : ''}
            </div>
        </div>`;
};

window.verFixturePublico = function(id, nombre) {
    const modal = document.getElementById('modal-datos');
    const contenido = document.getElementById('contenido-modal-datos');
    const wrapper = contenido.parentElement;
    const cats = ["7ma", "6ta", "5ta", "4ta"];

    // FORZAR TAMAÑO EXTRA GRANDE (7XL) PARA EL FIXTURE
    wrapper.className = "fixed inset-0 z-[100] flex items-center justify-center p-4";
    contenido.className = "w-full max-w-7xl mx-auto"; 
    modal.classList.remove('hidden');

    let html = `
    <div class="bg-zinc-950 p-8 md:p-12 rounded-[3.5rem] text-white w-full border border-cyan-500/20 shadow-2xl overflow-y-auto max-h-[90vh] custom-scroll">
        <h3 class="text-4xl font-black uppercase italic text-center mb-12 text-cyan-400 tracking-tighter">${nombre} - Fixture Oficial</h3>
        <div class="space-y-20">
            ${cats.map(cat => {
                const zonas = JSON.parse(localStorage.getItem(`zonas_${id}_${cat}`));
                if(!zonas) return '';
                return `
                <div>
                    <h4 class="text-2xl font-black uppercase text-white mb-8 pl-6 border-l-8 border-cyan-500 tracking-widest italic">Categoría ${cat}</h4>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        ${zonas.map(z => `
                            <div class="bg-[#0a1120] border border-white/5 p-8 rounded-[2.5rem] shadow-2xl">
                                <p class="text-cyan-500 font-black text-sm mb-6 uppercase tracking-[0.4em] border-b border-white/5 pb-3 text-center">Zona ${z.letra}</p>
                                <div class="space-y-6">
                                    ${z.partidos.map(p => `
                                        <div class="bg-black/40 p-5 rounded-2xl border border-white/5 flex flex-col gap-4">
                                            <div class="flex justify-between items-center text-[11px] font-black uppercase">
                                                <span class="flex-1 ${p.ganador==1?'text-cyan-400':'text-zinc-500'}">${p.p1.jugador1.split(' ')[0]} / ${p.p1.jugador2.split(' ')[0]}</span>
                                                <div class="flex gap-2 mx-4">
                                                    <div class="bg-cyan-500/10 px-3 py-1.5 rounded-lg border border-cyan-500/20 text-cyan-300 font-mono text-xs">${p.sets[0].j1 || '0'}-${p.sets[0].j2 || '0'}</div>
                                                    ${p.sets[1].j1 || p.sets[1].j2 ? `<div class="bg-cyan-500/10 px-3 py-1.5 rounded-lg border border-cyan-500/20 text-cyan-300 font-mono text-xs">${p.sets[1].j1}-${p.sets[1].j2}</div>` : ''}
                                                    ${p.sets[2].j1 || p.sets[2].j2 ? `<div class="bg-orange-900/40 px-3 py-1.5 rounded-lg border border-orange-500/20 text-orange-300 font-mono text-xs">${p.sets[2].j1}-${p.sets[2].j2}</div>` : ''}
                                                </div>
                                                <span class="flex-1 text-right ${p.ganador==2?'text-cyan-400':'text-zinc-500'}">${p.p2.jugador1.split(' ')[0]} / ${p.p2.jugador2.split(' ')[0]}</span>
                                            </div>
                                            <div class="text-center text-[9px] font-bold text-zinc-600 tracking-widest uppercase bg-black/20 py-1 rounded-full">${p.horario || 'Horario a confirmar'}</div>
                                        </div>`).join('')}
                                </div>
                            </div>`).join('')}
                    </div>
                </div>`;
            }).join('')}
        </div>
        <button onclick="document.getElementById('modal-datos').classList.add('hidden')" class="w-full mt-16 bg-zinc-900 py-6 rounded-3xl font-black uppercase text-xs text-zinc-500 hover:text-white transition-all shadow-2xl">Cerrar Fixture</button>
    </div>`;
    contenido.innerHTML = html;
};

// --- INSCRIPCIÓN ---
window.abrirFormInscripcion = function(id, nombre) {
    const modal = document.getElementById('modal-datos');
    const contenido = document.getElementById('contenido-modal-datos');
    contenido.parentElement.className = "fixed inset-0 flex items-center justify-center z-50 p-4 max-w-lg mx-auto";
    modal.classList.remove('hidden');

    contenido.innerHTML = `
        <div class="bg-zinc-900 p-8 rounded-[3rem] text-white w-full border border-white/10 shadow-2xl">
            <h3 class="text-xl font-black text-center text-orange-500 italic mb-6 uppercase">Inscripción</h3>
            <div class="space-y-4">
                <select id="ins-cat" class="w-full bg-black border border-white/10 p-4 rounded-2xl text-white outline-none font-bold uppercase text-xs">
                    <option value="7ma">7ma Categ.</option><option value="6ta">6ta Categ.</option><option value="5ta">5ta Categ.</option><option value="4ta">4ta Categ.</option>
                </select>
                <input type="text" id="ins-p1" placeholder="Jugador 1" class="w-full bg-black border border-white/10 p-4 rounded-2xl text-white text-xs">
                <input type="text" id="ins-p2" placeholder="Jugador 2" class="w-full bg-black border border-white/10 p-4 rounded-2xl text-white text-xs">
                <input type="tel" id="ins-tel" placeholder="WhatsApp" class="w-full bg-black border border-white/10 p-4 rounded-2xl text-white text-xs">
            </div>
            <button onclick="window.guardarInscripcion('${id}')" class="w-full bg-orange-500 text-black font-black py-5 rounded-[2rem] uppercase text-xs mt-8">Confirmar</button>
        </div>`;
};

window.guardarInscripcion = function(torneoId) {
    const p1 = document.getElementById('ins-p1').value;
    const p2 = document.getElementById('ins-p2').value;
    const cat = document.getElementById('ins-cat').value;
    const tel = document.getElementById('ins-tel').value;

    if(!p1 || !p2 || !tel) return alert("Completá los campos");

    let inscripciones = JSON.parse(localStorage.getItem('inscripciones_torneos')) || [];
    inscripciones.push({ id: Date.now(), idTorneo: torneoId, jugador1: p1, jugador2: p2, categoria: cat, telefono: tel });
    localStorage.setItem('inscripciones_torneos', JSON.stringify(inscripciones));
    
    alert("¡Inscripto!");
    document.getElementById('modal-datos').classList.add('hidden');
    window.renderizarModuloTorneos();
};