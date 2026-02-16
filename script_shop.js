/* =============================================
   MOTOR DE TIENDA: XPADEL STORE (PRO)
   ============================================= */

let carrito = JSON.parse(localStorage.getItem('carrito_xpadel')) || [];
const COSTO_ENVIO = 1500; 
const DESCUENTO_CONTADO = 0.10; // 10% de descuento

// Variables de estado del checkout
let envioSeleccionado = null; 
let metodoSeleccionado = null;

// Función principal que llama tu shop.html
function renderizarModuloShop() {
    const view = document.getElementById('view-modulo');
    if (!view) return;

    let productos = JSON.parse(localStorage.getItem('shop_xpadel')) || [];
    let categorias = JSON.parse(localStorage.getItem('cats_shop')) || ["Paletas", "Indumentaria", "Accesorios"];

    // Si el shop está vacío, cargamos unos productos pro de muestra para que no se vea feo
    if (productos.length === 0) {
        productos = [
            { id: 1, nombre: "Bullpadel Vertex 03", cat: "Paletas", precio: "320000", img: "https://acdn.mitiendanube.com/stores/001/161/447/products/vertex-03-231-64157121289196324b16758652613531-1024-1024.webp", promo: true },
            { id: 2, nombre: "Zapatillas Asics Solution", cat: "Indumentaria", precio: "185000", img: "https://acdn.mitiendanube.com/stores/094/342/products/asics-solution-speed-ff-2-blue-11-2092572b9a149c402116812239634710-1024-1024.jpg", promo: true },
            { id: 3, nombre: "Tubo Pelotas Head Pro", cat: "Accesorios", precio: "11500", img: "https://acdn.mitiendanube.com/stores/001/161/447/products/head-pro-can1-c3008447d483b5443316255836934812-1024-1024.jpg", promo: false }
        ];
        localStorage.setItem('shop_xpadel', JSON.stringify(productos));
    }

    view.innerHTML = `
        <div onclick="abrirModalCarrito()" class="fixed bottom-10 right-10 z-[100] bg-purple-600 text-white w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center shadow-2xl cursor-pointer hover:scale-110 transition-all border-2 border-white/20 group">
            <i class="fa-solid fa-cart-shopping text-xl md:text-2xl"></i>
            <span id="cart-count" class="absolute -top-1 -right-1 bg-white text-purple-600 text-[10px] font-black w-7 h-7 rounded-full flex items-center justify-center border-2 border-purple-600">${carrito.length}</span>
        </div>

        <div id="shop-carousel" class="relative w-full mb-12 overflow-hidden rounded-[2.5rem] md:rounded-[3.5rem] border border-white/10 shadow-2xl h-[300px] md:h-[450px] bg-zinc-900/50">
            <div id="carousel-track" class="flex h-full transition-transform duration-700 ease-in-out"></div>
            <div id="carousel-dots" class="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2"></div>
        </div>

        <div class="flex flex-wrap justify-center gap-3 mb-12">
            <button onclick="filtrarShop('TODOS')" class="cat-btn bg-white text-black px-8 py-3 rounded-2xl font-black text-[9px] uppercase tracking-widest transition-all">Todos</button>
            ${categorias.map(c => `
                <button onclick="filtrarShop('${c}')" class="cat-btn glass text-white px-8 py-3 rounded-2xl font-black text-[9px] uppercase tracking-widest hover:border-purple-500 transition-all">${c}</button>
            `).join('')}
        </div>

        <div id="grid-productos" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-20"></div>
    `;

    iniciarCarrusel(productos);
    mostrarProductos(productos);
}

// --- LOGICA DE PRODUCTOS ---
function mostrarProductos(lista) {
    const grid = document.getElementById('grid-productos');
    grid.innerHTML = lista.map(p => `
        <div class="glass p-6 rounded-[2.5rem] border border-white/5 flex flex-col h-full group hover:border-purple-500/40 transition-all duration-500 relative">
            <div class="absolute top-4 left-4 z-10">
                <span class="bg-green-500 text-black text-[7px] font-black px-3 py-1 rounded-full uppercase italic shadow-lg">10% OFF EFECTIVO</span>
            </div>
            <div class="aspect-square rounded-[2rem] overflow-hidden mb-6 bg-zinc-900">
                <img src="${p.img || 'https://via.placeholder.com/400'}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
            </div>
            <p class="text-[9px] font-black text-purple-500 uppercase tracking-widest mb-1">${p.cat}</p>
            <h4 class="text-lg font-black text-white uppercase italic mb-2">${p.nombre}</h4>
            <div class="mb-6">
                <p class="text-2xl font-black text-white">$${Number(p.precio).toLocaleString()}</p>
                <p class="text-[9px] font-bold text-zinc-500 uppercase italic">O 3 cuotas sin interés de <span class="text-white">$${(Number(p.precio)/3).toLocaleString(undefined, {maximumFractionDigits:0})}</span></p>
            </div>
            <button onclick="agregarAlCarrito(${p.id})" class="w-full py-4 bg-white text-black font-black rounded-2xl uppercase text-[10px] hover:bg-purple-600 hover:text-white transition-all shadow-xl active:scale-95">
                Sumar al carrito
            </button>
        </div>
    `).join('');
}

function iniciarCarrusel(productos) {
    const track = document.getElementById('carousel-track');
    const destacados = productos.filter(p => p.promo).slice(0, 3);
    if (destacados.length === 0) return document.getElementById('shop-carousel').classList.add('hidden');

    track.innerHTML = destacados.map(p => `
        <div class="min-w-full h-full relative">
            <img src="${p.img}" class="w-full h-full object-cover opacity-40">
            <div class="absolute inset-0 flex flex-col justify-center p-12">
                <span class="text-purple-500 font-black uppercase text-[10px] tracking-[0.4em] mb-4">Destacado de la semana</span>
                <h2 class="text-4xl md:text-6xl font-black italic uppercase text-white mb-6 leading-none">${p.nombre}</h2>
                <button onclick="agregarAlCarrito(${p.id})" class="w-fit px-10 py-4 bg-purple-600 text-white font-black rounded-2xl uppercase text-[10px] hover:bg-white hover:text-black transition-all">Comprar ahora</button>
            </div>
        </div>
    `).join('');
}

// --- CARRITO Y CHECKOUT ---
function agregarAlCarrito(id) {
    const productos = JSON.parse(localStorage.getItem('shop_xpadel'));
    const p = productos.find(x => x.id == id);
    carrito.push(p);
    localStorage.setItem('carrito_xpadel', JSON.stringify(carrito));
    document.getElementById('cart-count').innerText = carrito.length;
    
    // Animación feedback
    const btn = document.getElementById('cart-count');
    btn.classList.add('scale-150');
    setTimeout(() => btn.classList.remove('scale-150'), 200);
}

function abrirModalCarrito() {
    const modal = document.getElementById('modal-datos');
    modal.classList.remove('hidden');
    renderizarContenidoCarrito();
}

function renderizarContenidoCarrito() {
    const subtotal = carrito.reduce((s, p) => s + Number(p.precio), 0);
    
    document.getElementById('contenido-modal-datos').innerHTML = `
        <div class="glass p-6 md:p-10 rounded-[2.5rem] text-white fade-in shadow-2xl max-h-[90vh] flex flex-col">
            <h3 class="text-xl font-black uppercase italic mb-6 text-center text-purple-500 shrink-0">Bolsa de Compras</h3>
            
            <div class="overflow-y-auto flex-1 pr-2 custom-scroll mb-6">
                ${carrito.map((p, i) => `
                    <div class="flex justify-between items-center bg-white/5 p-4 rounded-2xl mb-3 border border-white/5">
                        <div class="max-w-[160px]">
                            <p class="text-[10px] font-black uppercase truncate">${p.nombre}</p>
                            <p class="text-purple-400 font-bold text-[9px]">$${Number(p.precio).toLocaleString()}</p>
                        </div>
                        <button onclick="quitar(${i})" class="text-red-500 p-2"><i class="fa-solid fa-trash-can"></i></button>
                    </div>`).join('')}
                ${carrito.length === 0 ? '<p class="text-center text-zinc-600 uppercase font-black py-10 text-[9px]">Tu bolsa está vacía</p>' : ''}
            </div>

            <div class="space-y-4 border-t border-white/10 pt-6 shrink-0">
                <div class="grid grid-cols-2 gap-2">
                    <button onclick="setEnvio(0)" class="py-3 rounded-xl border border-white/10 text-[8px] font-black uppercase ${envioSeleccionado === 0 ? 'bg-purple-600' : ''}">Retiro Local</button>
                    <button onclick="setEnvio(${COSTO_ENVIO})" class="py-3 rounded-xl border border-white/10 text-[8px] font-black uppercase ${envioSeleccionado > 0 ? 'bg-purple-600' : ''}">Envío ($${COSTO_ENVIO})</button>
                </div>
                <div class="grid grid-cols-2 gap-2">
                    <button onclick="setMetodo('CONTADO')" class="py-3 rounded-xl border border-white/10 text-[8px] font-black uppercase ${metodoSeleccionado === 'CONTADO' ? 'bg-green-600' : ''}">Contado (-10%)</button>
                    <button onclick="setMetodo('TARJETA')" class="py-3 rounded-xl border border-white/10 text-[8px] font-black uppercase ${metodoSeleccionado === 'TARJETA' ? 'bg-purple-600' : ''}">Tarjeta</button>
                </div>

                <div id="resumen" class="p-4 bg-white/5 rounded-2xl text-[9px] font-bold uppercase space-y-1">
                    ${metodoSeleccionado && envioSeleccionado !== null ? generarResumen() : '<p class="text-center text-zinc-500">Seleccioná envío y pago</p>'}
                </div>

                ${envioSeleccionado !== null && metodoSeleccionado !== null ? `
                    <button onclick="abrirCheckout()" class="w-full bg-white text-black py-5 rounded-3xl font-black uppercase text-[10px] shadow-xl">Confirmar Pedido</button>
                ` : ''}
                <button onclick="cerrarModal()" class="w-full text-zinc-600 font-black uppercase text-[8px] mt-2">Seguir comprando</button>
            </div>
        </div>`;
}

function setEnvio(c) { envioSeleccionado = c; renderizarContenidoCarrito(); }
function setMetodo(m) { metodoSeleccionado = m; renderizarContenidoCarrito(); }

function generarResumen() {
    const sub = carrito.reduce((s, p) => s + Number(p.precio), 0);
    const desc = metodoSeleccionado === 'CONTADO' ? sub * DESCUENTO_CONTADO : 0;
    const total = sub - desc + envioSeleccionado;
    return `
        <div class="flex justify-between"><span>Subtotal:</span><span>$${sub.toLocaleString()}</span></div>
        <div class="flex justify-between text-green-500"><span>Ahorro:</span><span>-$${desc.toLocaleString()}</span></div>
        <div class="flex justify-between text-purple-400"><span>Envío:</span><span>$${envioSeleccionado.toLocaleString()}</span></div>
        <div class="flex justify-between text-lg font-black text-white pt-2 border-t border-white/10 mt-2"><span>TOTAL:</span><span>$${total.toLocaleString()}</span></div>
    `;
}

function abrirCheckout() {
    document.getElementById('contenido-modal-datos').innerHTML = `
        <div class="glass p-10 rounded-[3.5rem] border border-white/10 text-white fade-in text-center shadow-2xl">
            <h3 class="text-xl font-black uppercase italic mb-8 text-purple-500">Datos de Entrega</h3>
            <div class="space-y-4 text-left">
                <input type="text" id="env-nom" placeholder="Nombre completo" class="w-full bg-black/40 border border-white/10 p-5 rounded-2xl outline-none text-white font-bold text-xs focus:border-purple-500">
                <input type="text" id="env-dir" placeholder="Dirección / Localidad" class="w-full bg-black/40 border border-white/10 p-5 rounded-2xl outline-none text-white font-bold text-xs focus:border-purple-500">
                <input type="tel" id="env-tel" placeholder="WhatsApp" class="w-full bg-black/40 border border-white/10 p-5 rounded-2xl outline-none text-white font-bold text-xs focus:border-purple-500">
            </div>
            <button onclick="finalizarWA()" class="w-full bg-purple-600 text-white py-6 rounded-3xl font-black uppercase text-[11px] mt-10 shadow-xl">Finalizar por WhatsApp</button>
            <button onclick="renderizarContenidoCarrito()" class="w-full mt-4 text-zinc-600 font-bold uppercase text-[9px]">Atrás</button>
        </div>`;
}

function finalizarWA() {
    const n = document.getElementById('env-nom').value;
    const d = document.getElementById('env-dir').value;
    const t = document.getElementById('env-tel').value;
    if(!n || !t) return alert("Faltan datos.");

    const sub = carrito.reduce((s, p) => s + Number(p.precio), 0);
    const desc = metodoSeleccionado === 'CONTADO' ? sub * DESCUENTO_CONTADO : 0;
    const total = sub - desc + envioSeleccionado;
    const lista = carrito.map(p => `- ${p.nombre}`).join('%0A');

    const msg = `*PEDIDO XPADEL STORE*%0A---%0A👤 *Cliente:* ${n}%0A🏠 *Entrega:* ${envioSeleccionado === 0 ? 'Retiro Local' : d}%0A💳 *Pago:* ${metodoSeleccionado}%0A---%0A📦 *Items:*%0A${lista}%0A---%0A💰 *TOTAL: $${total.toLocaleString()}*`;
    
    window.open(`https://wa.me/3541294509?text=${msg}`, '_blank');
    carrito = [];
    localStorage.setItem('carrito_xpadel', JSON.stringify(carrito));
    location.reload();
}

function quitar(i) {
    carrito.splice(i, 1);
    localStorage.setItem('carrito_xpadel', JSON.stringify(carrito));
    renderizarContenidoCarrito();
    document.getElementById('cart-count').innerText = carrito.length;
}

function filtrarShop(cat) {
    let productos = JSON.parse(localStorage.getItem('shop_xpadel')) || [];
    const filtrados = (cat === 'TODOS') ? productos : productos.filter(p => p.cat === cat);
    mostrarProductos(filtrados);
}