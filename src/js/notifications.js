// Notification management system
class NotificationManager {
    constructor() {
        this.isSupported = 'Notification' in window;
        this.permission = this.isSupported ? Notification.permission : 'denied';
        this.scheduledNotifications = new Map();
        this.milestoneNotifications = [];
        
        this.init();
    }

    // Initialize notification system
    init() {
        if (!this.isSupported) {
            console.log('Notifications not supported in this browser');
            return;
        }

        // Listen for permission changes
        if ('permissions' in navigator) {
            navigator.permissions.query({ name: 'notifications' }).then((result) => {
                this.permission = result.state;
                result.addEventListener('change', () => {
                    this.permission = result.state;
                });
            });
        }
    }

    // Request notification permission
    async requestPermission() {
        if (!this.isSupported) return false;

        try {
            const permission = await Notification.requestPermission();
            this.permission = permission;
            return permission === 'granted';
        } catch (error) {
            console.error('Error requesting notification permission:', error);
            return false;
        }
    }

    // Show immediate notification
    showNotification(title, options = {}) {
        if (!this.isSupported || this.permission !== 'granted') {
            console.log('Notifications not available or permission denied');
            return null;
        }

        const defaultOptions = {
            icon: 'src/assets/icons/icon-192x192.png',
            badge: 'src/assets/icons/icon-72x72.png',
            tag: 'quit-smoking-app',
            requireInteraction: false,
            silent: false
        };

        const notificationOptions = { ...defaultOptions, ...options };

        try {
            const notification = new Notification(title, notificationOptions);
            
            // Auto-close after 5 seconds if not requiring interaction
            if (!notificationOptions.requireInteraction) {
                setTimeout(() => {
                    notification.close();
                }, 5000);
            }

            return notification;
        } catch (error) {
            console.error('Error showing notification:', error);
            return null;
        }
    }

    // Schedule milestone notifications based on quit date
    scheduleMilestoneNotifications(quitDate) {
        if (!this.isSupported || this.permission !== 'granted') return;

        // Clear existing scheduled notifications
        this.clearScheduledNotifications();

        const now = new Date();
        const milestones = [
            { time: 20, unit: 'minutes', title: '20 minutos sem fumar!', message: 'Sua pressão sanguínea já voltou ao normal! 💚' },
            { time: 8, unit: 'hours', title: '8 horas de liberdade!', message: 'O oxigênio no seu sangue está normalizado! 🫁' },
            { time: 24, unit: 'hours', title: '1 dia completo!', message: 'O risco de ataque cardíaco já começou a diminuir! ❤️' },
            { time: 48, unit: 'hours', title: '2 dias incríveis!', message: 'Seu paladar e olfato estão melhorando! 👃' },
            { time: 72, unit: 'hours', title: '3 dias de conquista!', message: 'Respirar está mais fácil e você tem mais energia! ⚡' },
            { time: 1, unit: 'weeks', title: '1 semana de vitória!', message: 'Sua circulação e função pulmonar melhoraram! 🌟' },
            { time: 2, unit: 'weeks', title: '2 semanas de sucesso!', message: 'Caminhar ficou mais fácil! Continue assim! 🚶' },
            { time: 1, unit: 'months', title: '1 mês de transformação!', message: 'Tosse e falta de ar diminuíram muito! 🌬️' },
            { time: 3, unit: 'months', title: '3 meses de nova vida!', message: 'Sua função pulmonar aumentou até 30%! 📈' },
            { time: 6, unit: 'months', title: '6 meses de liberdade!', message: 'Seus pulmões estão se regenerando! 🛡️' },
            { time: 1, unit: 'years', title: '1 ano de conquista!', message: 'Risco de doença cardíaca reduzido pela metade! 🎉' }
        ];

        milestones.forEach(milestone => {
            const notificationTime = this.calculateNotificationTime(quitDate, milestone);
            
            if (notificationTime > now) {
                this.scheduleNotification(notificationTime, milestone.title, milestone.message);
            }
        });
    }

    // Calculate when to show notification for a milestone
    calculateNotificationTime(quitDate, milestone) {
        const notificationTime = new Date(quitDate);

        switch (milestone.unit) {
            case 'minutes':
                notificationTime.setMinutes(notificationTime.getMinutes() + milestone.time);
                break;
            case 'hours':
                notificationTime.setHours(notificationTime.getHours() + milestone.time);
                break;
            case 'days':
                notificationTime.setDate(notificationTime.getDate() + milestone.time);
                break;
            case 'weeks':
                notificationTime.setDate(notificationTime.getDate() + (milestone.time * 7));
                break;
            case 'months':
                notificationTime.setMonth(notificationTime.getMonth() + milestone.time);
                break;
            case 'years':
                notificationTime.setFullYear(notificationTime.getFullYear() + milestone.time);
                break;
        }

        return notificationTime;
    }

    // Schedule a notification for a specific time
    scheduleNotification(time, title, message) {
        const now = new Date();
        const delay = time.getTime() - now.getTime();

        if (delay <= 0) return; // Time has already passed

        const timeoutId = setTimeout(() => {
            this.showNotification(title, {
                body: message,
                requireInteraction: true,
                actions: [
                    { action: 'view', title: 'Ver Progresso' },
                    { action: 'share', title: 'Compartilhar' }
                ]
            });
        }, delay);

        this.scheduledNotifications.set(time.getTime(), timeoutId);
    }

    // Clear all scheduled notifications
    clearScheduledNotifications() {
        this.scheduledNotifications.forEach(timeoutId => {
            clearTimeout(timeoutId);
        });
        this.scheduledNotifications.clear();
    }

    // Schedule daily motivational notifications
    scheduleDailyMotivation(quitDate) {
        if (!this.isSupported || this.permission !== 'granted') return;

        const motivationalMessages = [
            'Você está mais forte a cada dia! 💪',
            'Sua saúde agradece por essa decisão! 🙏',
            'Continue firme na sua jornada! 🌟',
            'Cada dia sem fumar é uma vitória! 🏆',
            'Você é um exemplo de determinação! ⭐',
            'Sua nova vida está florescendo! 🌱',
            'Parabéns por escolher a saúde! 💚',
            'Você está escrevendo uma nova história! 📖'
        ];

        // Schedule daily notification at 9 AM
        const scheduleDaily = () => {
            const now = new Date();
            const tomorrow = new Date(now);
            tomorrow.setDate(tomorrow.getDate() + 1);
            tomorrow.setHours(9, 0, 0, 0);

            const delay = tomorrow.getTime() - now.getTime();
            
            setTimeout(() => {
                const randomMessage = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
                this.showNotification('Lembrete Diário', {
                    body: randomMessage,
                    tag: 'daily-motivation'
                });
                
                // Schedule next day
                scheduleDaily();
            }, delay);
        };

        scheduleDaily();
    }

    // Show achievement notification
    showAchievementNotification(milestone) {
        const title = `🎉 Marco Alcançado: ${milestone.title}`;
        const message = milestone.description;

        this.showNotification(title, {
            body: message,
            requireInteraction: true,
            tag: 'achievement',
            actions: [
                { action: 'share', title: 'Compartilhar Conquista' },
                { action: 'view', title: 'Ver Detalhes' }
            ]
        });
    }

    // Show craving support notification
    showCravingSupport() {
        const supportMessages = [
            'Respire fundo. Esse desejo vai passar! 🌬️',
            'Você é mais forte que qualquer vontade de fumar! 💪',
            'Lembre-se do porquê você parou. Vale a pena! 💚',
            'Beba água, faça uma caminhada. Você consegue! 🚶',
            'Cada "não" ao cigarro é um "sim" à sua saúde! ✨'
        ];

        const randomMessage = supportMessages[Math.floor(Math.random() * supportMessages.length)];
        
        this.showNotification('Apoio na Hora H', {
            body: randomMessage,
            requireInteraction: true,
            tag: 'craving-support',
            actions: [
                { action: 'tips', title: 'Ver Dicas' },
                { action: 'distract', title: 'Atividades' }
            ]
        });
    }

    // Handle notification clicks
    handleNotificationClick(event) {
        const action = event.action;
        const notification = event.notification;

        switch (action) {
            case 'view':
                // Open app and show progress
                window.focus();
                notification.close();
                break;
            case 'share':
                // Open share modal
                if (window.quitSmokingApp) {
                    window.quitSmokingApp.showShare();
                }
                notification.close();
                break;
            case 'tips':
                // Show tips or redirect to tips section
                window.focus();
                notification.close();
                break;
            case 'distract':
                // Show distraction activities
                window.focus();
                notification.close();
                break;
            default:
                // Default action - open app
                window.focus();
                notification.close();
        }
    }

    // Enable/disable notifications
    setNotificationsEnabled(enabled) {
        if (enabled && this.permission !== 'granted') {
            return this.requestPermission();
        }
        
        if (!enabled) {
            this.clearScheduledNotifications();
        }
        
        return Promise.resolve(enabled);
    }

    // Get notification status
    getNotificationStatus() {
        return {
            supported: this.isSupported,
            permission: this.permission,
            enabled: this.permission === 'granted'
        };
    }

    // Test notification
    testNotification() {
        this.showNotification('Teste de Notificação', {
            body: 'As notificações estão funcionando perfeitamente! 🎉',
            tag: 'test'
        });
    }
}

// Capacitor Local Notifications wrapper — used when running as native app
class CapacitorNotifications {
    async requestPermission() {
        const { LocalNotifications } = window.Capacitor?.Plugins || {};
        if (!LocalNotifications) return false;
        const result = await LocalNotifications.requestPermissions();
        return result.display === 'granted';
    }

    async showNotification(title, options = {}) {
        const { LocalNotifications } = window.Capacitor?.Plugins || {};
        if (!LocalNotifications) return;
        await LocalNotifications.schedule({
            notifications: [{
                id: Date.now(),
                title,
                body: options.body || '',
                smallIcon: 'ic_stat_icon_config_sample',
                channelId: 'quit-smoking'
            }]
        });
    }

    async scheduleMilestoneNotifications(quitDate) {
        const { LocalNotifications } = window.Capacitor?.Plugins || {};
        if (!LocalNotifications) return;

        const milestones = [
            { time: 20,  unit: 'minutes', title: '20 minutos!',     body: 'Pressão sanguínea normalizada 💚' },
            { time: 8,   unit: 'hours',   title: '8 horas!',         body: 'Oxigênio no sangue normalizado 🫁' },
            { time: 24,  unit: 'hours',   title: '1 dia completo!',  body: 'Risco cardíaco já diminuindo ❤️' },
            { time: 48,  unit: 'hours',   title: '2 dias!',          body: 'Paladar e olfato melhorando 👃' },
            { time: 72,  unit: 'hours',   title: '3 dias!',          body: 'Respiração mais fácil ⚡' },
            { time: 168, unit: 'hours',   title: '1 semana!',        body: 'Circulação melhorando 🌟' },
        ];

        const notifications = milestones
            .map((m, i) => {
                const at = new Date(quitDate);
                if (m.unit === 'minutes') at.setMinutes(at.getMinutes() + m.time);
                else at.setHours(at.getHours() + m.time);
                if (at <= new Date()) return null;
                return { id: 1000 + i, title: `🎉 ${m.title}`, body: m.body, schedule: { at }, channelId: 'quit-smoking' };
            })
            .filter(Boolean);

        if (notifications.length) {
            await LocalNotifications.schedule({ notifications });
        }
    }
}

// Create global notification manager instance
window.notificationManager = window.Capacitor
    ? new CapacitorNotifications()
    : new NotificationManager();

// Listen for notification clicks
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('message', event => {
        if (event.data && event.data.type === 'NOTIFICATION_CLICK') {
            window.notificationManager.handleNotificationClick(event.data);
        }
    });
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { NotificationManager };
}

