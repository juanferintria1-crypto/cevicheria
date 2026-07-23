// let clientes vive en main.js (estado global, sincronizado con MongoDB)

// ---- REGISTRAR ----
  async function registrarCliente() {
    const nombreEl = document.getElementById('r-nombre');
    const cedulaEl = document.getElementById('r-cedula');
    const direccionEl = document.getElementById('r-direccion');
    const salida = document.getElementById('r-msg');

    const nombre = nombreEl.value.trim();
    const cedula = cedulaEl.value.trim();
    const direccion = direccionEl.value.trim();

    if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/.test(nombre) || nombre === "") {
      msg(salida, "Error: el nombre solo debe contener letras.", "err");
      return;
    }
    if (!/^\d+$/.test(cedula)) {
      msg(salida, "Error: la cédula solo debe contener números.", "err");
      return;
    }
    if (clientes.some(c => c.cedula === cedula)) {
      msg(salida, "Error: ya existe un cliente con esa cédula.", "err");
      return;
    }

    try {
      const res = await fetch('/api/clientes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, cedula, direccion })
      });
      const data = await res.json();

      if (!res.ok) {
        msg(salida, `Error: ${data.error}`, "err");
        return;
      }

      clientes.push(data.cliente);
      msg(salida, "Cliente registrado correctamente ✅", "ok");
      nombreEl.value = ""; cedulaEl.value = ""; direccionEl.value = "";
    } catch (err) {
      msg(salida, "Error: no se pudo conectar con el servidor.", "err");
    }
  }


// ---- ELIMINAR ----
  async function eliminarCliente() {
    const cedula = document.getElementById('e-cedula').value.trim();
    const salida = document.getElementById('e-msg');

    try {
      const res = await fetch(`/api/clientes/${cedula}`, { method: 'DELETE' });

      if (!res.ok) {
        msg(salida, "No se encontró el cliente.", "err");
        return;
      }

      clientes = clientes.filter(c => c.cedula !== cedula);
      msg(salida, "Cliente eliminado.", "ok");
    } catch (err) {
      msg(salida, "Error: no se pudo conectar con el servidor.", "err");
    }
  }

  async function eliminarTodos() {
    const salida = document.getElementById('e-msg-todos');
    if (clientes.length === 0) {
      msg(salida, "No hay clientes que eliminar.", "err");
      return;
    }
    if (!confirm(`¿Eliminar los ${clientes.length} clientes registrados? Esto no se puede deshacer.`)) {
      return;
    }

    try {
      await fetch('/api/clientes', { method: 'DELETE' });
      clientes = [];
      msg(salida, "Todos los clientes fueron eliminados.", "ok");
    } catch (err) {
      msg(salida, "Error: no se pudo conectar con el servidor.", "err");
    }
  }

