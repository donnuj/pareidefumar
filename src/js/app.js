// Main application logic
class QuitSmokingApp {
    constructor() {
        this.timeline = new Timeline();
        this.settings = {
            cigarettesPerDay: 20,
            cigarettePrice: 10,
            notificationsEnabled: true
        };
        this.updateInterval = null;
        this.lastAchievedCount = -1;

        this.init();
    }

    // Initialize the application
    init() {
        this.loadSettings();
        this.loadQuitDate();
        this.bindEvents();
        this.updateDisplay();
        this.lastAchievedCount = this.timeline.achievedMilestones.length;
        this.startUpdateTimer();

        if (this.timeline.quitDate) {
            this.showDashboard();
        } else {
            this.showWelcome();
        }
    }

    // Bind event listeners
    bindEvents() {
        // Start journey button
        const startBtn = document.getElementById('startJourneyBtn');
        if (startBtn) {
            startBtn.addEventListener('click', () => this.startJourney());
        }

        // Settings modal
        const settingsBtn = document.getElementById('settingsBtn');
        const settingsModal = document.getElementById('settingsModal');
        const closeSettingsBtn = document.getElementById('closeSettingsBtn');
        
        if (settingsBtn) {
            settingsBtn.addEventListener('click', () => this.showSettings());
        }
        
        if (closeSettingsBtn) {
            closeSettingsBtn.addEventListener('click', () => this.hideSettings());
        }

        // Share modal
        const shareBtn = document.getElementById('shareBtn');
        const shareModal = document.getElementById('shareModal');
        const closeShareBtn = document.getElementById('closeShareBtn');
        
        if (shareBtn) {
            shareBtn.addEventListener('click', () => this.showShare());
        }
        
        if (closeShareBtn) {
            closeShareBtn.addEventListener('click', () => this.hideShare());
        }

        // Share buttons
        this.bindShareButtons();

        // Settings inputs
        this.bindSettingsInputs();

        // Reset data button
        const resetBtn = document.getElementById('resetDataBtn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetData());
        }

        // Close modals on background click
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.hideAllModals();
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hideAllModals();
            }
        });
    }

    // Start the quit smoking journey
    startJourney() {
        const quitDateInput = document.getElementById('quitDate');
        if (!quitDateInput || !quitDateInput.value) {
            alert('Por favor, selecione a data e hora em que você parou de fumar.');
            return;
        }

        const quitDate = new Date(quitDateInput.value);
        const now = new Date();

        if (quitDate > now) {
            alert('A data não pode ser no futuro.');
            return;
        }

        // Save quit date
        this.timeline.setQuitDate(quitDate);
        this.saveQuitDate(quitDate);

        // Schedule milestone notifications
        if (window.notificationManager?.scheduleMilestoneNotifications) {
            window.notificationManager.scheduleMilestoneNotifications(quitDate);
        }

        this.showDashboard();
        this.updateDisplay();
        this.lastAchievedCount = this.timeline.achievedMilestones.length;
        this.showNotification('Jornada iniciada! Parabéns por tomar essa decisão! 🎉');
    }

    // Show welcome section
    showWelcome() {
        const welcomeSection = document.getElementById('welcomeSection');
        const dashboardSection = document.getElementById('dashboardSection');
        
        if (welcomeSection) welcomeSection.classList.remove('hidden');
        if (dashboardSection) dashboardSection.classList.add('hidden');

        // Set default quit date to now
        const quitDateInput = document.getElementById('quitDate');
        if (quitDateInput) {
            const now = new Date();
            now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
            quitDateInput.value = now.toISOString().slice(0, 16);
        }
    }

    // Show dashboard section
    showDashboard() {
        const welcomeSection = document.getElementById('welcomeSection');
        const dashboardSection = document.getElementById('dashboardSection');
        
        if (welcomeSection) welcomeSection.classList.add('hidden');
        if (dashboardSection) dashboardSection.classList.remove('hidden');
    }

    // Update all display elements
    updateDisplay() {
        if (!this.timeline.quitDate) return;

        this.timeline.updateCurrentTime();
        this.checkNewMilestones();
        this.updateTimeDisplay();
        this.updateProgressBar();
        this.updateBenefits();
        this.updateTimeline();
        this.updateMotivationalMessage();
        this.updateStatistics();
        this.updateNextMilestone();
    }

    // Update time display
    updateTimeDisplay() {
        const timeDisplay = this.timeline.formatTimeDisplay();

        const dayCount = document.getElementById('dayCount');
        const hourCount = document.getElementById('hourCount');
        const minuteCount = document.getElementById('minuteCount');
        const secondCount = document.getElementById('secondCount');

        if (dayCount) dayCount.textContent = timeDisplay.days;
        if (hourCount) hourCount.textContent = timeDisplay.hours;
        if (minuteCount) minuteCount.textContent = String(timeDisplay.minutes).padStart(2, '0');
        if (secondCount) secondCount.textContent = String(timeDisplay.seconds).padStart(2, '0');
    }

    // Update progress bar
    updateProgressBar() {
        const progressFill = document.getElementById('progressFill');
        if (progressFill) {
            const progress = this.timeline.getProgressToNextMilestone();
            progressFill.style.width = `${progress}%`;
        }
    }

    // Update benefits list
    updateBenefits() {
        const benefitsContainer = document.getElementById('currentBenefits');
        if (!benefitsContainer) return;

        const benefits = this.timeline.getCurrentBenefits();
        
        if (benefits.length === 0) {
            benefitsContainer.innerHTML = '<p>Continue firme! Seus primeiros benefícios aparecerão em breve.</p>';
            return;
        }

        benefitsContainer.innerHTML = benefits.map(benefit => `
            <div class="benefit-item achieved">
                <div class="benefit-time">${benefit.icon} ${benefit.title}</div>
                <div class="benefit-description">${benefit.description}</div>
            </div>
        `).join('');
    }

    // Update timeline
    updateTimeline() {
        const timelineContainer = document.getElementById('timeline');
        if (!timelineContainer) return;

        const timelineItems = this.timeline.getTimelineItems();
        
        timelineContainer.innerHTML = timelineItems.map(item => `
            <div class="timeline-item ${item.achieved ? 'achieved' : ''} ${item.current ? 'current' : ''}">
                <div class="benefit-time">${item.icon} ${item.title}</div>
                <div class="benefit-description">${item.description}</div>
            </div>
        `).join('');
    }

    // Update motivational message
    updateMotivationalMessage() {
        const messageContainer = document.getElementById('dailyMessage');
        if (messageContainer) {
            const message = this.timeline.getMotivationalMessage();
            messageContainer.innerHTML = `<p>${message}</p>`;
        }
    }

    // Update statistics
    updateStatistics() {
        const stats = this.timeline.calculateStatistics(
            this.settings.cigarettesPerDay,
            this.settings.cigarettePrice
        );

        const moneySaved = document.getElementById('moneySaved');
        const cigarettesNotSmoked = document.getElementById('cigarettesNotSmoked');
        const lifeRegained = document.getElementById('lifeRegained');

        if (moneySaved) moneySaved.textContent = `R$ ${stats.moneySaved.toFixed(2)}`;
        if (cigarettesNotSmoked) cigarettesNotSmoked.textContent = stats.cigarettesNotSmoked;
        if (lifeRegained) lifeRegained.textContent = stats.lifeRegained;
    }

    // Update next milestone
    updateNextMilestone() {
        const nextMilestone = document.getElementById('nextMilestone');
        if (nextMilestone) {
            nextMilestone.textContent = this.timeline.getNextMilestoneText();
        }
    }

    // Show settings modal
    showSettings() {
        const modal = document.getElementById('settingsModal');
        if (modal) {
            modal.classList.remove('hidden');
            
            // Update input values
            const cigarettePrice = document.getElementById('cigarettePrice');
            const cigarettesPerDay = document.getElementById('cigarettesPerDay');
            const notificationsEnabled = document.getElementById('notificationsEnabled');
            
            if (cigarettePrice) cigarettePrice.value = this.settings.cigarettePrice;
            if (cigarettesPerDay) cigarettesPerDay.value = this.settings.cigarettesPerDay;
            if (notificationsEnabled) notificationsEnabled.checked = this.settings.notificationsEnabled;
        }
    }

    // Hide settings modal
    hideSettings() {
        const modal = document.getElementById('settingsModal');
        if (modal) modal.classList.add('hidden');
    }

    // Show share modal
    showShare() {
        const modal = document.getElementById('shareModal');
        if (modal) {
            modal.classList.remove('hidden');
            this.updateShareText();
        }
    }

    // Hide share modal
    hideShare() {
        const modal = document.getElementById('shareModal');
        if (modal) modal.classList.add('hidden');
    }

    // Hide all modals
    hideAllModals() {
        this.hideSettings();
        this.hideShare();
    }

    // Update share text
    updateShareText() {
        const shareText = document.getElementById('shareText');
        if (shareText && this.timeline.currentTime) {
            const days = this.timeline.currentTime.days;
            const hours = this.timeline.currentTime.hours;
            
            let text = `🚭 Estou há ${days} dias`;
            if (hours > 0) text += ` e ${hours} horas`;
            text += ` sem fumar! 💪✨\n\nCada momento é uma vitória! #PareiDeFumar #VidaSaudável`;
            
            shareText.textContent = text;
        }
    }

    // Bind share buttons
    bindShareButtons() {
        const shareWhatsApp = document.getElementById('shareWhatsApp');
        const shareFacebook = document.getElementById('shareFacebook');
        const shareTwitter = document.getElementById('shareTwitter');
        const shareInstagram = document.getElementById('shareInstagram');

        if (shareWhatsApp) {
            shareWhatsApp.addEventListener('click', () => this.shareToWhatsApp());
        }
        
        if (shareFacebook) {
            shareFacebook.addEventListener('click', () => this.shareToFacebook());
        }
        
        if (shareTwitter) {
            shareTwitter.addEventListener('click', () => this.shareToTwitter());
        }
        
        if (shareInstagram) {
            shareInstagram.addEventListener('click', () => this.shareToInstagram());
        }
    }

    // Share to WhatsApp
    shareToWhatsApp() {
        const text = this.getShareText();
        const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    }

    // Share to Facebook
    shareToFacebook() {
        const text = this.getShareText();
        const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    }

    // Share to Twitter
    shareToTwitter() {
        const text = this.getShareText();
        const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    }

    // Share to Instagram (copy to clipboard)
    shareToInstagram() {
        const text = this.getShareText();
        navigator.clipboard.writeText(text).then(() => {
            alert('Texto copiado! Cole no Instagram Stories ou Feed.');
        }).catch(() => {
            prompt('Copie o texto abaixo para o Instagram:', text);
        });
    }

    // Get share text
    getShareText() {
        const shareTextElement = document.getElementById('shareText');
        return shareTextElement ? shareTextElement.textContent : 'Parei de fumar! 🚭✨';
    }

    // Bind settings inputs
    bindSettingsInputs() {
        const cigarettePrice = document.getElementById('cigarettePrice');
        const cigarettesPerDay = document.getElementById('cigarettesPerDay');
        const notificationsEnabled = document.getElementById('notificationsEnabled');

        if (cigarettePrice) {
            cigarettePrice.addEventListener('change', () => {
                this.settings.cigarettePrice = parseFloat(cigarettePrice.value) || 10;
                this.saveSettings();
                this.updateStatistics();
            });
        }

        if (cigarettesPerDay) {
            cigarettesPerDay.addEventListener('change', () => {
                this.settings.cigarettesPerDay = parseInt(cigarettesPerDay.value) || 20;
                this.saveSettings();
                this.updateStatistics();
            });
        }

        if (notificationsEnabled) {
            notificationsEnabled.addEventListener('change', () => {
                this.settings.notificationsEnabled = notificationsEnabled.checked;
                this.saveSettings();
            });
        }
    }

    // Reset all data
    resetData() {
        if (confirm('Tem certeza que deseja redefinir todos os dados? Esta ação não pode ser desfeita.')) {
            localStorage.removeItem('quitSmokingApp_quitDate');
            localStorage.removeItem('quitSmokingApp_settings');
            if (window.firebaseService) {
                window.firebaseService.deleteUserData();
            }

            this.timeline.quitDate = null;
            this.timeline.currentTime = null;
            this.lastAchievedCount = -1;

            this.hideAllModals();
            this.showWelcome();

            this.showToast('Dados redefinidos com sucesso!', 'info');
        }
    }

    // Start update timer (every second for real-time counter)
    startUpdateTimer() {
        this.updateInterval = setInterval(() => {
            this.updateDisplay();
        }, 1000);
    }

    // Stop update timer
    stopUpdateTimer() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }
    }

    // Show in-app toast notification
    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        container.appendChild(toast);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => toast.classList.add('show'));
        });

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }

    // Show notification (in-app toast + system notification)
    showNotification(message) {
        this.showToast(message, 'success');
        if (window.notificationManager) {
            window.notificationManager.showNotification('Parei de Fumar', { body: message });
        }
    }

    // Check if new milestones were achieved since last update
    checkNewMilestones() {
        if (this.lastAchievedCount < 0) return;
        const current = this.timeline.achievedMilestones.length;
        if (current > this.lastAchievedCount) {
            this.timeline.achievedMilestones.slice(this.lastAchievedCount).forEach(m => {
                this.celebrateMilestone(m);
            });
        }
        this.lastAchievedCount = current;
    }

    // Celebrate a newly achieved milestone
    celebrateMilestone(milestone) {
        this.showToast(`${milestone.icon} Marco alcançado: ${milestone.title}!`, 'celebration');
        if (window.notificationManager) {
            window.notificationManager.showAchievementNotification(milestone);
        }
        if (window.firebaseService) {
            window.firebaseService.saveMilestoneAchievement(milestone, new Date());
        }
    }

    // Request notification permission
    requestNotificationPermission() {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    this.showNotification('Notificações ativadas! Você receberá lembretes motivacionais.');
                }
            });
        }
    }

    // Save quit date to localStorage + Firebase
    saveQuitDate(date) {
        localStorage.setItem('quitSmokingApp_quitDate', date.toISOString());
        if (window.firebaseService) {
            window.firebaseService.saveQuitDate(date);
        }
    }

    // Load quit date from localStorage
    loadQuitDate() {
        const savedDate = localStorage.getItem('quitSmokingApp_quitDate');
        if (savedDate) {
            this.timeline.setQuitDate(new Date(savedDate));
        }
    }

    // Save settings to localStorage + Firebase
    saveSettings() {
        localStorage.setItem('quitSmokingApp_settings', JSON.stringify(this.settings));
        if (window.firebaseService) {
            window.firebaseService.saveSettings(this.settings);
        }
    }

    // Load settings from localStorage
    loadSettings() {
        const savedSettings = localStorage.getItem('quitSmokingApp_settings');
        if (savedSettings) {
            this.settings = { ...this.settings, ...JSON.parse(savedSettings) };
        }
    }

    // Cleanup when app is destroyed
    destroy() {
        this.stopUpdateTimer();
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.quitSmokingApp = new QuitSmokingApp();
    
    // Request notification permission if supported
    if ('Notification' in window) {
        window.quitSmokingApp.requestNotificationPermission();
    }
});

// Handle page visibility change to update when user returns
document.addEventListener('visibilitychange', () => {
    if (!document.hidden && window.quitSmokingApp) {
        window.quitSmokingApp.updateDisplay();
    }
});

// Handle beforeunload to cleanup
window.addEventListener('beforeunload', () => {
    if (window.quitSmokingApp) {
        window.quitSmokingApp.destroy();
    }
});

