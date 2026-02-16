/* =========================================
   ADMIN TORNEOS - VERSIÓN SIN SALTOS
   ========================================= */

window.imagenTorneo = "";

// --- UTILIDAD: RESETEAR EL MODAL ---
window.prepararModal = function(tipo) {
    const modal = document.getElementById('modal-datos');
    const contenido = document.getElementById('contenido-modal-datos');
    const wrapper = contenido.parentElement;

    modal.classList.remove('hidden');
    
    if (tipo === 'full') {
        wrapper.className = "fixed inset-0 z-[100] bg-zinc-950 flex flex-col";
        contenido.className = "w-full h-full flex flex-col overflow-hidden";
    } else {
        wrapper.className = "fixed inset-0 flex items-center justify-center z-50 p-4 max-w-lg mx-auto";
        contenido.className = "w-full";
        contenido.style = "";
    }
};

// --- 1. LISTADO DE TORNEOS ---
window.verGestionTorneos = function() {
    const div = document.getElementById('contenedor-tablas-admin');
    if (!div) return;

    const torneos = JSON.parse(localStorage.getItem('torneos_xpadel')) || [];
    const inscripciones = JSON.parse(localStorage.getItem('inscripciones_torneos')) || [];

    div.innerHTML = `
        <div class="bg-zinc-900 p-8 rounded-[3rem] border border-orange-500/20 text-white shadow-2xl">
            <div class="flex justify-between items-center mb-10">
                <h4 class="text-2xl font-black uppercase text-orange-500 italic">Panel Admin</h4>
                <button onclick="window.abrirModalCrear()" class="bg-orange-500 text-black px-6 py-3 rounded-2xl font-black text-[10px] uppercase shadow-xl hover:bg-white transition">+ Crear Torneo</button>
            </div>
            <div class="space-y-6">
                ${torneos.map(t => {
                    const cant = inscripciones.filter(ins => String(ins.idTorneo) === String(t.id)).length;
                    return `
                    <div class="glass p-6 rounded-[2.5rem] border border-white/5 flex items-center justify-between">
                        <div>
                            <p class="font-black uppercase text-white leading-none">${t.nombre}</p>
                            <p class="text-[9px] text-zinc-500 font-bold mt-2 uppercase">${t.fecha} — ${cant} Parejas</p>
                        </div>
                        <div class="flex gap-2">
                            <button onclick="window.gestionarTorneo('${t.id}', '${t.nombre}')" class="bg-white text-black px-5 py-2 rounded-xl text-[10px] font-black uppercase hover:bg-orange-500 transition-all">Gestionar</button>
                            <button onclick="window.eliminarTorneo('${t.id}')" class="text-red-500/30 hover:text-red-500 transition"><i class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>`;
                }).join('')}
            </div>
        </div>`;
};

// --- 2. GESTIÓN DE RESULTADOS (PANTALLA COMPLETA) ---
window.gestionarTorneo = function(id, nombre) {
    window.prepararModal('full');
    const contenido = document.getElementById('contenido-modal-datos');

    const ins = (JSON.parse(localStorage.getItem('inscripciones_torneos')) || []).filter(i => String(i.idTorneo) === String(id));
    const categorias = ["7ma", "6ta", "5ta", "4ta"];

    contenido.innerHTML = `
        <div class="bg-zinc-900 border-b border-white/5 p-6 flex justify-between items-center shadow-2xl">
            <h3 class="text-3xl font-black uppercase italic text-orange-500">${nombre}</h3>
            <button onclick="window.cerrarTodo()" class="bg-zinc-800 hover:bg-red-500 text-white w-12 h-12 rounded-full flex items-center justify-center transition"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="flex-1 overflow-y-auto p-6 md:p-10 custom-scroll bg-[#050505]">
            <div class="max-w-[1600px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-10">
                
                <div class="xl:col-span-3 space-y-6">
                    <h4 class="text-xs font-black uppercase text-zinc-500 border-l-4 border-orange-500 pl-3">Parejas (${ins.length})</h4>
                    <div class="space-y-2">
                        ${ins.map(i => `<div class="bg-zinc-900/50 p-3 rounded-xl border border-white/5 text-[10px] uppercase font-bold text-zinc-300">${i.jugador1} / ${i.jugador2} <span class="text-orange-500 ml-2">[${i.categoria}]</span></div>`).join('')}
                    </div>
                </div>

                <div class="xl:col-span-9 space-y-10">
                    ${categorias.map(cat => {
                        const zonas = JSON.parse(localStorage.getItem(`zonas_${id}_${cat}`));
                        if (!zonas && ins.filter(i => i.categoria === cat).length === 0) return '';

                        return `
                        <div class="bg-zinc-900 rounded-[3rem] border border-white/10 p-8 shadow-2xl">
                            <div class="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                                <h4 class="text-4xl font-black uppercase italic text-white">${cat}</h4>
                                ${zonas ? 
                                    `<button onclick="window.borrarZonas('${id}', '${cat}')" class="text-red-500 font-bold text-[9px] uppercase bg-red-500/10 px-4 py-2 rounded-xl">Resetear</button>` :
                                    `<button onclick="window.generarZonas('${id}', '${cat}')" class="bg-orange-500 text-black font-black text-[10px] px-8 py-3 rounded-xl uppercase">Sortear Zonas</button>`
                                }
                            </div>
                            ${zonas ? `
                                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    ${zonas.map((z, zi) => `
                                        <div class="bg-black/40 border border-white/5 p-6 rounded-[2.5rem] relative">
                                            <span class="absolute top-0 right-0 bg-orange-600 text-black px-6 py-2 rounded-bl-3xl rounded-tr-[2.5rem] font-black text-xs">ZONA ${z.letra}</span>
                                            <div class="mt-8 space-y-6">
                                                ${z.partidos.map((p, pi) => {
                                                    // IDs únicos para actualizar sin recargar
                                                    const idU1 = `name-${zi}-${pi}-1`;
                                                    const idU2 = `name-${zi}-${pi}-2`;
                                                    return `
                                                    <div class="bg-zinc-900/80 p-5 rounded-3xl border border-white/5">
                                                        <div class="flex justify-between items-center mb-2">
                                                            <span id="${idU1}" class="text-[10px] font-black uppercase w-full ${p.ganador === 1 ? 'text-green-400' : 'text-zinc-500'}">${p.p1.jugador1} / ${p.p1.jugador2}</span>
                                                            <div class="flex gap-1">
                                                                ${[0,1,2].map(s => `<input type="number" value="${p.sets[s].j1}" class="w-10 h-10 bg-black text-center text-white font-bold rounded-lg border border-white/10 focus:border-orange-500 outline-none" onchange="window.actRes('${id}','${cat}',${zi},${pi},${s},'j1',this.value,'${idU1}','${idU2}')">`).join('')}
                                                            </div>
                                                        </div>
                                                        <div class="flex justify-between items-center">
                                                            <span id="${idU2}" class="text-[10px] font-black uppercase w-full ${p.ganador === 2 ? 'text-green-400' : 'text-zinc-500'}">${p.p2.jugador1} / ${p.p2.jugador2}</span>
                                                            <div class="flex gap-1">
                                                                ${[0,1,2].map(s => `<input type="number" value="${p.sets[s].j2}" class="w-10 h-10 bg-black text-center text-white font-bold rounded-lg border border-white/10 focus:border-orange-500 outline-none" onchange="window.actRes('${id}','${cat}',${zi},${pi},${s},'j2',this.value,'${idU1}','${idU2}')">`).join('')}
                                                            </div>
                                                        </div>
                                                    </div>
                                                `;}).join('')}
                                            </div>
                                        </div>`).join('')}
                                </div>
                            ` : '<p class="text-zinc-700 font-bold text-center py-10 uppercase text-xs">Esperando sorteo</p>'}
                        </div>`;
                    }).join('')}
                </div>
            </div>
        </div>`;
};

// --- 3. LÓGICA DE DATOS (SIN SALTOS) ---
window.actRes = function(id, cat, zi, pi, si, ju, val, idU1, idU2) {
    let key = `zonas_${id}_${cat}`;
    let data = JSON.parse(localStorage.getItem(key));
    data[zi].partidos[pi].sets[si][ju] = val;

    // Calcular ganador
    let s1 = 0, s2 = 0;
    data[zi].partidos[pi].sets.forEach(s => {
        let v1 = parseInt(s.j1); let v2 = parseInt(s.j2);
        if(v1 > v2) s1++; if(v2 > v1) s2++;
    });

    let ganador = 0;
    if(s1 >= 2) ganador = 1; else if(s2 >= 2) ganador = 2;
    data[zi].partidos[pi].ganador = ganador;

    localStorage.setItem(key, JSON.stringify(data));

    // ACTUALIZACIÓN VISUAL INMEDIATA (Evita el salto de página)
    const el1 = document.getElementById(idU1);
    const el2 = document.getElementById(idU2);
    if(el1 && el2) {
        el1.className = `text-[10px] font-black uppercase w-full ${ganador === 1 ? 'text-green-400' : 'text-zinc-500'}`;
        el2.className = `text-[10px] font-black uppercase w-full ${ganador === 2 ? 'text-green-400' : 'text-zinc-500'}`;
    }
};

window.generarZonas = function(id, cat) {
    let ins = (JSON.parse(localStorage.getItem('inscripciones_torneos')) || []).filter(i => String(i.idTorneo) === String(id) && i.categoria === cat);
    if(ins.length < 3) return alert("Mínimo 3 parejas");
    ins.sort(() => Math.random() - 0.5);
    let numZonas = Math.ceil(ins.length / 3);
    let zonas = [];
    for(let i=0; i<numZonas; i++){
        let integran = ins.splice(0, Math.ceil(ins.length / (numZonas-i)));
        let partidos = [];
        for(let a=0; a<integran.length; a++){
            for(let b=a+1; b<integran.length; b++){
                partidos.push({ p1: integran[a], p2: integran[b], ganador: 0, sets: [{j1:'',j2:''},{j1:'',j2:''},{j1:'',j2:''}], horario: "A definir" });
            }
        }
        zonas.push({ letra: String.fromCharCode(65+i), parejas: integran, partidos });
    }
    localStorage.setItem(`zonas_${id}_${cat}`, JSON.stringify(zonas));
    window.gestionarTorneo(id, "Cargando...");
};

window.borrarZonas = function(id, cat) {
    if(confirm("¿Borrar sorteo?")) {
        localStorage.removeItem(`zonas_${id}_${cat}`);
        window.gestionarTorneo(id, "Cargando...");
    }
};

// --- 4. ALTA Y OTROS ---
window.abrirModalCrear = function() {
    window.prepararModal('chico');
    document.getElementById('contenido-modal-datos').innerHTML = `
        <div class="bg-zinc-900 p-8 rounded-[3rem] text-white shadow-2xl border border-white/10">
            <h3 class="text-xl font-black mb-6 text-orange-500 uppercase italic text-center">Nuevo Torneo</h3>
            <input type="text" id="t-nom" placeholder="Nombre" class="w-full bg-black border border-white/10 p-4 rounded-2xl mb-4 text-xs outline-none">
            <input type="date" id="t-fec" class="w-full bg-black border border-white/10 p-4 rounded-2xl mb-6 text-xs text-white">
            <button onclick="window.saveT()" class="w-full bg-orange-500 text-black font-black p-4 rounded-2xl uppercase text-xs">Publicar</button>
        </div>`;
};

window.saveT = function() {
    const n = document.getElementById('t-nom').value;
    const f = document.getElementById('t-fec').value;
    if(!n || !f) return alert("Faltan datos");
    let t = JSON.parse(localStorage.getItem('torneos_xpadel')) || [];
    t.push({ id: Date.now().toString(), nombre: n, fecha: f });
    localStorage.setItem('torneos_xpadel', JSON.stringify(t));
    window.cerrarTodo();
};

window.cerrarTodo = function() {
    document.getElementById('modal-datos').classList.add('hidden');
    window.verGestionTorneos();
};

window.eliminarTorneo = function(id) {
    if(confirm("¿Eliminar?")) {
        let t = JSON.parse(localStorage.getItem('torneos_xpadel')) || [];
        localStorage.setItem('torneos_xpadel', JSON.stringify(t.filter(x => String(x.id) !== String(id))));
        window.verGestionTorneos();
    }
};