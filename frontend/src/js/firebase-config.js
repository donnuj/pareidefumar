// Firebase configuration and initialization
// Note: This is a template configuration. In production, you would need to:
// 1. Create a Firebase project at https://console.firebase.google.com/
// 2. Enable Authentication, Realtime Database, and Cloud Messaging
// 3. Replace the config object below with your actual Firebase config
// 4. Set up security rules for the database

const firebaseConfig = {
    // Replace with your Firebase project configuration
    apiKey: "your-api-key-here",
    authDomain: "your-project-id.firebaseapp.com",
    databaseURL: "https://your-project-id-default-rtdb.firebaseio.com/",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456789"
};

// Initialize Firebase
let app, auth, database, messaging;

try {
    // Initialize Firebase app
    app = firebase.initializeApp(firebaseConfig);
    
    // Initialize Firebase services
    auth = firebase.auth();
    database = firebase.database();
    
    // Initialize messaging if supported
    if (firebase.messaging.isSupported()) {
        messaging = firebase.messaging();
    }
    
    console.log('Firebase initialized successfully');
} catch (error) {
    console.error('Firebase initialization error:', error);
    // Fallback to localStorage-only mode
    console.log('Running in offline mode - using localStorage only');
}

// Firebase service wrapper class
class FirebaseService {
    constructor() {
        this.isOnline = !!app;
        this.currentUser = null;
        
        if (this.isOnline) {
            this.initializeAuth();
        }
    }

    // Initialize authentication
    initializeAuth() {
        auth.onAuthStateChanged((user) => {
            this.currentUser = user;
            if (user) {
                console.log('User signed in:', user.uid);
            } else {
                console.log('User signed out');
                this.signInAnonymously();
            }
        });
    }

    // Sign in anonymously
    async signInAnonymously() {
        if (!this.isOnline) return null;
        
        try {
            const result = await auth.signInAnonymously();
            console.log('Anonymous sign-in successful:', result.user.uid);
            return result.user;
        } catch (error) {
            console.error('Anonymous sign-in error:', error);
            return null;
        }
    }

    // Save quit date to Firebase
    async saveQuitDate(quitDate) {
        if (!this.isOnline || !this.currentUser) {
            // Fallback to localStorage
            localStorage.setItem('quitSmokingApp_quitDate', quitDate.toISOString());
            return;
        }

        try {
            await database.ref(`users/${this.currentUser.uid}/quitDate`).set(quitDate.toISOString());
            console.log('Quit date saved to Firebase');
        } catch (error) {
            console.error('Error saving quit date to Firebase:', error);
            // Fallback to localStorage
            localStorage.setItem('quitSmokingApp_quitDate', quitDate.toISOString());
        }
    }

    // Load quit date from Firebase
    async loadQuitDate() {
        if (!this.isOnline || !this.currentUser) {
            // Fallback to localStorage
            const savedDate = localStorage.getItem('quitSmokingApp_quitDate');
            return savedDate ? new Date(savedDate) : null;
        }

        try {
            const snapshot = await database.ref(`users/${this.currentUser.uid}/quitDate`).once('value');
            const quitDateString = snapshot.val();
            
            if (quitDateString) {
                return new Date(quitDateString);
            }
            
            // Check localStorage as fallback
            const savedDate = localStorage.getItem('quitSmokingApp_quitDate');
            return savedDate ? new Date(savedDate) : null;
        } catch (error) {
            console.error('Error loading quit date from Firebase:', error);
            // Fallback to localStorage
            const savedDate = localStorage.getItem('quitSmokingApp_quitDate');
            return savedDate ? new Date(savedDate) : null;
        }
    }

    // Save settings to Firebase
    async saveSettings(settings) {
        if (!this.isOnline || !this.currentUser) {
            // Fallback to localStorage
            localStorage.setItem('quitSmokingApp_settings', JSON.stringify(settings));
            return;
        }

        try {
            await database.ref(`users/${this.currentUser.uid}/settings`).set(settings);
            console.log('Settings saved to Firebase');
        } catch (error) {
            console.error('Error saving settings to Firebase:', error);
            // Fallback to localStorage
            localStorage.setItem('quitSmokingApp_settings', JSON.stringify(settings));
        }
    }

    // Load settings from Firebase
    async loadSettings() {
        if (!this.isOnline || !this.currentUser) {
            // Fallback to localStorage
            const savedSettings = localStorage.getItem('quitSmokingApp_settings');
            return savedSettings ? JSON.parse(savedSettings) : null;
        }

        try {
            const snapshot = await database.ref(`users/${this.currentUser.uid}/settings`).once('value');
            const settings = snapshot.val();
            
            if (settings) {
                return settings;
            }
            
            // Check localStorage as fallback
            const savedSettings = localStorage.getItem('quitSmokingApp_settings');
            return savedSettings ? JSON.parse(savedSettings) : null;
        } catch (error) {
            console.error('Error loading settings from Firebase:', error);
            // Fallback to localStorage
            const savedSettings = localStorage.getItem('quitSmokingApp_settings');
            return savedSettings ? JSON.parse(savedSettings) : null;
        }
    }

    // Save milestone achievement
    async saveMilestoneAchievement(milestone, achievedAt) {
        if (!this.isOnline || !this.currentUser) return;

        try {
            const milestoneKey = `${milestone.time}_${milestone.unit}`;
            await database.ref(`users/${this.currentUser.uid}/milestones/${milestoneKey}`).set({
                milestone: milestone,
                achievedAt: achievedAt.toISOString(),
                timestamp: firebase.database.ServerValue.TIMESTAMP
            });
            console.log('Milestone achievement saved:', milestone.title);
        } catch (error) {
            console.error('Error saving milestone achievement:', error);
        }
    }

    // Get user statistics
    async getUserStatistics() {
        if (!this.isOnline || !this.currentUser) return null;

        try {
            const snapshot = await database.ref(`users/${this.currentUser.uid}`).once('value');
            return snapshot.val();
        } catch (error) {
            console.error('Error getting user statistics:', error);
            return null;
        }
    }

    // Initialize push notifications
    async initializePushNotifications() {
        if (!this.isOnline || !messaging || !this.currentUser) return false;

        try {
            // Request permission
            const permission = await Notification.requestPermission();
            if (permission !== 'granted') {
                console.log('Notification permission denied');
                return false;
            }

            // Get FCM token
            const token = await messaging.getToken({
                vapidKey: 'your-vapid-key-here' // Replace with your VAPID key
            });

            if (token) {
                // Save token to database
                await database.ref(`users/${this.currentUser.uid}/fcmToken`).set(token);
                console.log('FCM token saved:', token);
                
                // Listen for messages
                messaging.onMessage((payload) => {
                    console.log('Message received:', payload);
                    this.showNotification(payload.notification.title, payload.notification.body);
                });

                return true;
            }
        } catch (error) {
            console.error('Error initializing push notifications:', error);
        }

        return false;
    }

    // Show notification
    showNotification(title, body, icon = 'src/assets/icons/icon-192x192.png') {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(title, {
                body: body,
                icon: icon,
                badge: icon,
                tag: 'quit-smoking-app'
            });
        }
    }

    // Schedule milestone notifications (this would typically be done server-side)
    async scheduleMilestoneNotifications(quitDate) {
        if (!this.isOnline || !this.currentUser) return;

        try {
            // Save notification schedule to database
            // In a real implementation, you would use Firebase Cloud Functions
            // to schedule and send notifications at the appropriate times
            await database.ref(`users/${this.currentUser.uid}/notificationSchedule`).set({
                quitDate: quitDate.toISOString(),
                scheduledAt: firebase.database.ServerValue.TIMESTAMP
            });
            
            console.log('Notification schedule saved');
        } catch (error) {
            console.error('Error scheduling notifications:', error);
        }
    }

    // Delete user data
    async deleteUserData() {
        if (!this.isOnline || !this.currentUser) {
            // Clear localStorage
            localStorage.removeItem('quitSmokingApp_quitDate');
            localStorage.removeItem('quitSmokingApp_settings');
            return;
        }

        try {
            await database.ref(`users/${this.currentUser.uid}`).remove();
            console.log('User data deleted from Firebase');
            
            // Also clear localStorage
            localStorage.removeItem('quitSmokingApp_quitDate');
            localStorage.removeItem('quitSmokingApp_settings');
        } catch (error) {
            console.error('Error deleting user data:', error);
        }
    }

    // Check if Firebase is available
    isFirebaseAvailable() {
        return this.isOnline;
    }

    // Get current user ID
    getCurrentUserId() {
        return this.currentUser ? this.currentUser.uid : null;
    }
}

// Create global Firebase service instance
window.firebaseService = new FirebaseService();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { FirebaseService, firebaseConfig };
}

