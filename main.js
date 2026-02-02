
/**
 * main.js - LEXGM CRM Core Engine
 * Maneja la inyección de Sidebar/Header y estados de navegación
 */

document.addEventListener('DOMContentLoaded', () => {
    injectSidebar();
    injectHeader();
    initializeIcons();
});

function injectSidebar() {
    const container = document.getElementById('sidebar-container');
    if (!container) return;

    const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';

    const menuItems = [
        { id: 'dashboard.html', label: 'Dashboard', icon: 'layout-dashboard' },
        { id: 'clientes.html', label: 'Clientes', icon: 'users' },
        { id: 'causas.html', label: 'Causas', icon: 'briefcase' },
        { id: 'agenda.html', label: 'Agenda', icon: 'calendar' },
        { id: 'facturacion.html', label: 'Honorarios', icon: 'dollar-sign' }
    ];

    const html = `
        <aside class="w-64 bg-slate-900 text-white flex flex-col z-50 transition-all">
            <div class="p-6 flex items-center gap-3">
                <div class="bg-amber-500 p-2 rounded-lg">
                    <i data-lucide="briefcase" class="text-slate-900 w-6 h-6"></i>
                </div>
                <div>
                    <h1 class="font-serif text-xl font-bold text-amber-500">LEXGM</h1>
                    <p class="text-[10px] text-slate-400 uppercase tracking-widest">Gonzalo Medina</p>
                </div>
            </div>
            <nav class="flex-1 px-4 py-4 space-y-2">
                ${menuItems.map(item => `
                    <a href="${item.id}" class="nav-link flex items-center gap-4 p-3 rounded-lg transition-all ${currentPage === item.id ? 'active' : 'text-slate-300 hover:bg-slate-800'}">
                        <i data-lucide="${item.icon}" size="20"></i>
                        <span class="text-sm">${item.label}</span>
                    </a>
                `).join('')}
            </nav>
            <div class="p-4 border-t border-slate-800 text-[10px] text-slate-500 text-center">
                CRM Legal v1.0 • Demo Estática
            </div>
        </aside>
    `;

    container.innerHTML = html;
}

function injectHeader() {
    const container = document.getElementById('header-container');
    if (!container) return;

    const html = `
        <header class="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm">
            <div class="flex items-center gap-4 bg-slate-100 px-4 py-2 rounded-full w-96">
                <i data-lucide="search" size="18" class="text-slate-400"></i>
                <input type="text" placeholder="Buscar expedientes o clientes..." class="bg-transparent border-none focus:outline-none text-sm w-full">
            </div>
            <div class="flex items-center gap-6">
                <div class="relative text-slate-500">
                    <i data-lucide="bell" size="20"></i>
                    <span class="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] w-3 h-3 rounded-full flex items-center justify-center">3</span>
                </div>
                <div class="flex items-center gap-3 border-l pl-6 border-slate-200">
                    <div class="text-right hidden md:block">
                        <p class="text-sm font-bold text-slate-800 leading-none">Gonzalo Medina</p>
                        <p class="text-[10px] text-slate-500 mt-1">Abogado Principal</p>
                    </div>
                    <div class="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 border border-slate-300">
                        <i data-lucide="user" size="20"></i>
                    </div>
                </div>
            </div>
        </header>
    `;

    container.innerHTML = html;
}

function initializeIcons() {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}
