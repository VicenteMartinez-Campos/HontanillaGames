const ESTADO_INICIAL = { apodo: "", aura: 1000, auraMax: 1000, inventario: [],
equipado: { cabeza: null, cuerpo: null, calzado: null, accesorio: null },
ultimoBonus: null, sonido: true };

function leerEstado() {
    const guardado = JSON.parse(localStorage.getItem("minijuegos"));
    return guardado ?? structuredClone(ESTADO_INICIAL);
}

function guardarEstado(estado) {
    localStorage.setItem("minijuegos", JSON.stringify(estado));
}

const estado = leerEstado();

function pintarBarra() {
    document.querySelectorAll('[data-dato="aura"]').forEach((el) => {
        el.textContent = estado.aura.toLocaleString("es-ES", { useGrouping: "always" });
    });
    document.querySelectorAll('[data-dato="apodo"]').forEach((el) => {
        el.textContent = estado.apodo;
    });
}

function cambiarAura(cantidad) {
    estado.aura = estado.aura + cantidad;
    if (estado.aura > estado.auraMax) {
        estado.auraMax = estado.aura;
    }
    guardarEstado(estado);
    pintarBarra();
}

pintarBarra();

function hoy() {
    return new Date().toLocaleDateString("sv-SE");
}

function cobrarBonus() {
    if (estado.ultimoBonus === hoy()) return false;
    estado.ultimoBonus = hoy();
    cambiarAura(100);
    return true;
}

const botonBonus = document.querySelector("#bonus");

function pintarBonus() {
    const cobrado = estado.ultimoBonus === hoy();
    botonBonus.disabled = cobrado;
    document.querySelector("#aviso-bonus").textContent = cobrado ? "Bonus cobrado. Vuelve mañana." : "";
}
if (botonBonus) {
    pintarBonus();
    botonBonus.addEventListener("click", () => {
        cobrarBonus();
        pintarBonus();
    });
}