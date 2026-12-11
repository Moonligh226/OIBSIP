/**
 * app.js — QuestAdventure Main Controller
 */
(function (global) {
    const { StorageKeys, loadFromStorage, saveToStorage } = global.QuestStorage;
    const { TaskManager } = global.QuestTasks;
    const { GamificationManager, ACHIEVEMENTS, XP_PER_QUEST } = global.QuestGamification;
    const { TacticalSfx } = global.QuestSfx;
    const { TacticalParticles } = global.QuestParticles;

    class QuestAdventureApp {
    constructor() {
        this.taskManager = new TaskManager();
        this.gamification = new GamificationManager();
        this.sfx = new TacticalSfx(loadFromStorage(StorageKeys.SFX, true));
        this.particles = new TacticalParticles('particleCanvas');

        this.lang = loadFromStorage(StorageKeys.LANG, 'en');
        this.editingId = null;
        this.pendingDeleteId = null;

        this.dict = {
            en: {
                page_title: 'QuestAdventure — Tactical Quest Manager',
                logo_sub: 'OIBSIP L2·T3 // TACTICAL HUD',
                hud_rank: 'OPERATOR',
                hud_cleared: 'CLEARED',
                overview_tag: 'MISSION TELEMETRY // ONLINE',
                overview_title: 'READY FOR YOUR NEXT ADVENTURE?',
                overview_sub: 'Every great achievement starts with a single quest.',
                stat_pending: 'Active Quests',
                stat_completed: 'Victories',
                stat_xp: 'Total XP',
                stat_level: 'Operator Level',
                creator_title: 'DEPLOY NEW QUEST',
                reward_hint: `+${XP_PER_QUEST} XP BOUNTY`,
                input_label: 'New quest objective',
                input_placeholder: 'Enter your next mission objective...',
                btn_add: 'ADD QUEST',
                err_empty: 'Mission objective cannot be empty.',
                active_heading: 'ACTIVE QUESTS',
                completed_heading: 'COMPLETED QUESTS',
                pending_unit: 'pending',
                completed_unit: 'completed',
                empty_active: 'No active quests. Your adventure awaits!',
                empty_completed: 'No victories yet. Your legend starts here.',
                achievements_heading: 'COMMENDATIONS & ACHIEVEMENTS',
                footer_text: 'QuestAdventure · Oasis Infobyte Internship Program (OIBSIP — Web Development, Level 2 · Task 3)',
                added_label: 'Deployed:',
                completed_label: 'Cleared:',
                aria_complete: 'Complete quest',
                aria_reopen: 'Reopen quest',
                aria_edit: 'Edit quest inline',
                aria_delete: 'Delete quest',
                aria_save: 'Save changes',
                aria_cancel: 'Cancel edit',
                toast_added_title: 'QUEST DEPLOYED',
                toast_added_body: 'Objective added to Active Quests.',
                toast_done_title: `+${XP_PER_QUEST} XP EARNED`,
                toast_done_body: 'Objective cleared and logged.',
                toast_levelup_title: 'RANK UP // LEVEL',
                toast_levelup_body: 'Operator clearance upgraded!',
                toast_badge_title: 'COMMENDATION UNLOCKED',
                modal_del_title: 'ABORT MISSION?',
                modal_del_desc: 'This quest will be permanently purged from your tactical log.',
                modal_cancel: 'CANCEL',
                modal_confirm: 'DELETE'
            },
            fr: {
                page_title: 'QuestAdventure — Gestionnaire de Quêtes',
                logo_sub: 'OIBSIP L2·T3 // HUD TACTIQUE',
                hud_rank: 'OPÉRATEUR',
                hud_cleared: 'FAITES',
                overview_tag: 'TÉLÉMÉTRIE // EN LIGNE',
                overview_title: 'PRÊT POUR VOTRE PROCHAINE AVENTURE ?',
                overview_sub: 'Chaque grand accomplissement commence par une seule quête.',
                stat_pending: 'Quêtes actives',
                stat_completed: 'Victoires',
                stat_xp: 'XP Totale',
                stat_level: 'Niveau',
                creator_title: 'DÉPLOYER UNE QUÊTE',
                reward_hint: `PRIME +${XP_PER_QUEST} XP`,
                input_label: 'Nouvel objectif de quête',
                input_placeholder: 'Saisissez votre prochain objectif...',
                btn_add: 'AJOUTER',
                err_empty: 'L\'objectif de quête ne peut pas être vide.',
                active_heading: 'QUÊTES ACTIVES',
                completed_heading: 'QUÊTES ACCOMPLIES',
                pending_unit: 'en attente',
                completed_unit: 'terminées',
                empty_active: 'Aucune quête active. L\'aventure vous attend !',
                empty_completed: 'Aucune victoire pour l\'instant. Votre légende commence ici.',
                achievements_heading: 'DISTINCTIONS & SUCCÈS',
                footer_text: 'QuestAdventure · Programme Oasis Infobyte (OIBSIP — Développement Web, Niveau 2 · Tâche 3)',
                added_label: 'Créée :',
                completed_label: 'Validée :',
                aria_complete: 'Valider la quête',
                aria_reopen: 'Rouvrir la quête',
                aria_edit: 'Modifier la quête',
                aria_delete: 'Supprimer la quête',
                aria_save: 'Enregistrer',
                aria_cancel: 'Annuler',
                toast_added_title: 'QUÊTE DÉPLOYÉE',
                toast_added_body: 'Objectif ajouté aux quêtes actives.',
                toast_done_title: `+${XP_PER_QUEST} XP GAGNÉS`,
                toast_done_body: 'Objectif validé avec succès.',
                toast_levelup_title: 'RANK UP // NIVEAU',
                toast_levelup_body: 'Accréditation opérateur augmentée !',
                toast_badge_title: 'SUCCÈS DÉBLOQUÉ',
                modal_del_title: 'ABANDONNER LA QUÊTE ?',
                modal_del_desc: 'Cette quête sera définitivement supprimée de votre journal.',
                modal_cancel: 'ANNULER',
                modal_confirm: 'SUPPRIMER'
            }
        };

        this.cacheDom();
        this.bindEvents();
        document.documentElement.dataset.theme = 'dark';
        this.applySfxUi();
        this.applyLanguage(this.lang);
        this.render();
        this.runIntroMotion();
    }

    cacheDom() {
        this.operatorHud = document.getElementById('operatorHud');
        this.xpRingProgress = document.getElementById('xpRingProgress');
        this.xpRingLvl = document.getElementById('xpRingLvl');
        this.hudXpText = document.getElementById('hudXpText');
        this.xpBarFill = document.getElementById('xpBarFill');
        this.hudClearedVal = document.getElementById('hudClearedVal');

        this.statPending = document.getElementById('statPending');
        this.statCompleted = document.getElementById('statCompleted');
        this.statTotalXp = document.getElementById('statTotalXp');
        this.statLevel = document.getElementById('statLevel');

        this.questForm = document.getElementById('questForm');
        this.questInput = document.getElementById('questInput');
        this.formError = document.getElementById('formError');

        this.activeCount = document.getElementById('activeCount');
        this.completedCount = document.getElementById('completedCount');
        this.activeList = document.getElementById('activeList');
        this.completedList = document.getElementById('completedList');
        this.activeEmpty = document.getElementById('activeEmpty');
        this.completedEmpty = document.getElementById('completedEmpty');

        this.achievementsCounter = document.getElementById('achievementsCounter');
        this.achievementsGrid = document.getElementById('achievementsGrid');

        this.sfxToggleBtn = document.getElementById('sfxToggleBtn');
        this.langButtons = document.querySelectorAll('.lang-btn');

        this.deleteModal = document.getElementById('deleteModal');
        this.cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
        this.confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
        this.toastStack = document.getElementById('toastStack');
    }

    bindEvents() {
        // Spotlight cursor tracking on all .hud-panel cards
        document.querySelectorAll('.hud-panel').forEach(panel => {
            panel.addEventListener('mousemove', (e) => {
                const rect = panel.getBoundingClientRect();
                panel.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                panel.style.setProperty('--my', `${e.clientY - rect.top}px`);
            });
        });

        this.sfxToggleBtn.addEventListener('click', () => {
            const next = !this.sfx.enabled;
            this.sfx.setEnabled(next);
            saveToStorage(StorageKeys.SFX, next);
            this.applySfxUi();
            if (next) this.sfx.play('click');
        });

        this.langButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.sfx.play('click');
                this.applyLanguage(btn.dataset.lang);
                this.render();
            });
        });

        this.questForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleCreateQuest();
        });

        this.questInput.addEventListener('input', () => {
            this.formError.classList.add('hidden');
        });

        this.cancelDeleteBtn.addEventListener('click', () => this.closeDeleteModal());
        this.confirmDeleteBtn.addEventListener('click', () => this.confirmDelete());
        this.deleteModal.addEventListener('click', (e) => {
            if (e.target === this.deleteModal) this.closeDeleteModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !this.deleteModal.classList.contains('hidden')) {
                this.closeDeleteModal();
            }
        });
    }

    runIntroMotion() {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced || !window.gsap) return;
        window.gsap.from('.hud-panel', {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform'
        });
    }

    applySfxUi() {
        this.sfxToggleBtn.classList.toggle('active', this.sfx.enabled);
        this.sfxToggleBtn.querySelector('.icon-sfx-on').classList.toggle('hidden', !this.sfx.enabled);
        this.sfxToggleBtn.querySelector('.icon-sfx-off').classList.toggle('hidden', this.sfx.enabled);
    }

    applyLanguage(lang) {
        this.lang = lang === 'fr' ? 'fr' : 'en';
        const d = this.dict[this.lang];
        document.documentElement.lang = this.lang;
        document.title = d.page_title;
        saveToStorage(StorageKeys.LANG, this.lang);

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            if (d[key] !== undefined) el.textContent = d[key];
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.dataset.i18nPlaceholder;
            if (d[key] !== undefined) el.placeholder = d[key];
        });

        this.langButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === this.lang);
        });
    }

    formatTimestamp(iso) {
        if (!iso) return '';
        const locale = this.lang === 'fr' ? 'fr-FR' : 'en-US';
        return new Date(iso).toLocaleString(locale, {
            month: 'short',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    handleCreateQuest() {
        const d = this.dict[this.lang];
        const task = this.taskManager.addTask(this.questInput.value);

        if (!task) {
            this.sfx.play('delete');
            this.formError.textContent = d.err_empty;
            this.formError.classList.remove('hidden');
            this.questInput.focus();
            return;
        }

        this.sfx.play('add');
        this.questInput.value = '';
        this.formError.classList.add('hidden');
        this.showToast(d.toast_added_title, d.toast_added_body, 'default');
        this.render();
    }

    handleToggleQuest(id, triggerEl) {
        const d = this.dict[this.lang];
        const rect = triggerEl ? triggerEl.getBoundingClientRect() : null;
        const result = this.taskManager.toggleTask(id);
        if (!result) return;

        if (this.editingId === id) this.editingId = null;

        if (result.shouldReward) {
            const reward = this.gamification.awardQuestCompletion();

            if (rect) {
                this.particles.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, '52, 211, 153', 24);
            }

            if (reward.leveledUp) {
                this.sfx.play('levelup');
                this.particles.burst(window.innerWidth / 2, 100, '168, 85, 247', 40);
                this.operatorHud.classList.remove('rank-up-flash');
                void this.operatorHud.offsetWidth;
                this.operatorHud.classList.add('rank-up-flash');
                this.showToast(`${d.toast_levelup_title} ${reward.newLevel}`, d.toast_levelup_body, 'levelup');
            } else {
                this.sfx.play('complete');
                this.showToast(d.toast_done_title, d.toast_done_body, 'gold');
            }

            if (reward.newlyUnlocked.length > 0) {
                setTimeout(() => this.sfx.play('achievement'), 240);
                reward.newlyUnlocked.forEach(badge => {
                    this.showToast(d.toast_badge_title, `${badge[this.lang].name} — ${badge[this.lang].desc}`, 'gold');
                });
            }
        } else {
            this.sfx.play('click');
        }

        this.render();
    }

    openDeleteModal(id) {
        this.sfx.play('click');
        this.pendingDeleteId = id;
        this.deleteModal.classList.remove('hidden');
        this.confirmDeleteBtn.focus();
    }

    closeDeleteModal() {
        this.pendingDeleteId = null;
        this.deleteModal.classList.add('hidden');
    }

    confirmDelete() {
        if (!this.pendingDeleteId) return;
        this.sfx.play('delete');
        this.taskManager.deleteTask(this.pendingDeleteId);
        if (this.editingId === this.pendingDeleteId) this.editingId = null;
        this.closeDeleteModal();
        this.render();
    }

    startEdit(id) {
        this.sfx.play('click');
        this.editingId = id;
        this.render();
        const input = document.querySelector(`.quest-card[data-id="${id}"] .quest-edit-input`);
        if (input) {
            input.focus();
            input.setSelectionRange(input.value.length, input.value.length);
        }
    }

    saveEdit(id, newValue) {
        if (this.taskManager.editTask(id, newValue)) {
            this.sfx.play('add');
        }
        this.editingId = null;
        this.render();
    }

    cancelEdit() {
        this.sfx.play('click');
        this.editingId = null;
        this.render();
    }

    showToast(title, body, variant = 'default') {
        const toast = document.createElement('div');
        toast.className = `ops-toast${variant === 'gold' ? ' toast-gold' : ''}${variant === 'levelup' ? ' toast-levelup' : ''}`;

        const heading = document.createElement('span');
        heading.className = 'toast-heading';
        heading.textContent = title;

        const msg = document.createElement('span');
        msg.className = 'toast-body';
        msg.textContent = body;

        toast.appendChild(heading);
        toast.appendChild(msg);
        this.toastStack.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3500);
    }

    render() {
        const d = this.dict[this.lang];
        const stats = this.gamification.getStats();
        const pending = this.taskManager.getPending();
        const completed = this.taskManager.getCompleted();

        // Circular XP Ring (r = 17 => circumference ~ 106.81)
        const circumference = 2 * Math.PI * 17;
        const offset = circumference - (stats.percent / 100) * circumference;
        this.xpRingProgress.style.strokeDasharray = `${circumference}`;
        this.xpRingProgress.style.strokeDashoffset = `${offset}`;
        this.xpRingLvl.textContent = stats.level;

        this.hudXpText.textContent = `${stats.xpIntoLevel} / ${stats.xpNeededForLevel} XP`;
        this.xpBarFill.style.width = `${stats.percent}%`;
        this.hudClearedVal.textContent = stats.totalCompleted;

        // Overview Telemetry
        this.statPending.textContent = pending.length;
        this.statCompleted.textContent = completed.length;
        this.statTotalXp.textContent = stats.xp;
        this.statLevel.textContent = `LVL ${stats.level}`;

        // Board Counters
        this.activeCount.textContent = `${pending.length} ${d.pending_unit}`;
        this.completedCount.textContent = `${completed.length} ${d.completed_unit}`;

        this.renderQuestList(this.activeList, this.activeEmpty, pending, d);
        this.renderQuestList(this.completedList, this.completedEmpty, completed, d);
        this.renderAchievements(stats.unlockedBadges);
    }

    renderQuestList(listEl, emptyEl, items, d) {
        listEl.innerHTML = '';
        if (items.length === 0) {
            emptyEl.classList.remove('hidden');
            return;
        }
        emptyEl.classList.add('hidden');

        items.forEach(task => {
            const li = document.createElement('li');
            li.className = `quest-card${task.completed ? ' is-completed' : ''}`;
            li.dataset.id = task.id;

            const checkBtn = document.createElement('button');
            checkBtn.type = 'button';
            checkBtn.className = 'quest-toggle-btn';
            checkBtn.setAttribute('aria-label', task.completed ? d.aria_reopen : d.aria_complete);
            checkBtn.title = task.completed ? d.aria_reopen : d.aria_complete;
            if (task.completed) {
                checkBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
            }
            checkBtn.addEventListener('click', () => this.handleToggleQuest(task.id, checkBtn));

            const bodyDiv = document.createElement('div');
            bodyDiv.className = 'quest-body';

            const isEditing = this.editingId === task.id;
            let editInput = null;

            if (isEditing) {
                editInput = document.createElement('input');
                editInput.type = 'text';
                editInput.className = 'quest-edit-input';
                editInput.value = task.text;
                editInput.maxLength = 160;
                editInput.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        this.saveEdit(task.id, editInput.value);
                    } else if (e.key === 'Escape') {
                        this.cancelEdit();
                    }
                });
                bodyDiv.appendChild(editInput);
            } else {
                const titleSpan = document.createElement('span');
                titleSpan.className = 'quest-title';
                titleSpan.textContent = task.text;
                bodyDiv.appendChild(titleSpan);
            }

            const metaDiv = document.createElement('div');
            metaDiv.className = 'quest-meta';

            const xpSpan = document.createElement('span');
            xpSpan.className = 'xp-chip';
            xpSpan.textContent = `+${XP_PER_QUEST} XP`;
            metaDiv.appendChild(xpSpan);

            const tsSpan = document.createElement('span');
            tsSpan.textContent = task.completed && task.completedAt
                ? `${d.completed_label} ${this.formatTimestamp(task.completedAt)}`
                : `${d.added_label} ${this.formatTimestamp(task.createdAt)}`;
            metaDiv.appendChild(tsSpan);
            bodyDiv.appendChild(metaDiv);

            const actionsDiv = document.createElement('div');
            actionsDiv.className = 'quest-actions';

            if (isEditing) {
                const saveBtn = document.createElement('button');
                saveBtn.type = 'button';
                saveBtn.className = 'q-btn btn-save';
                saveBtn.setAttribute('aria-label', d.aria_save);
                saveBtn.title = d.aria_save;
                saveBtn.innerHTML = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
                saveBtn.addEventListener('click', () => this.saveEdit(task.id, editInput.value));

                const cancelBtn = document.createElement('button');
                cancelBtn.type = 'button';
                cancelBtn.className = 'q-btn';
                cancelBtn.setAttribute('aria-label', d.aria_cancel);
                cancelBtn.title = d.aria_cancel;
                cancelBtn.innerHTML = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
                cancelBtn.addEventListener('click', () => this.cancelEdit());

                actionsDiv.appendChild(saveBtn);
                actionsDiv.appendChild(cancelBtn);
            } else {
                const editBtn = document.createElement('button');
                editBtn.type = 'button';
                editBtn.className = 'q-btn btn-edit';
                editBtn.setAttribute('aria-label', d.aria_edit);
                editBtn.title = d.aria_edit;
                editBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>`;
                editBtn.addEventListener('click', () => this.startEdit(task.id));

                const delBtn = document.createElement('button');
                delBtn.type = 'button';
                delBtn.className = 'q-btn btn-delete';
                delBtn.setAttribute('aria-label', d.aria_delete);
                delBtn.title = d.aria_delete;
                delBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`;
                delBtn.addEventListener('click', () => this.openDeleteModal(task.id));

                actionsDiv.appendChild(editBtn);
                actionsDiv.appendChild(delBtn);
            }

            li.appendChild(checkBtn);
            li.appendChild(bodyDiv);
            li.appendChild(actionsDiv);
            listEl.appendChild(li);
        });
    }

    renderAchievements(unlockedIds) {
        this.achievementsCounter.textContent = `${unlockedIds.length} / ${ACHIEVEMENTS.length}`;
        this.achievementsGrid.innerHTML = '';

        ACHIEVEMENTS.forEach(badge => {
            const isUnlocked = unlockedIds.includes(badge.id);
            const localized = badge[this.lang];

            const card = document.createElement('article');
            card.className = `badge-card${isUnlocked ? ' unlocked' : ''}`;

            const ring = document.createElement('div');
            ring.className = 'badge-icon-ring';
            ring.innerHTML = badge.iconSvg;

            const name = document.createElement('span');
            name.className = 'badge-name';
            name.textContent = localized.name;

            const desc = document.createElement('span');
            desc.className = 'badge-desc';
            desc.textContent = localized.desc;

            card.appendChild(ring);
            card.appendChild(name);
            card.appendChild(desc);
            this.achievementsGrid.appendChild(card);
        });
    }
}

    document.addEventListener('DOMContentLoaded', () => {
        new QuestAdventureApp();
    });
})(window);
