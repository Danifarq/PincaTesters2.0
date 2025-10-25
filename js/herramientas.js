document.addEventListener("DOMContentLoaded", () => {

    // --- Comparador de Metodologías ---
    const btnComparar = document.getElementById("btnComparar");
    const tablaBody = document.querySelector("#tablaComparativa tbody");

    const metodologiasInfo = {
        Scrum: {
            Enfoque: "Ágil",
            Iteraciones: "Sprints de 2-4 semanas",
            Flexibilidad: "Alta",
            Roles: "Product Owner, Scrum Master, Equipo de Desarrollo"
        },
        Kanban: {
            Enfoque: "Ágil",
            Iteraciones: "Continuo",
            Flexibilidad: "Alta",
            Roles: "Equipo de Trabajo"
        },
        XP: {
            Enfoque: "Ágil",
            Iteraciones: "Iteraciones cortas",
            Flexibilidad: "Alta",
            Roles: "Equipo de Desarrollo"
        },
        Cascada: {
            Enfoque: "Predictivo",
            Iteraciones: "Secuencial",
            Flexibilidad: "Baja",
            Roles: "Analista, Desarrollador, Tester"
        },
        VModel: {
            Enfoque: "Predictivo",
            Iteraciones: "Secuencial con pruebas",
            Flexibilidad: "Baja",
            Roles: "Analista, Desarrollador, Tester"
        }
    };

    btnComparar.addEventListener("click", () => {
        const seleccionadas = Array.from(document.getElementById("metodologias").selectedOptions).map(o => o.value);
        tablaBody.innerHTML = "";

        if (seleccionadas.length < 2) {
            tablaBody.innerHTML = `<tr><td colspan="5" style="color:red;">Seleccioná al menos dos metodologías</td></tr>`;
            return;
        }

        seleccionadas.forEach(m => {
            const info = metodologiasInfo[m];
            tablaBody.innerHTML += `
        <tr>
          <td>${m}</td>
          <td>${info.Enfoque}</td>
          <td>${info.Iteraciones}</td>
          <td>${info.Flexibilidad}</td>
          <td>${info.Roles}</td>
        </tr>
      `;
        });
    });


    // --- Encuesta de Preferencias Metodológicas ---
    const encuestaForm = document.getElementById("encuestaForm");
    const sugerencia = document.getElementById("sugerencia");

    encuestaForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const cambios = document.getElementById("cambios").value;
        const equipo = document.getElementById("equipo").value;
        const entregas = document.getElementById("entregas").value;

        if (!cambios || !equipo || !entregas) {
            sugerencia.textContent = "⚠️ Por favor completá todas las preguntas.";
            sugerencia.style.color = "red";
            return;
        }

        let resultado = "";

        if (cambios === "alta" && equipo === "si" && entregas === "si") {
            resultado = "Recomendamos usar Scrum o Kanban.";
        } else if (cambios === "media" && equipo === "si") {
            resultado = "Scrum podría funcionar mejor.";
        } else if (cambios === "baja" && equipo === "no") {
            resultado = "Modelos tradicionales como Cascada o V-Model podrían ser adecuados.";
        } else {
            resultado = "Podés combinar enfoques según la necesidad del proyecto.";
        }

        sugerencia.textContent = "💡 " + resultado;
        sugerencia.style.color = "green";
    });

});