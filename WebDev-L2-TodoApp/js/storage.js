/**
 * storage.js — Safe localStorage persistence with error handling
 */
(function (global) {
    const StorageKeys = {
        TASKS: 'nexus_ops_tasks_v1',
        PROGRESS: 'nexus_ops_progress_v1',
        LANG: 'nexus_ops_lang_v1',
        SFX: 'nexus_ops_sfx_v1'
    };

    function loadFromStorage(key, fallback) {
        try {
            const raw = window.localStorage.getItem(key);
            if (raw === null) return fallback;
            return JSON.parse(raw);
        } catch {
            return fallback;
        }
    }

    function saveToStorage(key, value) {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch {
            return false;
        }
    }

    global.QuestStorage = { StorageKeys, loadFromStorage, saveToStorage };
})(window);
