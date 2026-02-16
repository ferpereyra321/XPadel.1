/* === CEREBRO: CANCHAS (VISTA CLIENTE) === */

const TURNOS_PADEL = ["14:00", "15:30", "17:00", "18:30", "20:00", "21:30", "23:00", "00:00"];

document.addEventListener('DOMContentLoaded', () => {
    renderizarModuloCanchas();
});

function renderizarModuloCanchas() {
    const view = document.getElementById('view-modulo');
    if (!view) return;

    const hoy = new Date().toISOString().split('T')[0];

    view.innerHTML = `
        <div class="mb-10 bg-zinc-900/80 p-8 rounded-[3rem] border border-white/10 shadow-2xl fade-in text-white">
            <div class="flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <h2 class="text-3xl font-black uppercase italic text-white tracking-tighter">Reserva de <span class="text-lime-400">Pistas</span></h2>
                    <p class="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">Turnos de 90 min | 6 Canchas</p>
                </div>
                <div class="bg-black/40 p-4 rounded-2xl border border-white/5 w-full md:w-auto">
                    <p class="text-[9px] font-black text-lime-400 uppercase mb-2 ml-2">Seleccioná el día:</p>
                    <input type="date" id="fecha-busqueda" value="${hoy}" min="${hoy}" onchange="actualizarGrilla()" 
                    class="w-full md:w-56 bg-transparent text-white font-black outline-none cursor-pointer text-sm">
                </div>
            </div>
        </div>
        <div id="contenedor-pistas" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 fade-in"></div>
    `;
    actualizarGrilla();
}

function actualizarGrilla() {
    const fecha = document.getElementById('fecha-busqueda').value;
    const container = document.getElementById('contenedor-pistas');
    let reservas = JSON.parse(localStorage.getItem('reservas_canchas')) || [];
    
    container.innerHTML = ""; 

    for (let nro = 1; nro <= 6; nro++) {
        container.innerHTML += `
            <div class="glass p-8 rounded-[3rem] border border-white/5 flex flex-col hover:border-lime-400/30 transition-all duration-500">
                <h4 class="text-xl font-black uppercase italic text-white mb-6 border-b border-white/5 pb-4">Pista ${nro}</h4>
                <div class="grid grid-cols-2 gap-3">
                    ${TURNOS_PADEL.map(hora => {
                        const ocupado = reservas.find(r => r.idCancha == nro && r.fecha == fecha && r.hora == hora);
                        return ocupado ? 
                            `<div class="bg-red-500/10 border border-red-500/20 text-red-500/30 py-4 rounded-2xl text-[10px] font-black text-center italic uppercase">Ocupado</div>` :
                            `<button onclick="abrirReservaCancha(${nro}, '${hora}')" class="bg-lime-400/5 border border-lime-400/10 text-lime-400 py-4 rounded-2xl text-[10px] font-black hover:bg-lime-400 hover:text-black transition-all transform active:scale-95">${hora} HS</button>`;
                    }).join('')}
                </div>
            </div>`;
    }
}

function abrirReservaCancha(nro, hora) {
    const fecha = document.getElementById('fecha-busqueda').value;
    const modal = document.getElementById('modal-datos');
    modal.classList.remove('hidden');
    document.getElementById('contenido-modal-datos').innerHTML = `
        <div class="glass p-10 rounded-[3.5rem] border border-white/10 text-white fade-in text-center">
            <h3 class="text-2xl font-black uppercase italic mb-1 text-white">Agendar <span class="text-lime-400">Turno</span></h3>
            <p class="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-10">Pista ${nro} | ${fecha} | ${hora} HS</p>
            <div class="space-y-4 text-left">
                <input type="text" id="res-nom" placeholder="Nombre y Apellido" class="w-full bg-black border border-white/10 p-5 rounded-2xl outline-none focus:border-lime-400 font-bold text-white">
                <input type="number" id="res-dni" placeholder="DNI" class="w-full bg-black border border-white/10 p-5 rounded-2xl outline-none focus:border-lime-400 font-bold text-white">
                <input type="tel" id="res-tel" placeholder="WhatsApp" class="w-full bg-black border border-white/10 p-5 rounded-2xl outline-none focus:border-lime-400 font-bold text-white">
            </div>
            <button onclick="guardarTurno(${nro}, '${fecha}', '${hora}')" class="w-full bg-lime-400 text-black py-6 rounded-3xl font-black uppercase text-[11px] mt-10 shadow-xl">Confirmar Reserva</button>
            <button onclick="document.getElementById('modal-datos').classList.add('hidden')" class="w-full mt-4 text-zinc-600 font-bold uppercase text-[9px] tracking-widest">Cerrar</button>
        </div>`;
}

function guardarTurno(nro, fecha, hora) {
    const nom = document.getElementById('res-nom').value;
    const dni = document.getElementById('res-dni').value;
    const tel = document.getElementById('res-tel').value;

    if(!nom || !dni || !tel) return alert("⚠️ Completá todos los datos.");

    let reservas = JSON.parse(localStorage.getItem('reservas_canchas')) || [];
    reservas.push({ id: Date.now(), idCancha: nro, cliente: nom, dni: dni, tel: tel, fecha: fecha, hora: hora });
    localStorage.setItem('reservas_canchas', JSON.stringify(reservas));
    
    alert(`🎾 ¡Turno agendado con éxito!`);
    document.getElementById('modal-datos').classList.add('hidden');
    actualizarGrilla();
}