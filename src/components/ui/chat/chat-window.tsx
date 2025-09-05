// src/components/ChatWindow.tsx
'use client';
import React from 'react';
import ChatHeader from './chat-header';
import MessageBubble from './message-bubble-1';
import MessageInput from './message-input';
import MediaGrid from './media-grid'; // For the media section
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Send, Mic, CornerDownLeft, BrainCircuit } from 'lucide-react';
import type { Message } from '@/lib/types';
import { useAppContext } from '@/customize/customize';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/chat/textarea';
//import { contextualAIAssistance } from '@/ai/flows/contextual-ai-assistance';
import { contextualAIAssistance } from '@/ai/flows/test-flow';
import { generateVoiceTone } from '@/ai/flows/generate-voice-tone';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/chat/avatar';

import {
    MdAttachFile,
    MdEmojiEmotions,
    MdKeyboardVoice,
    MdSend,
} from 'react-icons/md';

const ChatWindow = () => {
    // Example messages (you'd fetch these)

    //   const { messages, setMessages, personalityTraits, voiceTone, speakingStyle } = useAppContext();
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: "Hello! I'm Eva. I'm so excited to meet you. What's on your mind?",
            sender: 'eva',
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const { toast } = useToast();

    // const messages = [
    //     {
    //         id: 1,
    //         type: 'voice_call',
    //         status: 'Accepted on another device',
    //         images: [],
    //         remaining: 0,
    //         time: '11:05',
    //     },
    //     {
    //         id: 2,
    //         type: 'text',
    //         sender: 'other',
    //         content: 'Ok',
    //         time: '12:38',
    //         images: [],
    //         remaining: 0,
    //     },
    //     // {
    //     //     id: 3,
    //     //     type: 'media_grid',
    //     //     sender: 'self',
    //     //     images: [
    //     //         'https://via.placeholder.com/150/e0e0e0?text=Image1',
    //     //         'https://via.placeholder.com/150/e0e0e0?text=Image2',
    //     //         'https://via.placeholder.com/150/e0e0e0?text=Image3',
    //     //         'https://via.placeholder.com/150/e0e0e0?text=Image4',
    //     //         'https://via.placeholder.com/150/e0e0e0?text=Image5',
    //     //         'https://via.placeholder.com/150/e0e0e0?text=Image6',
    //     //         // ... more images
    //     //     ],
    //     //     remaining: 10,
    //     //     time: '10:33',
    //     // },
    //     {
    //         id: 4,
    //         type: 'text',
    //         sender: 'self',
    //         content: 'Revision 6 he rha h',
    //         time: '10:33',
    //         images: [],
    //         remaining: 0,
    //     },
    //     {
    //         id: 5,
    //         type: 'text',
    //         sender: 'self',
    //         content: 'Ye ulta bhan diya',
    //         time: '11:06',
    //         images: [],
    //         remaining: 0,
    //         duration: '0:09'
    //     },
    //     // {
    //     //     id: 6,
    //     //     type: 'audio',
    //     //     sender: 'self',
    //     //     duration: '0:09',
    //     //     time: '11:19',
    //     //     images: [],
    //     //     remaining: 0,
    //     // },
    // ];

    const scrollToBottom = () => {
        if (scrollAreaRef.current) {
            const viewport = scrollAreaRef.current.querySelector('div');
            if (viewport) {
                viewport.scrollTop = viewport.scrollHeight;
            }
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);


    const handleSend = async () => {
        if (input.trim() === '' || isLoading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            text: input,
            sender: 'user',
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            // In a real app, you might include more context like personality traits
            const response = await contextualAIAssistance({ query: input });
            //const response = "Hi There"
            const evaMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: response.response,
                sender: 'eva',
                timestamp: new Date(),
            };
            setMessages(prev => [...prev, evaMessage]);
        } catch (error) {
            console.error('Error getting AI response:', error);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Failed to get a response from Eva. Please try again.',
            });
            setMessages(prev => prev.slice(0, -1)); // Remove user message on error
        } finally {
            setIsLoading(false);
        }
    };


    // const handleVoiceChat = async () => {
    //     toast({
    //         title: "Voice Chat",
    //         description: "Simulating voice chat interaction...",
    //     });
    //     setIsLoading(true);
    //     try {
    //         const response = await generateVoiceTone({
    //             query: "Tell me something interesting.",
    //             voiceTone: voiceTone,
    //             speakingStyle: speakingStyle,
    //         });
    //         const evaMessage: Message = {
    //             id: (Date.now() + 1).toString(),
    //             text: `(Voice reply with ${voiceTone} tone): ${response.response}`,
    //             sender: 'eva',
    //             timestamp: new Date(),
    //         };
    //         setMessages(prev => [...prev, evaMessage]);
    //     } catch (error) {
    //         console.error("Error generating voice response:", error);
    //         toast({
    //             variant: "destructive",
    //             title: "Voice Error",
    //             description: "Failed to generate voice response.",
    //         });
    //     } finally {
    //         setIsLoading(false);
    //     }
    // };




    return (
        <div className="flex-grow flex flex-col bg-whatsapp-bg-light">
            {/* Chat Header */}
            <ChatHeader chatName="Shweta Home" />

            {/* Message Area */}
            <div className="flex-grow overflow-y-auto p-4 custom-scrollbar" ref={scrollAreaRef}>
                {/* Replace with your chat background image if needed */}
                {/* { {messages.map((message) => {
                    if (message.type === 'media_grid') {
                        return (
                            <MediaGrid
                                key={message.id}
                                images={message.images}
                                remaining={message.remaining}
                                time={message.time}
                            />
                        );
                    } else if (message.type === 'voice_call') {
                        return (
                            <div
                                key={message.id}
                                className="flex justify-center my-2 text-gray-500 text-sm"
                            >
                                { <div className="bg-gray-200 px-3 py-1 rounded-lg">
                                    Voice call <span className="font-medium">{message.status}</span>
                                </div> }
                            </div>
                        );
                    } else {
                        return (
                            <MessageBubble
                                key={message.id}
                                sender={message.sender as 'self' | 'other'}
                                content={message.content}
                                time={message.time}
                                type={message.type as 'text' | 'audio'}
                                duration={message.type === 'audio' ? message.duration : undefined}
                            />
                        );
                    }
                })} } */}

                {messages.map(message => (
                    <MessageBubble sender={message.sender} text={message.text} timestamp={message.timestamp} id={message.id} />
                ))}

                {isLoading && (
                    <div className="flex items-end gap-2 justify-start">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src="https://picsum.photos/seed/eva/100/100" data-ai-hint="robot avatar" />
                            <AvatarFallback>E</AvatarFallback>
                        </Avatar>
                        <div className="bg-muted rounded-lg px-4 py-3 text-sm rounded-bl-none">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <BrainCircuit className="h-4 w-4 animate-pulse" />
                                <span>Eva is thinking...</span>
                            </div>
                        </div>
                    </div>
                )}

            </div>

            {/* Message Input */}
            < div className="flex items-center p-3 bg-white border-t border-gray-200" >
                <MdEmojiEmotions className="text-2xl text-gray-500 cursor-pointer mx-2" />
                <MdAttachFile className="text-2xl text-gray-500 cursor-pointer mr-2" />
                <Textarea
                    placeholder="Type a message"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                        }
                    }}
                    disabled={isLoading}
                    className="flex-grow py-2 px-4 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
                <MdKeyboardVoice className="text-2xl text-gray-500 cursor-pointer ml-2" />
                <MdSend className="text-2xl text-blue-500 cursor-pointer ml-2" />
            </div>
        </div>
    );
};

export default ChatWindow;