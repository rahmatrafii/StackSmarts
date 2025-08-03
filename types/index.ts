export interface SetupType {
    nama: string;
    teknologi: string;
    level: string;
}

export interface SoalType {
    question: string;
    options: string[];
    answer: string;
    explanation: string;
}

export type SoalList = SoalType[];

export interface JawabanType {
    nomor:number;
    jawaban:string;
}
export  type JawabanList = JawabanType[];