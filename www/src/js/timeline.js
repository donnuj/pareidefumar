// Timeline data with milestones and benefits
const TIMELINE_DATA = [
    {
        time: 20, // minutes
        unit: 'minutes',
        title: '20 minutos',
        description: 'Pressão sanguínea e frequência cardíaca voltam ao normal',
        type: 'physiological',
        icon: '❤️'
    },
    {
        time: 8, // hours
        unit: 'hours',
        title: '8 horas',
        description: 'Concentração de oxigênio no sangue volta ao normal',
        type: 'physiological',
        icon: '🫁'
    },
    {
        time: 24, // hours
        unit: 'hours',
        title: '24 horas',
        description: 'Risco de ataque cardíaco começa a diminuir',
        type: 'physiological',
        icon: '💚'
    },
    {
        time: 48, // hours
        unit: 'hours',
        title: '48 horas',
        description: 'Paladar e olfato começam a melhorar',
        type: 'physiological',
        icon: '👃'
    },
    {
        time: 72, // hours
        unit: 'hours',
        title: '3 dias',
        description: 'Respiração fica mais fácil, níveis de energia aumentam',
        type: 'physiological',
        icon: '⚡'
    },
    {
        time: 1, // weeks
        unit: 'weeks',
        title: '1 semana',
        description: 'Função pulmonar e circulação melhoram',
        type: 'physiological',
        icon: '🌟'
    },
    {
        time: 2, // weeks
        unit: 'weeks',
        title: '2 semanas',
        description: 'Circulação melhora significativamente, caminhar fica mais fácil',
        type: 'physiological',
        icon: '🚶'
    },
    {
        time: 1, // months
        unit: 'months',
        title: '1 mês',
        description: 'Tosse e falta de ar diminuem consideravelmente',
        type: 'physiological',
        icon: '🌬️'
    },
    {
        time: 3, // months
        unit: 'months',
        title: '3 meses',
        description: 'Função pulmonar pode aumentar até 30%',
        type: 'physiological',
        icon: '📈'
    },
    {
        time: 6, // months
        unit: 'months',
        title: '6 meses',
        description: 'Cílios pulmonares se regeneram, reduzindo infecções',
        type: 'physiological',
        icon: '🛡️'
    },
    {
        time: 1, // years
        unit: 'years',
        title: '1 ano',
        description: 'Risco de doença cardíaca reduzido pela metade',
        type: 'physiological',
        icon: '🎉'
    },
    {
        time: 5, // years
        unit: 'years',
        title: '5 anos',
        description: 'Risco de AVC igual ao de um não fumante',
        type: 'physiological',
        icon: '🧠'
    },
    {
        time: 10, // years
        unit: 'years',
        title: '10 anos',
        description: 'Risco de câncer de pulmão reduzido pela metade',
        type: 'physiological',
        icon: '🏆'
    },
    {
        time: 15, // years
        unit: 'years',
        title: '15 anos',
        description: 'Risco de doença cardíaca igual ao de quem nunca fumou',
        type: 'physiological',
        icon: '✨'
    }
];

// Motivational messages for different periods
const MOTIVATIONAL_MESSAGES = {
    minutes: [
        "Cada minuto conta! Você está no caminho certo! 💪",
        "Sua jornada começou! Continue firme! 🌟",
        "Você é mais forte que qualquer vício! 💚"
    ],
    hours: [
        "Horas preciosas sem fumar! Seu corpo já está agradecendo! 🙏",
        "Cada hora é uma vitória! Continue assim! 🏅",
        "Você está provando sua força de vontade! 💪"
    ],
    days: [
        "Dias incríveis de liberdade! Você está conseguindo! 🎉",
        "Cada dia sem fumar é um presente para sua saúde! 🎁",
        "Você está escrevendo uma nova história! 📖"
    ],
    weeks: [
        "Semanas de conquistas! Seu corpo está se renovando! 🌱",
        "Você está mais forte a cada semana! 💪",
        "Que progresso incrível! Continue assim! 🚀"
    ],
    months: [
        "Meses de transformação! Você é um exemplo! ⭐",
        "Sua determinação é inspiradora! 🌟",
        "Meses de vida mais saudável! Parabéns! 🎊"
    ],
    years: [
        "Anos de vida plena! Você venceu! 🏆",
        "Que jornada incrível! Você é um vencedor! 👑",
        "Anos de saúde e liberdade! Extraordinário! ✨"
    ]
};

class Timeline {
    constructor() {
        this.quitDate = null;
        this.currentTime = null;
        this.achievedMilestones = [];
        this.nextMilestone = null;
    }

    // Set the quit date
    setQuitDate(date) {
        this.quitDate = new Date(date);
        this.updateCurrentTime();
    }

    // Update current time since quitting
    updateCurrentTime() {
        if (!this.quitDate) return;

        const now = new Date();
        const diffMs = now - this.quitDate;

        this.currentTime = {
            totalMinutes: Math.floor(diffMs / (1000 * 60)),
            totalHours: Math.floor(diffMs / (1000 * 60 * 60)),
            totalDays: Math.floor(diffMs / (1000 * 60 * 60 * 24)),
            totalWeeks: Math.floor(diffMs / (1000 * 60 * 60 * 24 * 7)),
            totalMonths: Math.floor(diffMs / (1000 * 60 * 60 * 24 * 30)),
            totalYears: Math.floor(diffMs / (1000 * 60 * 60 * 24 * 365)),

            days: Math.floor(diffMs / (1000 * 60 * 60 * 24)),
            hours: Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
            minutes: Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60)),
            seconds: Math.floor((diffMs % (1000 * 60)) / 1000)
        };

        this.updateAchievedMilestones();
        this.findNextMilestone();
    }

    // Check which milestones have been achieved
    updateAchievedMilestones() {
        this.achievedMilestones = TIMELINE_DATA.filter(milestone => {
            return this.isMilestoneAchieved(milestone);
        });
    }

    // Check if a specific milestone is achieved
    isMilestoneAchieved(milestone) {
        if (!this.currentTime) return false;

        switch (milestone.unit) {
            case 'minutes':
                return this.currentTime.totalMinutes >= milestone.time;
            case 'hours':
                return this.currentTime.totalHours >= milestone.time;
            case 'days':
                return this.currentTime.totalDays >= milestone.time;
            case 'weeks':
                return this.currentTime.totalWeeks >= milestone.time;
            case 'months':
                return this.currentTime.totalMonths >= milestone.time;
            case 'years':
                return this.currentTime.totalYears >= milestone.time;
            default:
                return false;
        }
    }

    // Find the next milestone to achieve
    findNextMilestone() {
        this.nextMilestone = TIMELINE_DATA.find(milestone => {
            return !this.isMilestoneAchieved(milestone);
        });
    }

    // Get current benefits (achieved milestones)
    getCurrentBenefits() {
        return this.achievedMilestones.map(milestone => ({
            ...milestone,
            achieved: true
        }));
    }

    // Get all timeline items with achievement status
    getTimelineItems() {
        return TIMELINE_DATA.map(milestone => ({
            ...milestone,
            achieved: this.isMilestoneAchieved(milestone),
            current: this.nextMilestone && milestone.time === this.nextMilestone.time && milestone.unit === this.nextMilestone.unit
        }));
    }

    // Get motivational message based on current progress (deterministic by day)
    getMotivationalMessage() {
        if (!this.currentTime) return "Você está pronto para começar sua jornada!";

        let timeUnit = 'minutes';
        if (this.currentTime.totalYears > 0) timeUnit = 'years';
        else if (this.currentTime.totalMonths > 0) timeUnit = 'months';
        else if (this.currentTime.totalWeeks > 0) timeUnit = 'weeks';
        else if (this.currentTime.totalDays > 0) timeUnit = 'days';
        else if (this.currentTime.totalHours > 0) timeUnit = 'hours';

        const messages = MOTIVATIONAL_MESSAGES[timeUnit];
        return messages[this.currentTime.totalDays % messages.length];
    }

    // Convert milestone to total minutes for comparison
    milestoneToMinutes(milestone) {
        switch (milestone.unit) {
            case 'minutes': return milestone.time;
            case 'hours':   return milestone.time * 60;
            case 'weeks':   return milestone.time * 7 * 24 * 60;
            case 'months':  return milestone.time * 30 * 24 * 60;
            case 'years':   return milestone.time * 365 * 24 * 60;
            default:        return milestone.time * 24 * 60;
        }
    }

    // Calculate progress percentage from previous milestone to next
    getProgressToNextMilestone() {
        if (!this.nextMilestone || !this.currentTime) return 100;

        const nextIndex = TIMELINE_DATA.indexOf(this.nextMilestone);
        const prevMins = nextIndex > 0 ? this.milestoneToMinutes(TIMELINE_DATA[nextIndex - 1]) : 0;
        const nextMins = this.milestoneToMinutes(this.nextMilestone);
        const currentMins = this.currentTime.totalMinutes;

        if (nextMins <= prevMins) return 100;
        return Math.min(Math.max(((currentMins - prevMins) / (nextMins - prevMins)) * 100, 0), 100);
    }

    // Calculate statistics
    calculateStatistics(cigarettesPerDay = 20, pricePerPack = 10) {
        if (!this.currentTime) return { moneySaved: 0, cigarettesNotSmoked: 0, lifeRegained: 0 };

        const cigarettesPerPack = 20;
        const minutesPerCigarette = 11; // Average life lost per cigarette

        const totalDays = this.currentTime.totalDays + (this.currentTime.hours / 24) + (this.currentTime.minutes / (24 * 60));
        
        const cigarettesNotSmoked = Math.floor(totalDays * cigarettesPerDay);
        const packsNotBought = cigarettesNotSmoked / cigarettesPerPack;
        const moneySaved = packsNotBought * pricePerPack;
        const lifeRegainedMins = Math.round(cigarettesNotSmoked * minutesPerCigarette);

        let lifeRegained;
        if (lifeRegainedMins >= 1440) {
            const d = Math.floor(lifeRegainedMins / 1440);
            const h = Math.floor((lifeRegainedMins % 1440) / 60);
            lifeRegained = h > 0 ? `${d}d ${h}h` : `${d}d`;
        } else if (lifeRegainedMins >= 60) {
            const h = Math.floor(lifeRegainedMins / 60);
            const m = lifeRegainedMins % 60;
            lifeRegained = m > 0 ? `${h}h ${m}min` : `${h}h`;
        } else {
            lifeRegained = `${lifeRegainedMins}min`;
        }

        return {
            moneySaved: Math.round(moneySaved * 100) / 100,
            cigarettesNotSmoked,
            lifeRegained
        };
    }

    // Format time for display
    formatTimeDisplay() {
        if (!this.currentTime) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

        return {
            days: this.currentTime.days,
            hours: this.currentTime.hours,
            minutes: this.currentTime.minutes,
            seconds: this.currentTime.seconds
        };
    }

    // Get next milestone text
    getNextMilestoneText() {
        if (!this.nextMilestone) return "Todos os marcos principais alcançados!";
        return this.nextMilestone.title;
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Timeline, TIMELINE_DATA, MOTIVATIONAL_MESSAGES };
}

