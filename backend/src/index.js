import 'dotenv/config';
import express from 'express';
import { upsertUser, getUser } from './db.js';
import { createInstance, getInstanceStatus, getQRCode, sendText } from './whatsapp.js';
import { startScheduler } from './scheduler.js';

const app  = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

// Registra usuário + data de parada
// POST /register { phone, quitDate, name? }
app.post('/register', (req, res) => {
    const { phone, quitDate, name } = req.body;

    if (!phone || !quitDate) {
        return res.status(400).json({ error: 'phone e quitDate obrigatórios' });
    }

    const normalized = phone.replace(/\D/g, '');
    if (normalized.length < 10) {
        return res.status(400).json({ error: 'Número inválido' });
    }

    const date = new Date(quitDate);
    if (isNaN(date)) {
        return res.status(400).json({ error: 'quitDate inválida' });
    }

    upsertUser(normalized, date.toISOString(), name || '');
    res.json({ ok: true, message: 'Usuário registrado! Você receberá mensagens de apoio no WhatsApp.' });
});

// Status da instância WhatsApp
app.get('/whatsapp/status', async (req, res) => {
    try {
        const status = await getInstanceStatus();
        res.json(status || { connected: false });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// QR Code para conectar WhatsApp
app.get('/whatsapp/qr', async (req, res) => {
    try {
        const qr = await getQRCode();
        res.json(qr);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Teste: envia mensagem manualmente
app.post('/whatsapp/send', async (req, res) => {
    const { phone, message } = req.body;
    if (!phone || !message) return res.status(400).json({ error: 'phone e message obrigatórios' });
    try {
        const result = await sendText(phone, message);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Health check
app.get('/health', (_, res) => res.json({ ok: true }));

async function main() {
    // Cria instância na Evolution API se não existir
    try {
        await createInstance();
        console.log('[whatsapp] Instância criada/verificada');
    } catch (err) {
        console.warn('[whatsapp] Aviso ao criar instância:', err.message);
    }

    startScheduler();

    app.listen(PORT, () => {
        console.log(`[server] Rodando em http://localhost:${PORT}`);
        console.log(`[server] QR Code: http://localhost:${PORT}/whatsapp/qr`);
    });
}

main();
