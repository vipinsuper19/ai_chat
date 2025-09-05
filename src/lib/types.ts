export interface Message {
    id: string;
    text: string;
    sender: 'user' | 'eva';
    timestamp: Date;
}

export interface Appearance {
    hair: string;
    clothes: string;
    accessories: string;
}
