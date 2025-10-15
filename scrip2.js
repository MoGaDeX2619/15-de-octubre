console.log("Cargando reproductor de audio...");

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM completamente cargado, inicializando reproductor...");
    
    // Obtener el elemento de audio
    const musica = document.getElementById('musicaFondo');
    
    if (!musica) {
        console.error("Error: No se encontró el elemento de audio con ID 'musicaFondo'");
        return;
    }

    // Configuración inicial
    musica.volume = 0.5;
    musica.loop = true;
    
    // Verificar si hay un estado guardado de la reproducción
    const musicaActiva = localStorage.getItem('musicaActiva') === 'true';
    
    // Función para guardar el estado de la música
    function guardarEstadoMusica(activa) {
        localStorage.setItem('musicaActiva', activa);
    }
    
    // Mostrar información del audio
    const sourceElement = musica.querySelector('source');
    console.log("Fuente de audio:", sourceElement ? sourceElement.src : 'No hay fuente <source>');
    
    // Función para reproducir
    async function reproducirAudio() {
        try {
            console.log("Intentando reproducir el audio...");
            await musica.play();
            console.log("✅ ¡Audio reproducido con éxito!");
            guardarEstadoMusica(true);
            return true;
        } catch (error) {
            console.error("❌ Error al reproducir el audio:", error.name, error.message);
            return false;
        }
    }
    
    // Función para pausar
    function pausarAudio() {
        musica.pause();
        guardarEstadoMusica(false);
    }

    // Intentar reproducir si estaba activa en otra pestaña
    if (musicaActiva) {
        reproducirAudio().catch(console.error);
    }

    // Manejar interacción del usuario
    function manejarInteraccion() {
        if (musica.paused) {
            reproducirAudio().catch(console.error);
        } else {
            pausarAudio();
        }
    }

    // Configurar eventos de interacción
    console.log("Configurando eventos de interacción...");
    document.addEventListener('click', manejarInteraccion);
    document.addEventListener('touchstart', manejarInteraccion);
    
    // Sincronizar entre pestañas
    window.addEventListener('storage', function(event) {
        if (event.key === 'musicaActiva') {
            if (event.newValue === 'true' && musica.paused) {
                reproducirAudio().catch(console.error);
            } else if (event.newValue === 'false' && !musica.paused) {
                pausarAudio();
            }
        }
    });

    // --- Control de Silencio ---
    const controlMusica = document.getElementById('controlMusica');
    const iconoMusica = document.getElementById('iconoMusica');
    let silenciado = false;

    if (controlMusica && iconoMusica) {
        controlMusica.onclick = (e) => {
            e.stopPropagation();
            silenciado = !silenciado;
            musica.volume = silenciado ? 0 : 0.5;
            iconoMusica.textContent = silenciado ? '🔇' : '🔊';
            console.log(silenciado ? "Audio silenciado" : "Audio con sonido");
        };
    }

    // --- Manejo de Errores ---
    musica.onerror = () => {
        console.error("Error en el elemento de audio:", musica.error);
        if (controlMusica) controlMusica.style.display = 'block';
    };

    musica.oncanplaythrough = () => {
        console.log("El audio está listo para reproducirse");
    };

    console.log("Reproductor configurado. Toque la pantalla para reproducir/pausar la música.");
});

// Manejar errores no capturados
window.addEventListener('error', function(event) {
    console.error("Error en la página:", event.error);
});
