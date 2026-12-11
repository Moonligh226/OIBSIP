/**
 * tasks.js — Quest State & CRUD Operations
 */
(function (global) {
    const { StorageKeys, loadFromStorage, saveToStorage } = global.QuestStorage;

    class TaskManager {
        constructor() {
            this.tasks = loadFromStorage(StorageKeys.TASKS, []);
        }

        save() {
            saveToStorage(StorageKeys.TASKS, this.tasks);
        }

        getAll() {
            return this.tasks;
        }

        getPending() {
            return this.tasks.filter(task => !task.completed);
        }

        getCompleted() {
            return this.tasks.filter(task => task.completed);
        }

        addTask(rawText) {
            const text = rawText.trim();
            if (!text) return null;

            const newTask = {
                id: `quest_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
                text,
                completed: false,
                rewarded: false,
                createdAt: new Date().toISOString(),
                completedAt: null
            };

            this.tasks.unshift(newTask);
            this.save();
            return newTask;
        }

        editTask(id, rawText) {
            const text = rawText.trim();
            if (!text) return false;
            const task = this.tasks.find(t => t.id === id);
            if (!task) return false;
            task.text = text;
            this.save();
            return true;
        }

        toggleTask(id) {
            const task = this.tasks.find(t => t.id === id);
            if (!task) return null;

            task.completed = !task.completed;
            task.completedAt = task.completed ? new Date().toISOString() : null;

            let shouldReward = false;
            if (task.completed && !task.rewarded) {
                task.rewarded = true;
                shouldReward = true;
            }

            this.save();
            return { task, shouldReward };
        }

        deleteTask(id) {
            const before = this.tasks.length;
            this.tasks = this.tasks.filter(t => t.id !== id);
            if (this.tasks.length !== before) {
                this.save();
                return true;
            }
            return false;
        }
    }

    global.QuestTasks = { TaskManager };
})(window);
