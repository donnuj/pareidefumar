import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { mkdirSync } from 'fs';
import { JSONFilePreset } from 'lowdb/node';

const __dir = dirname(fileURLToPath(import.meta.url));
const DATA  = join(__dir, '../../data');
mkdirSync(DATA, { recursive: true });

const defaultData = { users: [], sentMilestones: [] };
export const db = await JSONFilePreset(join(DATA, 'users.json'), defaultData);

export function upsertUser(phone, quitDate, name = '') {
    const idx = db.data.users.findIndex(u => u.phone === phone);
    if (idx >= 0) {
        db.data.users[idx] = { ...db.data.users[idx], quit_date: quitDate, name };
    } else {
        db.data.users.push({ phone, quit_date: quitDate, name, created_at: new Date().toISOString() });
    }
    db.write();
}

export function getUser(phone) {
    return db.data.users.find(u => u.phone === phone) || null;
}

export function getAllUsers() {
    return db.data.users;
}

export function markMilestoneSent(phone, milestone) {
    const key = `${phone}:${milestone}`;
    if (db.data.sentMilestones.includes(key)) return false;
    db.data.sentMilestones.push(key);
    db.write();
    return true;
}
