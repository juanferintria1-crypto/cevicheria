// ---- ORDENAR ----
  async function agregarPedido() {
    const cedula = document.getElementById('o-cedula').value.trim();
    const salida = document.getElementById('o-msg');
    const cliente = clientes.find(c => c.cedula === cedula);

    if (!cliente) {
      msg(salida, "Cliente no encontrado.", "err");
      return;
    }

    const producto = document.getElementById('o-producto').value;
    const precioBase = parseFloat(document.getElementById('o-precio').value);
    const tamEl = document.getElementById('o-tamano');
    const cantidad = parseInt(document.getElementById('o-cantidad').value);

    if (!cantidad || cantidad <= 0) {
      msg(salida, "Cantidad inválida.", "err");
      return;
    }

    const tamano = tamEl.value;
    const ajuste = parseFloat(tamEl.selectedOptions[0].dataset.ajuste);
    const precioFinal = precioBase + ajuste;

    try {
      const res = await fetch(`/api/clientes/${cedula}/pedidos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ producto, tamano, cantidad, precio_unit: precioFinal })
      });
      const data = await res.json();

      if (!res.ok) {
        msg(salida, `Error: ${data.error}`, "err");
        return;
      }

      const idx = clientes.findIndex(c => c.cedula === cedula);
      clientes[idx] = data.cliente;

      msg(salida, `Agregado: ${producto} (${tamano}) x${cantidad} ✅`, "ok");
    } catch (err) {
      msg(salida, "Error: no se pudo conectar con el servidor.", "err");
    }
  }

