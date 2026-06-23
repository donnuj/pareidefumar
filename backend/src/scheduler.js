import cron from 'node-cron';
import { getAllUsers, markMilestoneSent } from './db.js';
import { getDueMilestones } from './milestones.js';
import { sendText } from './whatsapp.js';

async function checkMilestones() {
    const users = getAllUsers();

    for (const user of users) {
        const due = getDueMilestones(user.quit_date);

        for (const milestone of due) {
            const saved = markMilestoneSent(user.phone, milestone.key);
            if (!saved) continue; // já enviado

            try {
                await sendText(user.phone, milestone.message(user.name));
                console.log(`[scheduler] Enviado ${milestone.key} → ${user.phone}`);
            } catch (err) {
                console.error(`[scheduler] Erro ao enviar ${milestone.key} → ${user.phone}:`, err.message);
            }
        }
    }
}

// Diariamente às 9h — lembretes motivacionais
async function sendDailyMotivation() {
    const users = getAllUsers();
    const messages = [
        'Você está mais forte a cada dia! 💪',
        'Sua saúde agradece por essa decisão! 🙏',
        'Continue firme na sua jornada! 🌟',
        'Cada dia sem fumar é uma vitória! 🏆',
        'Você é um exemplo de determinação! ⭐',
    ];

    for (const user of users) {
        const daysSinceQuit = Math.floor(
            (new Date() - new Date(user.quit_date)) / (1000 * 60 * 60 * 24)
        );
        if (daysSinceQuit < 1) continue; // primeiras 24h cobertos pelos marcos

        const msg = messages[daysSinceQuit % messages.length];
        try {
            await sendText(user.phone, `🚭 *Lembrete diário — Dia ${daysSinceQuit}*\n\n${msg}`);
        } catch (err) {
            console.error(`[scheduler] Erro lembrete diário → ${user.phone}:`, err.message);
        }
    }
}

export function startScheduler() {
    // Verifica marcos a cada 5 minutos
    cron.schedule('*/5 * * * *', checkMilestones);

    // Lembrete diário às 9h
    cron.schedule('0 9 * * *', sendDailyMotivation);

    // Roda uma verificação imediata no boot
    checkMilestones();

    console.log('[scheduler] Iniciado — verificação a cada 5min, lembrete diário às 9h');
}
