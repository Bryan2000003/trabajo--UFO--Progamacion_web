//===============================para clasificador=========================================

document.getElementById('form-ovni').addEventListener('submit', function(event) {
    event.preventDefault();
    calcularClasificacion();
});

// -----------------------evaluar ten tiempo real--------------
document.getElementById('form-ovni').addEventListener('input', evaluarEnTiempoReal);
document.getElementById('form-ovni').addEventListener('change', evaluarEnTiempoReal);

// ============================= funcion para ver el puntaje segun los checks=====================
function obtenerPuntajeActual() {
    let puntaje = 0;

    // ------------------ verificar los checks si y dar valor ---------------------
    const video = document.querySelector('input[name="radVideo"]:checked');
    const imagen = document.querySelector('input[name="radImagen"]:checked');
    const radar = document.querySelector('input[name="radRadar"]:checked');
    const cientifica = document.querySelector('input[name="radCientifica"]:checked');
    
    // ------------------- que los testigos sea mayor a 0 -------------
    const testigosInput = document.getElementById('numTestigos').value;
    const testigos = testigosInput ? parseInt(testigosInput) : 0;

    //-------------suma en tiempo real------------------
    if (video && video.value === "si") puntaje += 3;
    if (imagen && imagen.value === "si") puntaje += 2;
    if (radar && radar.value === "si") puntaje += 4;
    if (testigos > 3) puntaje += 2; 
    if (cientifica && cientifica.value === "no") puntaje += 3;

    return puntaje;
}

// ====================== esta parte verifica si la info es debil-moderada-fuerte ======================
function clasificarPuntaje(puntaje) {
    if (puntaje >= 0 && puntaje <= 4) {
        return {
            nivel: "Evidencia Débil",
            clase: "puntaje-debil",
            recomendacion: "El reporte tiene una confiabilidad baja. Se requieren más datos, testimonios o evidencias materiales para ser considerado seriamente por la comisión."
        };
    } else if (puntaje >= 5 && puntaje <= 8) {
        return {
            nivel: "Evidencia Moderada",
            clase: "puntaje-moderado",
            recomendacion: "El reporte muestra ciertos indicios de interés, pero carece de pruebas sólidas o inequívocas. Se recomienda una investigación adicional."
        };
    } else {
        return {
            nivel: "Evidencia Fuerte",
            clase: "puntaje-fuerte",
            recomendacion: "El reporte cuenta con pruebas altamente confiables (radar, video, múltiples testigos). Se clasifica como un Caso Clasificado con prioridad alta."
        };
    }
}

//============ verifica los putos de la la info en tiempo real mostrando baja moderada o alta ==========
function evaluarEnTiempoReal() {
    const puntajeActual = obtenerPuntajeActual();
    const analisis = clasificarPuntaje(puntajeActual);
    const indicador = document.getElementById('alerta-tiempo-real');

    indicador.textContent = `${analisis.nivel} (${puntajeActual} pts)`;

    // color dinamico
    indicador.classList.remove('puntaje-debil', 'puntaje-moderado', 'puntaje-fuerte');
    indicador.classList.add(analisis.clase);
}

// Funcion para los sumits
function calcularClasificacion() {
    const nombre = document.getElementById('txtNombre').value;
    const lugar = document.getElementById('txtLugar').value;
    
    const puntajeTotal = obtenerPuntajeActual();
    const analisis = clasificarPuntaje(puntajeTotal);

    document.getElementById('resNombre').textContent = nombre;
    document.getElementById('resLugar').textContent = lugar;
    document.getElementById('resPuntajeValor').textContent = puntajeTotal;
    document.getElementById('resNivel').textContent = analisis.nivel;
    document.getElementById('resRecomendacion').textContent = analisis.recomendacion;

    const spanNivel = document.getElementById('resNivel');
    const spanPuntaje = document.getElementById('resPuntajeValor');
    
    spanNivel.classList.remove('puntaje-debil', 'puntaje-moderado', 'puntaje-fuerte');
    spanPuntaje.classList.remove('puntaje-debil', 'puntaje-moderado', 'puntaje-fuerte');
    
    spanNivel.classList.add(analisis.clase);
    spanPuntaje.classList.add(analisis.clase);

    document.getElementById('seccion-resultado').style.display = 'block';
}

// boton reset
function reiniciarClasificador() {
    document.getElementById('form-ovni').reset();
    document.getElementById('seccion-resultado').style.display = 'none';
    
    evaluarEnTiempoReal();
}