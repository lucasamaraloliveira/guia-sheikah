import { Quest, GameItem, Shrine, KorokSeed, Memory, UserStats } from '../types';

const STORAGE_KEY = 'sheikah_guide_data';

export interface AppData {
    quests: Quest[];
    items: GameItem[];
    shrines: Shrine[];
    koroks: KorokSeed[];
    memories: Memory[];
}

export const persistenceService = {
    saveData: (data: Partial<AppData>) => {
        const current = persistenceService.loadData({ quests: [], items: [], shrines: [], koroks: [], memories: [] });
        const updated = { ...current, ...data };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    },

    loadData: (initialData: AppData): AppData => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return initialData;

        try {
            const parsed = JSON.parse(saved);
            return {
                quests: parsed.quests || initialData.quests,
                items: parsed.items || initialData.items,
                shrines: parsed.shrines || initialData.shrines,
                koroks: (parsed.koroks && parsed.koroks.length > 0) ? parsed.koroks : initialData.koroks,
                memories: parsed.memories || initialData.memories,
            };
        } catch (e) {
            console.error("Failed to load data from localStorage", e);
            return initialData;
        }
    },

    calculateStats: (data: AppData, totalKoroks: number, totalSets: number): UserStats => {
        const questsCompleted = data.quests.filter(q => q.completed).length;
        const shrinesCompleted = data.shrines.filter(s => s.completed).length;
        const koroksCollected = data.koroks.filter(k => k.collected).length;
        const memoriesFound = data.memories.filter(m => m.found).length;

        const armorSetsCompleted = 0;

        const totalWeights = data.quests.length + data.shrines.length + totalKoroks + data.memories.length;
        const completedWeights = questsCompleted + shrinesCompleted + koroksCollected + memoriesFound;
        const totalCompletion = totalWeights > 0 ? (completedWeights / totalWeights) * 100 : 0;

        return {
            questsCompleted,
            shrinesCompleted,
            koroksCollected,
            armorSetsCompleted,
            totalCompletion
        };
    }
};
