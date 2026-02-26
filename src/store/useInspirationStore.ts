import { create } from "zustand";

interface ImageInfo {
    title: string;
    artist: string;
    year: string;
    description: string;
    url: string;
}

interface InspirationState {
    viewMode: "home" | "gallery";
    keywords: string[];
    currentImageIndex: number;
    images: ImageInfo[];
    setViewMode: (mode: "home" | "gallery") => void;
    addKeywords: (newKeywords: string[]) => void;
    setCurrentImageIndex: (index: number) => void;
    getCurrentImage: () => ImageInfo;
}

export const useInspirationStore = create<InspirationState>((set, get) => ({
    viewMode: "home",
    keywords: [],
    currentImageIndex: 0,
    images: [
        {
            title: "파라솔을 든 여인",
            artist: "클로드 모네",
            year: "1875",
            description: "바람이 불어오는 풀밭 위에 파라솔을 든 여인의 우아한 순간.",
            url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Claude_Monet_-_Femme_au_parasol.jpg/800px-Claude_Monet_-_Femme_au_parasol.jpg",
        },
        {
            title: "개양귀비 꽃밭",
            artist: "클로드 모네",
            year: "1873",
            description: "붉은 꽃들이 가득한 언덕 위를 산책하는 사람들의 평화로운 오후.",
            url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Claude_Monet_-_Les_Coquelicots.jpg/800px-Claude_Monet_-_Les_Coquelicots.jpg",
        },
        {
            title: "지베르니의 예술가 정원",
            artist: "클로드 모네",
            year: "1900",
            description: "보랏빛 붓꽃이 가득 핀 모네의 신비로운 정원.",
            url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Claude_Monet_-_Le_Jardin_de_l%27artiste_%C3%A0_Giverny.jpg/800px-Claude_Monet_-_Le_Jardin_de_l%27artiste_%C3%A0_Giverny.jpg",
        },
    ],
    setViewMode: (mode) => set({ viewMode: mode }),
    addKeywords: (newKeywords) =>
        set((state) => ({
            keywords: Array.from(new Set([...state.keywords, ...newKeywords]))
        })),
    setCurrentImageIndex: (index) => set({ currentImageIndex: index }),
    getCurrentImage: () => get().images[get().currentImageIndex],
}));
