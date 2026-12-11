/**
 * gamification.js — XP, Level Progression & Unlockable Commendations
 */
(function (global) {
    const { StorageKeys, loadFromStorage, saveToStorage } = global.QuestStorage;

    const XP_PER_QUEST = 20;

    function getXpForLevel(level) {
        if (level <= 1) return 0;
        let total = 0;
        for (let l = 2; l <= level; l++) {
            total += 100 + (l - 2) * 50;
        }
        return total;
    }

    function getLevelFromXp(xp) {
        let level = 1;
        while (xp >= getXpForLevel(level + 1)) {
            level += 1;
        }
        return level;
    }

    const ACHIEVEMENTS = [
        {
            id: 'first_steps',
            en: { name: 'FIRST STEPS', desc: 'Complete your first quest.' },
            fr: { name: 'PREMIERS PAS', desc: 'Accomplir votre première quête.' },
            iconSvg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>`,
            condition: (progress) => progress.totalCompleted >= 1
        },
        {
            id: 'quest_hunter',
            en: { name: 'QUEST HUNTER', desc: 'Complete 5 quests.' },
            fr: { name: 'CHASSEUR', desc: 'Accomplir 5 quêtes.' },
            iconSvg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="12" r="6"></circle>
                <circle cx="12" cy="12" r="2"></circle>
            </svg>`,
            condition: (progress) => progress.totalCompleted >= 5
        },
        {
            id: 'veteran',
            en: { name: 'VETERAN', desc: 'Complete 20 quests.' },
            fr: { name: 'VÉTÉRAN', desc: 'Accomplir 20 quêtes.' },
            iconSvg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>`,
            condition: (progress) => progress.totalCompleted >= 20
        },
        {
            id: 'legendary_hero',
            en: { name: 'LEGENDARY HERO', desc: 'Complete 50 quests.' },
            fr: { name: 'HÉROS LÉGENDAIRE', desc: 'Accomplir 50 quêtes.' },
            iconSvg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
                <path d="M4 22h16"></path>
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
            </svg>`,
            condition: (progress) => progress.totalCompleted >= 50
        },
        {
            id: 'perfect_start',
            en: { name: 'PERFECT START', desc: 'Complete 5 quests in one session.' },
            fr: { name: 'DÉPART PARFAIT', desc: 'Accomplir 5 quêtes en une session.' },
            iconSvg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>`,
            condition: (_progress, sessionCompleted) => sessionCompleted >= 5
        }
    ];

    class GamificationManager {
        constructor() {
            this.progress = loadFromStorage(StorageKeys.PROGRESS, {
                xp: 0,
                totalCompleted: 0,
                unlockedBadges: []
            });
            this.sessionCompleted = 0;
        }

        save() {
            saveToStorage(StorageKeys.PROGRESS, this.progress);
        }

        getStats() {
            const xp = this.progress.xp;
            const level = getLevelFromXp(xp);
            const currentLevelFloor = getXpForLevel(level);
            const nextLevelTarget = getXpForLevel(level + 1);
            const xpIntoLevel = xp - currentLevelFloor;
            const xpNeededForLevel = nextLevelTarget - currentLevelFloor;
            const percent = xpNeededForLevel > 0 ? Math.min(100, Math.round((xpIntoLevel / xpNeededForLevel) * 100)) : 100;

            return {
                xp,
                level,
                xpIntoLevel,
                xpNeededForLevel,
                nextLevelTarget,
                percent,
                totalCompleted: this.progress.totalCompleted,
                unlockedBadges: this.progress.unlockedBadges
            };
        }

        awardQuestCompletion() {
            const previousLevel = getLevelFromXp(this.progress.xp);

            this.progress.xp += XP_PER_QUEST;
            this.progress.totalCompleted += 1;
            this.sessionCompleted += 1;

            const newLevel = getLevelFromXp(this.progress.xp);
            const leveledUp = newLevel > previousLevel;

            const newlyUnlocked = [];
            ACHIEVEMENTS.forEach(badge => {
                if (!this.progress.unlockedBadges.includes(badge.id) && badge.condition(this.progress, this.sessionCompleted)) {
                    this.progress.unlockedBadges.push(badge.id);
                    newlyUnlocked.push(badge);
                }
            });

            this.save();

            return {
                xpGained: XP_PER_QUEST,
                leveledUp,
                newLevel,
                newlyUnlocked
            };
        }
    }

    global.QuestGamification = { GamificationManager, ACHIEVEMENTS, XP_PER_QUEST };
})(window);
