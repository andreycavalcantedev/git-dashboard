import { create } from "zustand";

type LanguageStat = {
    language: string;
    count: number;
}

type RepStore = {
    userName: string;
    setUserName: (name: string) => void;

    rep: any[];
    setRep: (rep: any[]) => void;

    languageStats: LanguageStat[];

    chartType: "bar" | "pie";
    setChartType: (type: "bar" | "pie") => void;
}

export const useRepStore = create<RepStore>((set) => ({
    userName: "",
    setUserName: (name) => set({ userName: name }),

    rep: [],
    languageStats: [],

    chartType: "bar",
    setChartType: (type) => set({ chartType: type }),

    setRep: (repos) => {
        set({ rep: repos });

        const stats: Record<string, number> = {};

        repos.forEach((r) => {
            const lang = r.language || "Não definida";
            stats[lang] = (stats[lang] || 0) + 1;
        })

        const statsArray = Object.entries(stats).map(
            ([language, count]) => ({
                language,
                count
            })
        );

        set({ languageStats: statsArray });
    }
}));