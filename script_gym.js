/* === CEREBRO: GYM (VISTA CLIENTE) === */

document.addEventListener('DOMContentLoaded', () => {
    renderizarModuloGym();
});

function renderizarModuloGym() {
    const view = document.getElementById('view-modulo');
    if (!view) {
        setTimeout(renderizarModuloGym, 500);
        return;
    }

    let crono = JSON.parse(localStorage.getItem('cronograma_gym')) || [];

    view.innerHTML = `
        <div class="mb-10 bg-zinc-900/80 p-8 rounded-[3rem] border border-white/10 shadow-2xl fade-in text-white">
            <h2 class="text-3xl font-black uppercase italic text-white tracking-tighter">Cronograma <span class="text-cyan-400">Gym</span></h2>
            <p class="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">Entrenamiento funcional y alta intensidad</p>
        </div>
        <div id="grid-gym" class="grid grid-cols-1 md:grid-cols-3 gap-8 fade-in"></div>
    `;

    const grid = document.getElementById('grid-gym');
    if (crono.length === 0) {
        grid.innerHTML = `<p class="col-span-full text-center py-20 text-zinc-600 font-black uppercase text-[10px]">No hay clases programadas para esta semana.</p>`;
        return;
    }

    crono.forEach(c => {
        grid.innerHTML += `
            <div class="glass p-8 rounded-[3rem] border border-white/5 flex flex-col h-full hover:border-cyan-400/30 transition-all duration-500">
                <div class="flex justify-between items-start mb-6">
                    <div>
                        <span class="text-[9px] font-black text-cyan-400 uppercase tracking-widest">${c.dia}</span>
                        <h4 class="text-2xl font-black uppercase italic text-white">${c.actividad}</h4>
                    </div>
                    <span class="bg-cyan-400/10 text-cyan-400 px-3 py-1 rounded-full text-[10px] font-black">${c.hora} HS</span>
                </div>
                <p class="text-zinc-500 text-[10px] font-bold uppercase mb-8">Prof: ${c.profesor}</p>
                <button onclick="abrirReservaGym(${c.id})" class="w-full mt-auto py-4 bg-cyan-400 text-black font-black rounded-2xl uppercase text-[10px] hover:bg-white transition-all shadow-xl shadow-cyan-400/10">Reservar Lugar</button>
            </div>`;
    });
}

function abrirReservaGym(idClase) {
    const crono = JSON.parse(localStorage.getItem('cronograma_gym'));
    const clase = crono.find(c => c.id === idClase);
    const modal = document.getElementById('modal-datos');
    modal.classList.remove('hidden');

    document.getElementById('contenido-modal-datos').innerHTML = `
        <div class="glass p-10 rounded-[3.5rem] border border-white/10 text-white fade-in text-center">
            <h3 class="text-2xl font-black uppercase italic mb-1">Anotarse a <span class="text-cyan-400">${clase.actividad}</span></h3>
            <p class="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-10">${clase.dia} | ${clase.hora} HS</p>
            
            <div class="space-y-4 text-left">
                <input type="text" id="g-nom" placeholder="Nombre y Apellido" class="w-full bg-black border border-white/10 p-5 rounded-2xl outline-none focus:border-cyan-400 font-bold text-white">
                <input type="number" id="g-dni" placeholder="DNI (Sin puntos)" class="w-full bg-black border border-white/10 p-5 rounded-2xl outline-none focus:border-cyan-400 font-bold text-white">
                <input type="tel" id="g-tel" placeholder="WhatsApp" class="w-full bg-black border border-white/10 p-5 rounded-2xl outline-none focus:border-cyan-400 font-bold text-white">
            </div>

            <button onclick="guardarInscripcion(${clase.id})" class="w-full bg-cyan-400 text-black py-6 rounded-3xl font-black uppercase text-[11px] mt-10 shadow-xl">Confirmar Inscripción</button>
            <button onclick="document.getElementById('modal-datos').classList.add('hidden')" class="w-full mt-4 text-zinc-600 font-bold uppercase text-[9px]">Cerrar</button>
        </div>`;
}

function guardarInscripcion(idClase) {
    const nom = document.getElementById('g-nom').value;
    const dni = document.getElementById('g-dni').value;
    const tel = document.getElementById('g-tel').value;

    if (!nom || !dni || !tel) return alert("⚠️ Completá todos tus datos para la asistencia.");

    let reservas = JSON.parse(localStorage.getItem('reservas_gym')) || [];
    reservas.push({ id: Date.now(), idClase: idClase, cliente: nom, dni: dni, tel: tel });
    localStorage.setItem('reservas_gym', JSON.stringify(reservas));

    alert("💪 ¡Anotado! Nos vemos en el box.");
    document.getElementById('modal-datos').classList.add('hidden');
}