const URL_SPRINTS = "http://localhost/Taller-Microservicios/microservicio-sprints/";
const URL_HISTORIAS = "http://localhost/Taller-Microservicios/microservicio-historias/";
const URL_REPORTES = "http://localhost/Taller-Microservicios/microservicio-reportes/";

document.addEventListener("DOMContentLoaded", () => {
    obtenerSprints();
});

async function obtenerSprints() {
    try {
        const res = await fetch(`${URL_SPRINTS}listar.php`);
        const sprints = await res.json();
        const select = document.getElementById("select-sprint");
        select.innerHTML = "";
        
        sprints.forEach(s => {
            const opt = document.createElement("option");
            opt.value = s.id;
            opt.textContent = s.nombre;
            select.appendChild(opt);
        });

        if(sprints.length > 0) {
            cambiarSprint();
        }
    } catch (e) {
        console.error(e);
    }
}

function cambiarSprint() {
    const sprintId = document.getElementById("select-sprint").value;
    if(sprintId) {
        obtenerHistorias(sprintId);
        obtenerReporte(sprintId);
    }
}

async function obtenerHistorias(sprintId) {
    try {
        const res = await fetch(`${URL_HISTORIAS}listar.php?sprint_id=${sprintId}`);
        const historias = await res.json();
        
        document.getElementById("cat-nueva").innerHTML = "";
        document.getElementById("cat-activa").innerHTML = "";
        document.getElementById("cat-impedimento").innerHTML = "";
        document.getElementById("cat-finalizada").innerHTML = "";

        historias.forEach(h => {
            const div = document.createElement("div");
            div.className = "tarjeta-historia";
            div.onclick = () => mostrarModalEditarHistoria(h);
            div.innerHTML = `
                <h4>${h.titulo}</h4>
                <p>${h.descripcion || ''}</p>
                <div class="meta-info">
                    <span>👤 ${h.responsable}</span>
                    <span>🔢 Puntos: ${h.puntos}</span>
                </div>
            `;
            document.getElementById(`cat-${h.estado}`).appendChild(div);
        });
    } catch (e) {
        console.error(e);
    }
}

async function obtenerReporte(sprintId) {
    try {
        const res = await fetch(`${URL_REPORTES}generar.php?sprint_id=${sprintId}`);
        const data = await res.json();
        
        if(data.error) return;

        document.getElementById("reporte-general").innerHTML = `
            <p><strong>Total Historias[cite: 17]:</strong> ${data.general.total_historias} | 
            <strong>Finalizadas[cite: 17]:</strong> ${data.general.finalizadas} | 
            <strong>Pendientes[cite: 17]:</strong> ${data.general.pendientes} | 
            <strong>Impedimentos[cite: 17]:</strong> ${data.general.impedimentos}</p>
        `;

        const tbody = document.getElementById("tabla-reporte-cuerpo");
        tbody.innerHTML = "";
        for (const resp in data.por_responsable) {
            const row = data.por_responsable[resp];
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${resp}</td>
                <td>${row.finalizadas}</td>
                <td>${row.pendientes}</td>
                <td>${row.impedimentos}</td>
            `;
            tbody.appendChild(tr);
        }
    } catch (e) {
        console.error(e);
    }
}

function mostrarModalSprint() {
    document.getElementById("modal-sprint").style.display = "flex";
}

function mostrarModalHistoria() {
    document.getElementById("historia-id").value = "";
    document.getElementById("historia-titulo").value = "";
    document.getElementById("historia-descripcion").value = "";
    document.getElementById("historia-puntos").value = "";
    document.getElementById("historia-responsable").value = "";
    document.getElementById("historia-estado").value = "nueva";
    document.getElementById("btn-eliminar").style.display = "none";
    document.getElementById("modal-historia").style.display = "flex";
}

function mostrarModalEditarHistoria(h) {
    document.getElementById("historia-id").value = h.id;
    document.getElementById("historia-titulo").value = h.titulo;
    document.getElementById("historia-descripcion").value = h.descripcion;
    document.getElementById("historia-puntos").value = h.puntos;
    document.getElementById("historia-responsable").value = h.responsable;
    document.getElementById("historia-estado").value = h.estado;
    document.getElementById("btn-eliminar").style.display = "inline-block";
    document.getElementById("modal-historia").style.display = "flex";
}

function cerrarModales() {
    document.getElementById("modal-sprint").style.display = "none";
    document.getElementById("modal-historia").style.display = "none";
}

async function guardarSprint() {
    const nombre = document.getElementById("sprint-nombre").value;
    const fecha_inicio = document.getElementById("sprint-inicio").value;
    const fecha_fin = document.getElementById("sprint-fin").value;

    const res = await fetch(`${URL_SPRINTS}crear.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, fecha_inicio, fecha_fin })
    });
    const data = await res.json();
    if(data.status === "success") {
        cerrarModales();
        await obtenerSprints();
        document.getElementById("select-sprint").value = data.id;
        cambiarSprint();
    }
}

async function guardarHistoria() {
    const id = document.getElementById("historia-id").value;
    const titulo = document.getElementById("historia-titulo").value;
    const descripcion = document.getElementById("historia-descripcion").value;
    const puntos = document.getElementById("historia-puntos").value;
    const responsable = document.getElementById("historia-responsable").value;
    const estado = document.getElementById("historia-estado").value;
    const sprint_id = document.getElementById("select-sprint").value;

    const payload = { id, titulo, descripcion, puntos, responsable, estado, sprint_id };
    const endpoint = id ? "modificar.php" : "crear.php";

    const res = await fetch(`${URL_HISTORIAS}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });
    const data = await res.json();
    if(data.status === "success") {
        cerrarModales();
        cambiarSprint();
    }
}

async function eliminarHistoria() {
    const id = document.getElementById("historia-id").value;
    if(!id) return;

    const res = await fetch(`${URL_HISTORIAS}eliminar.php?id=${id}`, { method: "DELETE" });
    const data = await res.json();
    if(data.status === "success") {
        cerrarModales();
        cambiarSprint();
    }
}