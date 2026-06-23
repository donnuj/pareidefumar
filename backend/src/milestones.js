// Marcos com mensagens motivacionais para WhatsApp
export const MILESTONES = [
    {
        key: '20min',
        minutes: 20,
        message: (name) => `🎉 *${name || 'Você'} conquistou 20 minutos!*\n\nSua pressão sanguínea e frequência cardíaca já voltaram ao normal. Seu corpo já começou a se curar! 💚\n\n_Cada minuto sem fumar é uma vitória. Continue!_ 💪`
    },
    {
        key: '8h',
        minutes: 8 * 60,
        message: (name) => `🫁 *8 horas sem fumar!*\n\nA concentração de oxigênio no sangue voltou ao nível normal. Seus pulmões já estão trabalhando melhor.\n\n_Você está no caminho certo, ${name || 'campeão(ã)'}!_ ⭐`
    },
    {
        key: '24h',
        minutes: 24 * 60,
        message: (name) => `❤️ *1 dia completo! Que conquista!*\n\nO risco de ataque cardíaco já começou a diminuir. Em apenas 24h você já está salvando sua vida.\n\n_Parabéns, ${name || 'você'}! Orgulho enorme!_ 🏆`
    },
    {
        key: '48h',
        minutes: 48 * 60,
        message: (name) => `👃 *2 dias de liberdade!*\n\nSeu paladar e olfato estão se recuperando. Em breve você vai sentir e saborear o mundo com muito mais intensidade!\n\n_Continue firme, ${name || 'guerreiro(a)'}!_ 🌟`
    },
    {
        key: '72h',
        minutes: 72 * 60,
        message: (name) => `⚡ *3 dias! Você é incrível!*\n\nRespirar está ficando mais fácil e seus níveis de energia estão aumentando. O pior da abstinência ficou pra trás!\n\n_${name || 'Você'} provou que é mais forte que qualquer vício!_ 💪`
    },
    {
        key: '1sem',
        minutes: 7 * 24 * 60,
        message: (name) => `🌟 *1 SEMANA! Isso é extraordinário!*\n\nSua circulação melhorou e sua função pulmonar está aumentando. Uma semana inteira de decisões certas!\n\n_${name || 'Você'} é uma inspiração. Continue assim!_ 🚀`
    },
    {
        key: '2sem',
        minutes: 14 * 24 * 60,
        message: (name) => `🚶 *2 semanas de nova vida!*\n\nCaminhar e se exercitar ficou visivelmente mais fácil. Sua circulação melhorou significativamente!\n\n_Duas semanas de vitórias diárias, ${name || 'parabéns'}!_ 🎊`
    },
    {
        key: '1mes',
        minutes: 30 * 24 * 60,
        message: (name) => `🌬️ *1 MÊS SEM FUMAR! 🎉🎉🎉*\n\nA tosse e a falta de ar diminuíram muito. Seu corpo passou por uma transformação enorme em apenas 30 dias!\n\n_${name || 'Você'} conseguiu. Um mês inteiro. Orgulho!_ 👑`
    },
    {
        key: '3mes',
        minutes: 90 * 24 * 60,
        message: (name) => `📈 *3 MESES! Você é um vencedor(a)!*\n\nSua função pulmonar pode ter aumentado até 30%! Três meses de ar puro e vida plena.\n\n_${name || 'Você'} mudou sua história. Continue escrevendo ela!_ ✨`
    },
    {
        key: '6mes',
        minutes: 180 * 24 * 60,
        message: (name) => `🛡️ *6 MESES! Meio ano de liberdade!*\n\nSeus cílios pulmonares se regeneraram, reduzindo infecções respiratórias. Você está mais saudável a cada dia!\n\n_Meio ano de decisões corretas, ${name || 'campeão(ã)'}. Orgulho!_ 🏅`
    },
    {
        key: '1ano',
        minutes: 365 * 24 * 60,
        message: (name) => `🎉 *1 ANO SEM FUMAR! EXTRAORDINÁRIO!*\n\nSeu risco de doença cardíaca foi reduzido à metade comparado a um fumante. Um ano inteiro de vida plena!\n\n_${name || 'Você'} venceu. Para sempre. Parabéns!_ 👑🏆✨`
    }
];

// Retorna marcos que devem ser enviados agora para um usuário
export function getDueMilestones(quitDate) {
    const now = new Date();
    const minutesSinceQuit = Math.floor((now - new Date(quitDate)) / (1000 * 60));

    return MILESTONES.filter(m => minutesSinceQuit >= m.minutes);
}
