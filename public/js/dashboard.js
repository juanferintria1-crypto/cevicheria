// ---- CLIENTES / DASHBOARD ----
  async function refrescarDashboard() {
    await cargarClientes();

    const stats = document.getElementById('c-stats');
    const lista = document.getElementById('c-lista');

    const gananciaTotal = clientes.reduce((acc, c) =>
      acc + c.pedidos.reduce((s, p) => s + p.subtotal, 0), 0);
    const totalPedidos = clientes.reduce((acc, c) => acc + c.pedidos.length, 0);

    stats.innerHTML = `
      <div class="stat-card"><div class="num">${clientes.length}</div><div class="label">Clientes registrados</div></div>
      <div class="stat-card"><div class="num">${totalPedidos}</div><div class="label">Pedidos realizados</div></div>
      <div class="stat-card"><div class="num">$${gananciaTotal.toFixed(2)}</div><div class="label">Ganancia total</div></div>
    `;

    if (clientes.length === 0) {
      lista.innerHTML = "<p>No hay clientes registrados.</p>";
      return;
    }

    lista.innerHTML = clientes.map(c => {
      const totalCliente = c.pedidos.reduce((s, p) => s + p.subtotal, 0);
      return `<div class="cliente-item">
        <span>${c.nombre} — Cédula: ${c.cedula} — ${c.direccion || 'sin dirección'}</span>
        <span class="pedidos-count">${c.pedidos.length} pedidos · $${totalCliente.toFixed(2)}</span>
      </div>`;
    }).join('');
  }

