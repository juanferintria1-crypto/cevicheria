const express = require('express');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

mongoose.connect('mongodb://mongo:27017/cevicheria')
.then(() => console.log('✅ Conectado a MongoDB'))
.catch(err => console.error('❌ Error al conectar con MongoDB:', err));

const pedidoSchema = new mongoose.Schema({
    producto: String,
    tamano: String,
    cantidad: Number,
    precio_unit: Number,
    subtotal: Number
}, { _id: false });

const clienteSchema = new mongoose.Schema({
    nombre: String,
    cedula: { type: String, unique: true },
    direccion: String,
    pedidos: [pedidoSchema]
});

const Cliente = mongoose.model('Cliente', clienteSchema, 'clientes');

// Middleware para entender JSON y servir archivos estáticos
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Ruta principal: carga la aplicación
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// API: listar todos los clientes (reemplaza el array "clientes" que vivía en el navegador)
app.get('/api/clientes', async (req, res) => {
    try {
        const clientes = await Cliente.find({});
        res.json(clientes);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'No se pudieron obtener los clientes desde MongoDB.' });
    }
});

// API: registrar cliente
app.post('/api/clientes', async (req, res) => {
    try {
        const nombre = (req.body.nombre || '').trim();
        const cedula = (req.body.cedula || '').trim();
        const direccion = (req.body.direccion || '').trim();

        if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/.test(nombre)) {
            return res.status(400).json({ error: 'El nombre solo debe contener letras.' });
        }
        if (!/^\d+$/.test(cedula)) {
            return res.status(400).json({ error: 'La cédula solo debe contener números.' });
        }

        const existente = await Cliente.findOne({ cedula });
        if (existente) {
            return res.status(409).json({ error: 'Ya existe un cliente con esa cédula.' });
        }

        const nuevoCliente = new Cliente({ nombre, cedula, direccion, pedidos: [] });
        await nuevoCliente.save();

        res.json({ status: 'success', cliente: nuevoCliente });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'No se pudo registrar el cliente.' });
    }
});

// API: agregar un pedido a un cliente existente
app.post('/api/clientes/:cedula/pedidos', async (req, res) => {
    try {
        const cliente = await Cliente.findOne({ cedula: req.params.cedula });
        if (!cliente) {
            return res.status(404).json({ error: 'Cliente no encontrado.' });
        }

        const { producto, tamano } = req.body;
        const cantidad = parseInt(req.body.cantidad);
        const precioUnit = parseFloat(req.body.precio_unit);

        if (!cantidad || cantidad <= 0) {
            return res.status(400).json({ error: 'Cantidad inválida.' });
        }

        cliente.pedidos.push({
            producto,
            tamano,
            cantidad,
            precio_unit: precioUnit,
            subtotal: precioUnit * cantidad
        });

        await cliente.save();
        res.json({ status: 'success', cliente });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'No se pudo agregar el pedido.' });
    }
});

// API: eliminar un cliente
app.delete('/api/clientes/:cedula', async (req, res) => {
    try {
        const resultado = await Cliente.deleteOne({ cedula: req.params.cedula });
        if (resultado.deletedCount === 0) {
            return res.status(404).json({ error: 'No se encontró el cliente.' });
        }
        res.json({ status: 'success' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'No se pudo eliminar el cliente.' });
    }
});

// API: eliminar todos los clientes
app.delete('/api/clientes', async (req, res) => {
    try {
        await Cliente.deleteMany({});
        res.json({ status: 'success' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'No se pudieron eliminar los clientes.' });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Backend de Cevichería corriendo en http://localhost:${PORT}`);
});
