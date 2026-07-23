// Funciones generales de interfaz (pestañas y mensajes)
function pintarMenu() {
    const cont = document.getElementById('menu-platos');
    cont.innerHTML = platos.map((p, i) => `
      <div class="plato-card ${i===0?'selected':''}" onclick="seleccionarPlato(${i}, this)">
        <div class="plato-img" style="background:${p.color}">${p.emoji}</div>
        <div class="info"><b>${p.nombre}</b><span>$${p.precio.toFixed(2)}</span></div>
      </div>
    `).join('');
  }

  function seleccionarPlato(i, el) {
    document.querySelectorAll('.plato-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    document.getElementById('o-producto').value = platos[i].nombre;
    document.getElementById('o-precio').value = platos[i].precio;
  }

function mostrar(id, btn) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active-tab'));
    if (btn) btn.classList.add('active-tab');
    if (id === 'clientes') refrescarDashboard();
  }

  function msg(el, texto, tipo) {
    el.innerHTML = `<div class="msg ${tipo}">${texto}</div>`;
  }

