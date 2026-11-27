function calcularPromedio(calificaciones) {
    let suma = 0;

    for (let i = 0; i < calificaciones.length; i++) {
        suma += calificaciones[i];
    }
    return suma / calificaciones.length;
}


function verificarEstado(promedio) {
    if (promedio >= 71) {
        return {
            estado: "Aprobado",
            observacion: "El estudiante cumple con el rendimiento académico requerido.",
            claseCss: "aprobado"
        };
    } else {
        return {
            estado: "Reprobado",
            observacion: "El estudiante no alcanzó el puntaje mínimo (71) y debe reforzar contenidos.",
            claseCss: "reprobado"
        };
    }
}


function iniciarSistema() {
    const contenedorResultados = document.getElementById("listaResultados");
    let continuar = true;

    while (continuar) {
        let nombre = "";
        let id = "";
        let calificaciones = [];

        while (true) {
            try {
                let entradaNombre = prompt("Ingrese el nombre del estudiante:");
                if (entradaNombre === null) return;

                nombre = entradaNombre.trim();
                if (nombre === "") {
                    throw new Error("El NOMBRE no puede quedar vacío.");
                }
                break;
            } catch (error) {
                alert("Error: " + error.message);
            }
        }

        while (true) {
            try {
                let entradaId = prompt("Ingrese el número de cédula del estudiante: ");
                if (entradaId === null) return;

                id = entradaId.trim();
                if (id === "") {
                    throw new Error("La CÉDULA no puede quedar vacía.");
                }
                break;
            } catch (error) {
                alert("Error: " + error.message);
            }
        }

        for (let i = 0; i < 3; i++) {
            while (true) {
                try {
                    let entradaNota = prompt(`Ingrese la calificación #${i + 1} (Tiene que ser del 0 al 100):`);
                    if (entradaNota === null) return;

                    if (entradaNota.trim() === "") {
                        throw new Error(`La calificación #${i + 1} no puede estar vacía.`);
                    }

                    let numeroNota = Number(entradaNota);

                    if (isNaN(numeroNota) || numeroNota < 0 || numeroNota > 100) {
                        throw new Error(`La calificación #${i + 1} ("${entradaNota}") es inválida. Tiene que ser un número entre 0 y 100.`);
                    }

                    calificaciones.push(numeroNota);
                    break;
                } catch (error) {
                    alert("Error: " + error.message);
                }
            }
        }

        let promedio = calcularPromedio(calificaciones);
        let resultadoAcademico = verificarEstado(promedio);

        const tarjeta = document.createElement("article");
        tarjeta.className = `tarjeta-estudiante ${resultadoAcademico.claseCss}`;
        tarjeta.innerHTML = `
            <h3>Estudiante: ${nombre}</h3>
            <p><strong>Identificación:</strong> ${id}</p>
            <p><strong>Calificaciones:</strong> Nota 1: ${calificaciones[0]} | Nota 2: ${calificaciones[1]} | Nota 3: ${calificaciones[2]}</p>
            <p><strong>Promedio final:</strong> ${promedio.toFixed(2)}</p>
            <p><strong>Estado académico:</strong> <span class="estado-texto">${resultadoAcademico.estado}</span></p>
            <p><strong>Observación:</strong> ${resultadoAcademico.observacion}</p>
        `;
        contenedorResultados.appendChild(tarjeta);

        continuar = confirm("¿Desea registrar otro estudiante?");
    }
}