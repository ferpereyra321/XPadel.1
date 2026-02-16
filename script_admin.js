/* =========================================
   CEREBRO MAESTRO - Delta Digital System
   Versión: Unificada (Canchas + Gym + Shop)
   ========================================= */

// 1. USUARIOS Y SESIÓN
let USUARIOS_STAFF = JSON.parse(localStorage.getItem('staff_xpadel')) || [
    { user: "fernando", pass: "admin123", nombre: "Fernando (CEO)", permisos: ["canchas", "gym", "shop", "staff"] }
];

let logueado = JSON.parse(sessionStorage.getItem('sesion_activa')) || null;

window.onload = () => {
    if (logueado) {
        document.getElementById('section-login').classList.add('hidden');
        document.getElementById('section-admin').classList.remove('hidden');
        renderizarMenuPrincipal();
    }
};

/* --- SISTEMA DE ENTRADA --- */
function intentarLogin() {
    const u = document.getElementById('staff-user').value.toLowerCase().trim();
    const p = document.getElementById('staff-pass').value.trim();
    const encontrado = USUARIOS_STAFF.find(user => user.user === u && user.pass === p);

    if (encontrado) {
        logueado = encontrado;
        sessionStorage.setItem('sesion_activa', JSON.stringify(encontrado));
        document.getElementById('section-login').classList.add('hidden');
        document.getElementById('section-admin').classList.remove('hidden');
        renderizarMenuPrincipal();
    } else { 
        alert("❌ Credenciales incorrectas."); 
    }
}

function cerrarSesion() {
    sessionStorage.removeItem('sesion_activa');
    location.reload();
}

/* --- RENDERIZADO DEL MENÚ --- */
function renderizarMenuPrincipal() {
    const container = document.getElementById('view-admin');
    container.innerHTML = `
        <div class="flex justify-between items-center mb-10 bg-zinc-900/80 p-8 rounded-[2.5rem] border border-white/5 text-white fade-in">
            <div>
                <h3 class="text-xl font-black uppercase italic tracking-tighter text-white">Panel <span class="text-lime-400">Master</span></h3>
                <p class="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Bienvenido: ${logueado.nombre}</p>
            </div>
            <button onclick="cerrarSesion()" class="bg-red-500/10 text-red-500 px-6 py-2 rounded-xl text-[9px] font-black border border-red-500/20 hover:bg-red-500 hover:text-white transition">SALIR</button>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            <button onclick="verReservasCanchas()" class="glass p-6 rounded-3xl border-lime-400/20 text-center hover:border-lime-400 transition-all group">
                <i class="fa-solid fa-calendar-check text-lime-400 mb-2 block text-xl group-hover:scale-110 transition"></i>
                <span class="text-[9px] font-black uppercase text-zinc-500">Turnos Padel</span>
            </button>
            <button onclick="verAsistenciaGym()" class="glass p-6 rounded-3xl border-cyan-400/20 text-center hover:border-cyan-400 transition-all group">
                <i class="fa-solid fa-dumbbell text-cyan-400 mb-2 block text-xl group-hover:scale-110 transition"></i>
                <span class="text-[9px] font-black uppercase text-zinc-500">Gym</span>
            </button>
            <button onclick="verInventarioShop()" class="glass p-6 rounded-3xl border-purple-500/20 text-center hover:border-purple-500 transition-all group">
                <i class="fa-solid fa-store text-purple-500 mb-2 block text-xl group-hover:scale-110 transition"></i>
                <span class="text-[9px] font-black uppercase text-zinc-500">E-Shop</span>
            </button>
            <button onclick="verGestionTorneos()" class="glass p-6 rounded-3xl border-orange-500/20 text-center hover:border-orange-500 transition-all group">
                <i class="fa-solid fa-trophy text-orange-500 mb-2 block text-xl group-hover:scale-110 transition"></i>
                <span class="text-[9px] font-black uppercase text-zinc-500">Torneos</span>
             </button>
            <button onclick="alert('Próximamente')" class="glass p-6 rounded-3xl border-white/20 text-center hover:border-white transition-all group">
                <i class="fa-solid fa-users text-white mb-2 block text-xl group-hover:scale-110 transition"></i>
                <span class="text-[9px] font-black uppercase text-zinc-500">Staff</span>
            </button>
        </div>
        <div id="contenedor-tablas-admin" class="fade-in"></div>`;
}

/* =========================================
   🛒 MÓDULO: ADMIN SHOP (EL CORAZÓN DEL E-COMMERCE)
   ========================================= */
function verInventarioShop() {
    const div = document.getElementById('contenedor-tablas-admin');
    let inv = JSON.parse(localStorage.getItem('shop_xpadel')) || [];
    
    div.innerHTML = `
        <div class="bg-zinc-900/90 p-8 rounded-[3rem] border border-white/10 text-white shadow-2xl fade-in">
            <div class="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
                <div>
                    <h4 class="text-2xl font-black italic uppercase text-purple-500">Gestión de Stock</h4>
                    <p class="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Precios, Descuentos y Carrusel</p>
                </div>
                <div class="flex gap-2">
                    <button onclick="gestionarCategorias()" class="bg-zinc-800 text-white px-5 py-3 rounded-2xl font-black text-[9px] uppercase border border-white/5">Categorías</button>
                    <button onclick="abrirModalProducto()" class="bg-purple-600 text-white px-5 py-3 rounded-2xl font-black text-[9px] uppercase shadow-lg shadow-purple-600/20">+ NUEVO PRODUCTO</button>
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left">
                    <thead class="text-[10px] text-zinc-600 uppercase border-b border-white/5">
                        <tr>
                            <th class="p-4">Imagen</th>
                            <th class="p-4">Detalle</th>
                            <th class="p-4">Stock</th>
                            <th class="p-4">Precio</th>
                            <th class="p-4 text-center">Acciones</th>
                        </tr>
                    </thead>
                    <tbody class="text-[11px] font-bold">
                        ${inv.map(p => `
                            <tr class="border-b border-white/5 hover:bg-white/5 transition-all">
                                <td class="p-4"><img src="${p.img || 'https://via.placeholder.com/100'}" class="w-12 h-12 rounded-xl object-cover bg-black border border-white/10"></td>
                                <td class="p-4 uppercase">
                                    <p>${p.nombre}</p>
                                    <div class="flex gap-1 mt-1">
                                        ${p.promo ? '<span class="text-[7px] bg-yellow-400 text-black px-2 rounded-full font-black">CARRUSEL</span>' : ''}
                                        ${p.descuento > 0 ? `<span class="text-[7px] bg-green-500 text-black px-2 rounded-full font-black">${p.descuento}% OFF</span>` : ''}
                                    </div>
                                </td>
                                <td class="p-4">
                                    <span class="${p.stock < 5 ? 'text-red-500' : 'text-zinc-400'}">${p.stock} UNID.</span>
                                </td>
                                <td class="p-4 text-purple-400">$${Number(p.precio).toLocaleString()}</td>
                                <td class="p-4 text-center">
                                    <button onclick="abrirModalProducto(${p.id})" class="text-zinc-500 mr-3 hover:text-white transition"><i class="fa-solid fa-pen"></i></button>
                                    <button onclick="eliminarProducto(${p.id})" class="text-red-500/50 hover:text-red-500 transition"><i class="fa-solid fa-trash"></i></button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>`;
}

function abrirModalProducto(id = null) {
    const modal = document.getElementById('modal-datos');
    modal.classList.remove('hidden');
    let inv = JSON.parse(localStorage.getItem('shop_xpadel')) || [];
    let cats = JSON.parse(localStorage.getItem('cats_shop')) || ["Paletas", "Indumentaria", "Accesorios"];
    
    const p = id ? inv.find(x => x.id === id) : { nombre: '', precio: '', cat: '', img: '', stock: 0, desc: '', promo: false, descuento: 0 };

    document.getElementById('contenido-modal-datos').innerHTML = `
        <div class="glass p-10 rounded-[3.5rem] border border-white/10 text-white fade-in max-h-[90vh] overflow-y-auto custom-scroll">
            <h3 class="text-xl font-black uppercase text-center mb-8 italic text-purple-500">${id ? 'Editar' : 'Nuevo'} Producto</h3>
            <div class="space-y-4">
                <input type="text" id="p-nom" value="${p.nombre}" placeholder="Nombre" class="w-full bg-black border border-white/10 p-5 rounded-2xl text-white font-bold text-xs outline-none focus:border-purple-500">
                
                <div class="grid grid-cols-2 gap-3">
                    <select id="p-cat" class="bg-black border border-white/10 p-5 rounded-2xl text-[10px] font-black uppercase text-white">
                        ${cats.map(c => `<option value="${c}" ${p.cat === c ? 'selected' : ''}>${c}</option>`).join('')}
                    </select>
                    <input type="number" id="p-pre" value="${p.precio}" placeholder="Precio de Lista" class="bg-black border border-white/10 p-5 rounded-2xl text-white font-bold text-xs">
                </div>

                <div class="grid grid-cols-2 gap-3">
                    <input type="number" id="p-stock" value="${p.stock}" placeholder="Stock Actual" class="bg-black border border-white/10 p-5 rounded-2xl text-white font-bold text-xs">
                    <input type="number" id="p-off" value="${p.descuento}" placeholder="% Descuento" class="bg-black border border-white/10 p-5 rounded-2xl text-green-500 font-bold text-xs">
                </div>

                <textarea id="p-desc" placeholder="Descripción técnica..." class="w-full bg-black border border-white/10 p-5 rounded-2xl text-white font-bold text-xs h-24">${p.desc}</textarea>
                
                <input type="text" id="p-img" value="${p.img}" placeholder="URL de la Foto Real (jpg/png)" class="w-full bg-black border border-white/10 p-5 rounded-2xl text-purple-300 font-bold text-[9px]">
                
                <label class="flex items-center gap-3 p-4 bg-white/5 rounded-2xl cursor-pointer">
                    <input type="checkbox" id="p-promo" ${p.promo ? 'checked' : ''} class="w-5 h-5 accent-purple-600">
                    <span class="text-[9px] font-black uppercase text-zinc-400">Mostrar en el Carrusel de Ofertas</span>
                </label>
            </div>
            <button onclick="guardarProducto(${id})" class="w-full bg-purple-600 text-white py-6 rounded-3xl font-black uppercase text-[11px] mt-10 shadow-xl">Guardar Cambios</button>
            <button onclick="document.getElementById('modal-datos').classList.add('hidden')" class="w-full mt-4 text-zinc-600 font-bold uppercase text-[9px] text-center block">Cancelar</button>
        </div>`;
}

function guardarProducto(id = null) {
    const n = document.getElementById('p-nom').value;
    const c = document.getElementById('p-cat').value;
    const p = document.getElementById('p-pre').value;
    const s = document.getElementById('p-stock').value;
    const d = document.getElementById('p-desc').value;
    const i = document.getElementById('p-img').value;
    const pr = document.getElementById('p-promo').checked;
    const off = document.getElementById('p-off').value;

    if(!n || !p) return alert("Nombre y Precio son obligatorios");

    let inv = JSON.parse(localStorage.getItem('shop_xpadel')) || [];
    const nuevo = { id: id || Date.now(), nombre: n, cat: c, precio: p, stock: s, desc: d, img: i, promo: pr, descuento: off };

    if (id) { const idx = inv.findIndex(x => x.id === id); inv[idx] = nuevo; }
    else { inv.push(nuevo); }

    localStorage.setItem('shop_xpadel', JSON.stringify(inv));
    document.getElementById('modal-datos').classList.add('hidden');
    verInventarioShop();
}

function gestionarCategorias() {
    const div = document.getElementById('contenedor-tablas-admin');
    let cats = JSON.parse(localStorage.getItem('cats_shop')) || ["Paletas", "Indumentaria", "Accesorios"];
    div.innerHTML = `
        <div class="bg-zinc-900 p-10 rounded-[3rem] border border-white/10 text-white shadow-2xl max-w-2xl mx-auto">
            <h4 class="text-xl font-black italic uppercase text-purple-500 mb-8 text-center">Secciones del Shop</h4>
            <div class="flex gap-2 mb-8">
                <input type="text" id="new-cat" placeholder="Nueva categoría..." class="bg-black border border-white/10 p-4 rounded-xl flex-1 text-xs text-white outline-none">
                <button onclick="addCat()" class="bg-white text-black px-6 rounded-xl font-black text-[9px] uppercase">Añadir</button>
            </div>
            <div class="grid grid-cols-1 gap-2">
                ${cats.map(c => `<div class="p-3 glass rounded-xl flex justify-between items-center text-[9px] font-black uppercase">${c} <button onclick="delCat('${c}')" class="text-red-500 font-black">X</button></div>`).join('')}
            </div>
            <button onclick="verInventarioShop()" class="mt-8 text-[9px] text-zinc-600 font-bold uppercase w-full">← Volver al Inventario</button>
        </div>`;
}

function addCat() {
    const v = document.getElementById('new-cat').value.trim();
    if(!v) return;
    let cats = JSON.parse(localStorage.getItem('cats_shop')) || [];
    if(!cats.includes(v)) { cats.push(v); localStorage.setItem('cats_shop', JSON.stringify(cats)); gestionarCategorias(); }
}

function delCat(c) {
    let cats = JSON.parse(localStorage.getItem('cats_shop')).filter(x => x !== c);
    localStorage.setItem('cats_shop', JSON.stringify(cats));
    gestionarCategorias();
}

function eliminarProducto(id) {
    if(confirm("¿Eliminar producto?")) {
        let inv = JSON.parse(localStorage.getItem('shop_xpadel'));
        localStorage.setItem('shop_xpadel', JSON.stringify(inv.filter(x => x.id !== id)));
        verInventarioShop();
    }
}

/* =========================================
   MÓDULO 1: ADMIN CANCHAS (GRILLA Y DNI)
   ========================================= */
function verReservasCanchas() {
    const div = document.getElementById('contenedor-tablas-admin');
    let reservas = JSON.parse(localStorage.getItem('reservas_canchas')) || [];
    const hoy = new Date().toISOString().split('T')[0];

    div.innerHTML = `
        <div class="bg-zinc-900/80 p-8 rounded-[2.5rem] border border-white/10 text-white shadow-2xl fade-in">
            <div class="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
                <h4 class="text-xl font-black italic uppercase text-lime-400">Libro de Pistas</h4>
                <div class="flex gap-2 w-full md:w-auto">
                    <input type="date" id="filtro-fecha-admin" value="${hoy}" onchange="verReservasCanchas()" class="bg-black border border-white/10 p-3 rounded-xl text-[10px] font-black uppercase text-lime-400 outline-none">
                    <button onclick="abrirModalReservaManual()" class="bg-white text-black px-4 py-2 rounded-xl font-black text-[9px] uppercase hover:bg-lime-400 transition flex-1 md:flex-none">+ CARGAR TURNO</button>
                </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${[1, 2, 3, 4, 5, 6].map(nro => {
                    const fechaFiltro = document.getElementById('filtro-fecha-admin')?.value || hoy;
                    const deEstaPista = reservas.filter(r => r.idCancha == nro && r.fecha == fechaFiltro);
                    return `
                        <div class="glass p-6 rounded-3xl border border-white/5">
                            <p class="text-lime-400 font-black uppercase text-[10px] mb-4 border-b border-white/5 pb-2">Cancha ${nro}</p>
                            <div class="space-y-3">
                                ${deEstaPista.map(r => `
                                    <div class="bg-black/40 p-4 rounded-2xl border border-white/5 text-[11px] relative">
                                        <p class="font-black text-white uppercase">${r.cliente}</p>
                                        <p class="text-zinc-500 text-[9px]">DNI: ${r.dni} | <span class="text-lime-400">${r.hora} HS</span></p>
                                        <button onclick="borrarTurno(${r.id})" class="absolute top-4 right-4 text-red-500/50 hover:text-red-500"><i class="fa-solid fa-trash-can text-xs"></i></button>
                                    </div>`).join('')}
                                ${deEstaPista.length === 0 ? '<p class="text-zinc-700 font-bold uppercase text-[9px] text-center">Sin turnos hoy</p>' : ''}
                            </div>
                        </div>`;
                }).join('')}
            </div>
        </div>`;
}

function abrirModalReservaManual() {
    const modal = document.getElementById('modal-datos');
    const hoy = new Date().toISOString().split('T')[0];
    modal.classList.remove('hidden');
    document.getElementById('contenido-modal-datos').innerHTML = `
        <div class="glass p-10 rounded-[3.5rem] border border-white/10 text-white fade-in">
            <h3 class="text-xl font-black uppercase text-center mb-8 italic">Nueva Reserva <span class="text-lime-400">Manual</span></h3>
            <div class="space-y-4">
                <select id="m-cancha" class="w-full bg-black border border-white/10 p-5 rounded-2xl text-xs font-bold text-white uppercase outline-none focus:border-lime-400">
                    <option value="1">Cancha 1</option><option value="2">Cancha 2</option><option value="3">Cancha 3</option>
                    <option value="4">Cancha 4</option><option value="5">Cancha 5</option><option value="6">Cancha 6</option>
                </select>
                <input type="date" id="m-fecha" value="${hoy}" class="w-full bg-black border border-white/10 p-5 rounded-2xl text-xs font-bold text-white uppercase outline-none focus:border-lime-400">
                <input type="text" id="m-hora" placeholder="Hora (Ej: 15:30)" class="w-full bg-black border border-white/10 p-5 rounded-2xl text-xs font-bold text-white outline-none focus:border-lime-400">
                <input type="text" id="m-nom" placeholder="Nombre Cliente" class="w-full bg-black border border-white/10 p-5 rounded-2xl text-xs font-bold text-white outline-none focus:border-lime-400">
                <input type="number" id="m-dni" placeholder="DNI" class="w-full bg-black border border-white/10 p-5 rounded-2xl text-xs font-bold text-white outline-none focus:border-lime-400">
                <input type="tel" id="m-tel" placeholder="WhatsApp" class="w-full bg-black border border-white/10 p-5 rounded-2xl text-xs font-bold text-white outline-none focus:border-lime-400">
            </div>
            <button onclick="guardarReservaManual()" class="w-full bg-lime-400 text-black py-6 rounded-3xl font-black uppercase text-[10px] mt-10 shadow-xl">Confirmar Reserva</button>
            <button onclick="document.getElementById('modal-datos').classList.add('hidden')" class="w-full mt-4 text-zinc-600 font-bold uppercase text-[9px] text-center block">Cerrar</button>
        </div>`;
}

/* =========================================
   MÓDULO 2: ADMIN GYM (ASISTENCIA)
   ========================================= */
function verAsistenciaGym() {
    const div = document.getElementById('contenedor-tablas-admin');
    let crono = JSON.parse(localStorage.getItem('cronograma_gym')) || [];
    let inscriptos = JSON.parse(localStorage.getItem('reservas_gym')) || [];
    
    div.innerHTML = `
        <div class="bg-zinc-900/80 p-8 rounded-[2.5rem] border border-white/10 text-white shadow-2xl fade-in">
            <div class="flex justify-between items-center mb-10">
                <h4 class="text-xl font-black italic uppercase text-cyan-400">Asistencia Gym</h4>
                <button onclick="configurarClasesGym()" class="bg-white text-black px-4 py-2 rounded-xl font-black text-[9px] uppercase hover:bg-cyan-400 transition">Gestionar Clases</button>
            </div>
            <div class="space-y-6">
                ${crono.map(clase => {
                    const alumnos = inscriptos.filter(a => a.idClase == clase.id);
                    return `
                        <div class="glass p-6 rounded-3xl border border-white/5">
                            <div class="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
                                <div><p class="text-xs font-black uppercase text-cyan-400">${clase.actividad}</p>
                                <p class="text-[9px] font-bold text-zinc-500 uppercase">${clase.dia} | ${clase.hora} HS</p></div>
                                <span class="bg-zinc-800 text-zinc-400 text-[9px] px-3 py-1 rounded-full font-black">${alumnos.length} ALUMNOS</span>
                            </div>
                            <div class="space-y-2">
                                ${alumnos.map(a => `<div class="bg-black/40 p-3 rounded-xl flex justify-between items-center text-[10px] uppercase">
                                    <span>${a.cliente} <small class="text-zinc-600 ml-2">DNI: ${a.dni}</small></span>
                                    <button onclick="borrarInscriptoGym(${a.id})" class="text-red-500 hover:scale-125 transition"><i class="fa-solid fa-circle-xmark"></i></button>
                                </div>`).join('')}
                                ${alumnos.length === 0 ? '<p class="text-[9px] text-zinc-700 font-bold uppercase py-2">Sin inscriptos</p>' : ''}
                            </div>
                        </div>`;
                }).join('')}
            </div>
        </div>`;
}

function configurarClasesGym() {
    const div = document.getElementById('contenedor-tablas-admin');
    let crono = JSON.parse(localStorage.getItem('cronograma_gym')) || [];
    div.innerHTML = `
        <div class="bg-zinc-900 p-8 rounded-[2.5rem] border border-white/10 text-white shadow-2xl">
            <div class="flex justify-between items-center mb-8">
                <h4 class="text-xl font-black italic uppercase">Cronograma</h4>
                <button onclick="abrirModalNuevaClase()" class="bg-orange-400 text-black px-4 py-2 rounded-xl font-black text-[9px] uppercase hover:bg-white transition">+ NUEVA CLASE</button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${crono.map(c => `<div class="p-4 glass rounded-xl flex justify-between items-center border border-white/5 uppercase text-[10px] font-bold">
                    <span>${c.actividad} - ${c.dia} (${c.hora} HS)</span>
                    <button onclick="borrarClase(${c.id})" class="text-red-500 hover:scale-125 transition"><i class="fa-solid fa-trash-can"></i></button>
                </div>`).join('')}
            </div>
            <button onclick="verAsistenciaGym()" class="mt-8 text-[9px] text-zinc-500 font-bold uppercase hover:text-white transition">← Volver</button>
        </div>`;
}

function abrirModalNuevaClase() {
    const modal = document.getElementById('modal-datos');
    modal.classList.remove('hidden');
    document.getElementById('contenido-modal-datos').innerHTML = `
        <div class="glass p-10 rounded-[3.5rem] border border-white/10 text-white text-center">
            <h3 class="text-xl font-black uppercase italic mb-8">Nueva <span class="text-orange-400">Clase</span></h3>
            <div class="space-y-4 text-left">
                <input type="text" id="add-act" placeholder="Actividad" class="w-full bg-black border border-white/10 p-5 rounded-2xl outline-none focus:border-orange-400 font-bold text-xs text-white">
                <input type="text" id="add-pro" placeholder="Profesor" class="w-full bg-black border border-white/10 p-5 rounded-2xl outline-none focus:border-orange-400 font-bold text-xs text-white">
                <select id="add-dia" class="w-full bg-black border border-white/10 p-5 rounded-2xl text-[10px] font-bold uppercase text-white">
                    <option value="Lunes">Lunes</option><option value="Martes">Martes</option><option value="Miércoles">Miércoles</option><option value="Jueves">Jueves</option><option value="Viernes">Viernes</option><option value="Sábado">Sábado</option>
                </select>
                <input type="text" id="add-hor" placeholder="Hora" class="w-full bg-black border border-white/10 p-5 rounded-2xl font-bold text-xs text-center text-white">
            </div>
            <button onclick="confirmarNuevaClase()" class="w-full bg-orange-400 text-black py-6 rounded-3xl font-black uppercase text-[10px] mt-10">Confirmar</button>
        </div>`;
}

function confirmarNuevaClase() {
    const act = document.getElementById('add-act').value;
    const pro = document.getElementById('add-pro').value;
    const dia = document.getElementById('add-dia').value;
    const hor = document.getElementById('add-hor').value;
    if(!act || !hor) return alert("Faltan datos");
    let crono = JSON.parse(localStorage.getItem('cronograma_gym')) || [];
    crono.push({ id: Date.now(), actividad: act, profesor: pro, dia: dia, hora: hor });
    localStorage.setItem('cronograma_gym', JSON.stringify(crono));
    document.getElementById('modal-datos').classList.add('hidden');
    configurarClasesGym();
}

function borrarInscriptoGym(id) {
    let res = JSON.parse(localStorage.getItem('reservas_gym'));
    localStorage.setItem('reservas_gym', JSON.stringify(res.filter(x => x.id !== id)));
    verAsistenciaGym();
}

function borrarClase(id) {
    let crono = JSON.parse(localStorage.getItem('cronograma_gym'));
    localStorage.setItem('cronograma_gym', JSON.stringify(crono.filter(x => x.id !== id)));
    configurarClasesGym();
}