// Cargar fichas existentes desde localStorage o iniciar con un arreglo vacío
let fichasMedicas = JSON.parse(localStorage.getItem('fichasMedicas')) || [];

const formFicha = document.getElementById('formFicha');

// 1. Funcionalidad del Botón GUARDAR (con validación y sobrescritura)
formFicha.addEventListener('submit', function(e) {
    e.preventDefault();

    const rut = document.getElementById('rut').value.trim();
    
    // Construir objeto con todos los datos
    const nuevaFicha = {
        rut: rut,
        nombres: document.getElementById('nombres').value.trim(),
        apellidos: document.getElementById('apellidos').value.trim(),
        direccion: document.getElementById('direccion').value.trim(),
        ciudad: document.getElementById('ciudad').value.trim(),
        telefono: document.getElementById('telefono').value.trim(),
        email: document.getElementById('email').value.trim(),
        fechaNacimiento: document.getElementById('fechaNacimiento').value,
        estadoCivil: document.getElementById('estadoCivil').value,
        comentarios: document.getElementById('comentarios').value.trim()
    };

    // Verificar si el RUT ya existe
    const indiceExistente = fichasMedicas.findIndex(f => f.rut === rut);

    if (indiceExistente !== -1) {
        // Preguntar si desea sobrescribir si el registro ya existe
        const desesaSobrescribir = confirm(`El RUT ${rut} ya está registrado. ¿Desea sobrescribir la información existente?`);
        if (desesaSobrescribir) {
            fichasMedicas[indiceExistente] = nuevaFicha;
            guardarEnStorage();
            alert('Registro actualizado correctamente.');
            formFicha.reset();
        }
    } else {
        // Guardar nuevo registro
        fichasMedicas.push(nuevaFicha);
        guardarEnStorage();
        alert('Ficha médica guardada con éxito.');
        formFicha.reset();
    }
});

// Guardar array en localStorage
function guardarEnStorage() {
    localStorage.setItem('fichasMedicas', JSON.stringify(fichasMedicas));
}

// 2. Funcionalidad del Botón LIMPIAR
document.getElementById('btnLimpiar').addEventListener('click', function() {
    formFicha.reset();
});

// 3. Funcionalidad del Botón CERRAR
document.getElementById('btnCerrar').addEventListener('click', function() {
    if (confirm("¿Está seguro de que desea cerrar la pantalla?")) {
        document.body.innerHTML = "<h2 style='text-align:center; margin-top:50px;'>Formulario Cerrado. Puede volver a cargar la página para ingresar nuevamente.</h2>";
    }
});

// 4. Funcionalidad de BÚSQUEDA POR APELLIDO
document.getElementById('btnBuscar').addEventListener('click', function() {
    const apellidoBuscado = document.getElementById('txtBuscarApellido').value.trim().toLowerCase();
    const contenedorResultados = document.getElementById('resultadosBusqueda');
    contenedorResultados.innerHTML = '';

    if (apellidoBuscado === '') {
        alert('Por favor, ingrese un apellido para buscar.');
        return;
    }

    const resultados = fichasMedicas.filter(f => f.apellidos.toLowerCase().includes(apellidoBuscado));

    if (resultados.length === 0) {
        contenedorResultados.innerHTML = '<p>No se encontraron registros que coincidan con ese apellido.</p>';
    } else {
        resultados.forEach(f => {
            const div = document.createElement('div');
            div.className = 'card-resultado';
            div.innerHTML = `
                <strong>${f.nombres} ${f.apellidos}</strong> - RUT: ${f.rut}<br>
                Tel: ${f.telefono} | Email: ${f.email}<br>
                Ciudad: ${f.ciudad} | Estado Civil: ${f.estadoCivil}<br>
                <em>Comentarios: ${f.comentarios || 'Sin comentarios'}</em>
            `;
            contenedorResultados.appendChild(div);
        });
    }
});