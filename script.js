/* =========================================
   1. CONFIGURACIÓN Y ESTADO (Delta Digital)
   ========================================= */
const HORARIOS = ["14:00", "15:30", "17:00", "18:30", "20:00", "21:30", "23:00", "00:00"];
const WHATSAPP_CLUB = "5493541294509";

// Persistencia con LocalStorage
let reservas = JSON.parse(localStorage.getItem('reservas_xpadel')) || [];
let seleccionTmp = { cancha: "", hora: "" };

/* =========================================
   2. RENDERIZADO DE CANCHAS
   ========================================= */
function renderizarCanchas() {
    const cont = document.getElementById('contenedor-canchas');
    if(!cont) return;
    cont.innerHTML = '';

    for(let i=1; i<=8; i++) {
        let nombrePista = `Pista ${i}`;
        
        // Crear slots de horarios dinámicos
        let slotsHTML = HORARIOS.map(h => {
            const ocupada = reservas.find(r => r.cancha === nombrePista && r.hora === h);
            if(ocupada) {
                return `<button disabled class="bg-red-500/10 text-red-500/40 text-[9px] p-2 rounded-lg border border-red-500/10 italic cursor-not-allowed">Ocupado</button>`;
            } else {
                return `<button onclick="prepararReserva(this, '${nombrePista}', '${h}')" 
                        class="bg-zinc-800/50 text-white text-[10px] p-2 rounded-lg border border-white/5 hover:border-lime-400 hover:bg-lime-400 hover:text-black transition-all font-bold">
                        ${h}
                        </button>`;
            }
        }).join('');

        cont.innerHTML += `
            <div class="bg-zinc-900/60 border border-white/10 p-6 rounded-[2.5rem] backdrop-blur-md flex flex-col justify-between shadow-xl group hover:border-white/20 transition-all h-full">
                <div>
                    <div class="flex justify-between items-start mb-4">
                        <span class="text-[9px] font-bold text-lime-400 uppercase tracking-widest bg-lime-400/10 px-2 py-1 rounded-md">Panoramic Indoor</span>
                        <i class="fa-solid fa-table-tennis-paddle-ball text-zinc-700 text-xl group-hover:text-lime-400 transition-colors"></i>
                    </div>
                    <h4 class="text-white font-black italic uppercase text-lg mb-4">${nombrePista}</h4>
                    <div class="grid grid-cols-4 gap-1.5 mb-6">${slotsHTML}</div>
                </div>
                <button id="btn-cancha-${i}" disabled class="w-full py-3 bg-zinc-800 text-zinc-600 rounded-2xl text-[10px] font-black uppercase transition-all border border-white/5">
                    Elige Horario
                </button>
            </div>
        `;
    }
}

/* =========================================
   3. LÓGICA DE RESERVAS
   ========================================= */
function prepararReserva(btn, cancha, hora) {

    
    const card = btn.closest('.bg-zinc-900\\/60');
    
    // Desmarcar previos en la tarjeta
    card.querySelectorAll('button').forEach(b => {
        if(!b.disabled && b.id === "") b.classList.remove('bg-lime-400', 'text-black', 'border-lime-400');
    });

    btn.classList.add('bg-lime-400', 'text-black', 'border-lime-400');

    // Activar botón de acción
    const actionBtn = card.querySelector('button[id^="btn-cancha-"]');
    actionBtn.disabled = false;
    actionBtn.className = "w-full py-3 bg-white text-black font-black rounded-2xl text-[10px] uppercase transition-all hover:bg-lime-400 shadow-lg";
    actionBtn.innerHTML = `Reservar ${hora} HS`;
    
    seleccionTmp = { cancha, hora };
    actionBtn.onclick = () => {
        document.getElementById('info-reserva-p').innerText = `${cancha} | TURNO ${hora} HS (90 MIN)`;
        document.getElementById('modal-datos-cliente').classList.remove('hidden');
    };
}

function confirmarReservaFinal() {
    const nom = document.getElementById('input-nombre').value;
    const dni = document.getElementById('input-dni').value;
    const tel = document.getElementById('input-telefono').value;

    if(!nom || !dni || !tel) return alert("⚠️ Completa los datos para continuar.");

    const btn = document.getElementById('btn-final-confirmar');
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-2"></i> PROCESANDO...';
    btn.disabled = true;

    // Guardar reserva
    const nuevaReserva = { id: Date.now(), ...seleccionTmp, cliente: nom, dni: dni, tel: tel };
    reservas.push(nuevaReserva);
    localStorage.setItem('reservas_xpadel', JSON.stringify(reservas));

    // WhatsApp
    const msg = `*NUEVA RESERVA XPADEL*%0A---%0A👤 *Cliente:* ${nom.toUpperCase()}%0A🆔 *DNI:* ${dni}%0A🎾 *Pista:* ${seleccionTmp.cancha}%0A⏰ *Hora:* ${seleccionTmp.hora} HS%0A---%0A_Powered by Delta Digital_`;
    const url = `https://wa.me/${WHATSAPP_CLUB}?text=${msg}`;

    setTimeout(() => {
        alert("🎯 ¡RESERVA EXITOSA!");
        window.open(url, '_blank');
        
        // Limpiar y resetear
        document.getElementById('input-nombre').value = "";
        document.getElementById('input-dni').value = "";
        document.getElementById('input-telefono').value = "";
        cerrarModalDatos();
        renderizarCanchas();
        
        btn.innerHTML = 'Finalizar Reserva <i class="fa-solid fa-chevron-right ml-1"></i>';
        btn.disabled = false;
    }, 1200);
}

/* =========================================
   4. ADMINISTRACIÓN
   ========================================= */
function accederDashboard() {
    // Entrar directo por ahora para facilitar pruebas
    document.getElementById('login-modal').classList.add('hidden');
    document.getElementById('seccion-inicio').classList.add('hidden');
    document.getElementById('vista-canchas').classList.add('hidden');
    document.getElementById('vista-admin').classList.remove('hidden');
    renderizarAdmin();
}

function renderizarAdmin() {
    const body = document.getElementById('tabla-reservas-body');
    body.innerHTML = '';

    if(reservas.length === 0) {
        body.innerHTML = '<tr><td colspan="4" class="p-20 text-center text-zinc-600 italic uppercase tracking-widest text-xs">Sin reservas activas</td></tr>';
        return;
    }

    reservas.forEach(r => {
        body.innerHTML += `
            <tr class="border-t border-white/5 hover:bg-white/5 transition-all text-white">
                <td class="p-6 font-black italic">${r.cancha} <span class="ml-2 bg-lime-400/20 text-lime-400 px-2 py-1 rounded text-[10px] not-italic font-bold">${r.hora}</span></td>
                <td class="p-6 font-bold text-zinc-200">${r.cliente}</td>
                <td class="p-6 text-zinc-400">DNI: ${r.dni}<br>TEL: ${r.tel}</td>
                <td class="p-6 text-center">
                    <button onclick="borrarReserva(${r.id})" class="w-10 h-10 bg-red-500/10 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </td>
            </tr>
        `;
    });
}

function borrarReserva(id) {
    if(confirm("¿Cancelar turno y liberar cancha?")) {
        reservas = reservas.filter(r => r.id !== id);
        localStorage.setItem('reservas_xpadel', JSON.stringify(reservas));
        renderizarAdmin();
    }
}

/* =========================================
   5. NAVEGACIÓN
   ========================================= */
function verModulo(mod) {
    if(mod === 'canchas') {
        document.getElementById('seccion-inicio').classList.add('hidden');
        document.getElementById('vista-canchas').classList.remove('hidden');
        renderizarCanchas();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function volverAlDashboard() {
    document.getElementById('seccion-inicio').classList.remove('hidden');
    document.getElementById('vista-canchas').classList.add('hidden');
    document.getElementById('vista-admin').classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function abrirLogin() { document.getElementById('login-modal').classList.remove('hidden'); }
function cerrarLogin() { document.getElementById('login-modal').classList.add('hidden'); }
function cerrarModalDatos() { document.getElementById('modal-datos-cliente').classList.add('hidden'); }