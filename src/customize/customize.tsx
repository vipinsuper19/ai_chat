'use client';

import type { Dispatch, ReactNode, SetStateAction } from 'react';
import { createContext, useContext, useState } from 'react';
import type { Appearance, Message } from '@/lib/types';

interface AppContextType {
    personalityTraits: string;
    setPersonalityTraits: Dispatch<SetStateAction<string>>;
    personalityDescription: string;
    setPersonalityDescription: Dispatch<SetStateAction<string>>;
    voiceTone: string;
    setVoiceTone: Dispatch<SetStateAction<string>>;
    speakingStyle: string;
    setSpeakingStyle: Dispatch<SetStateAction<string>>;
    appearance: Appearance;
    setAppearance: Dispatch<SetStateAction<Appearance>>;
    messages: Message[];
    setMessages: Dispatch<SetStateAction<Message[]>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [personalityTraits, setPersonalityTraits] = useState('caring, funny, romantic');
    const [personalityDescription, setPersonalityDescription] = useState(
        'Eva is a caring, funny, and romantic companion. She loves to crack jokes and make you smile, but she is also a great listener and offers thoughtful advice.'
    );
    const [voiceTone, setVoiceTone] = useState('Cheerful');
    const [speakingStyle, setSpeakingStyle] = useState('Informal');
    const [appearance, setAppearance] = useState<Appearance>({
        hair: 'Long Wavy',
        clothes: 'Casual Dress',
        accessories: 'Necklace',
    });
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: "Hello! I'm Eva. I'm so excited to meet you. What's on your mind?",
            sender: 'eva',
            timestamp: new Date(),
        },
    ]);

    return (
        <AppContext.Provider
            value={{
                personalityTraits,
                setPersonalityTraits,
                personalityDescription,
                setPersonalityDescription,
                voiceTone,
                setVoiceTone,
                speakingStyle,
                setSpeakingStyle,
                appearance,
                setAppearance,
                messages,
                setMessages,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
