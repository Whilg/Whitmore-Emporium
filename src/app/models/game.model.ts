export interface SystemRequirements {
    minimum: string;
    recommended: string;
}

export interface Game {
    id: number;
    title: string;
    price: number;
    description: string;
    imageUrl: string;
    category: string;
    developer: string;
    publisher: string;
    requirements: SystemRequirements;
}