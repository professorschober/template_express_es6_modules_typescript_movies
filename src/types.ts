export type Movie = {
    id: number;
    title: string;
    genre: string[];
    actors: string;
    duration: string;
    releaseDate: Date;        // wird beim JSON-Export automatisch zu String
    isAvailable: boolean;
};
