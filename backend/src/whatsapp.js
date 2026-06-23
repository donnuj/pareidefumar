import axios from 'axios';

const BASE_URL  = process.env.EVOLUTION_URL || 'http://localhost:8080';
const API_KEY   = process.env.EVOLUTION_API_KEY || 'parei-fumar-key-local';
const INSTANCE  = process.env.EVOLUTION_INSTANCE || 'pareidefumar';

const api = axios.create({
    baseURL: BASE_URL,
    headers: { apikey: API_KEY }
});

export async function createInstance() {
    try {
        const { data } = await api.post('/instance/create', {
            instanceName: INSTANCE,
            qrcode: true,
            integration: 'WHATSAPP-BAILEYS'
        });
        return data;
    } catch (err) {
        if (err.response?.status === 409 || err.response?.status === 403) return { message: 'Instance already exists' };
        throw err;
    }
}

export async function getInstanceStatus() {
    const { data } = await api.get(`/instance/fetchInstances`);
    return data.find(i => i.instance?.instanceName === INSTANCE) || null;
}

export async function getQRCode() {
    const { data } = await api.get(`/instance/connect/${INSTANCE}`);
    return data;
}

export async function sendText(phone, message) {
    const number = phone.replace(/\D/g, '');
    const { data } = await api.post(`/message/sendText/${INSTANCE}`, {
        number,
        text: message
    });
    return data;
}
