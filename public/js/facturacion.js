// ---- FACTURAR ----
  function facturar() {
    const cedula = document.getElementById('f-cedula').value.trim();
    const salida = document.getElementById('f-msg');
    const tabla = document.getElementById('f-tabla');
    const body = document.getElementById('f-body');
    const totalEl = document.getElementById('f-total');
    const cliente = clientes.find(c => c.cedula === cedula);

    if (!cliente || cliente.pedidos.length === 0) {
      msg(salida, "El cliente no existe o no tiene pedidos.", "err");
      tabla.style.display = "none";
      totalEl.textContent = "";
      return;
    }

    salida.innerHTML = `<div class="msg ok">🧾 Factura de ${cliente.nombre} — Cédula: ${cliente.cedula}</div>`;
    body.innerHTML = "";
    let total = 0;
    cliente.pedidos.forEach(p => {
      total += p.subtotal;
      body.innerHTML += `<tr><td>${p.producto}</td><td>${p.tamano}</td><td>${p.cantidad}</td><td>$${p.subtotal.toFixed(2)}</td></tr>`;
    });
    tabla.style.display = "table";
    totalEl.textContent = `💰 TOTAL A PAGAR: $${total.toFixed(2)}`;
  }

  
