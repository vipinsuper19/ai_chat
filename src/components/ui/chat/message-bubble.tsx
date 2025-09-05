// src/components/MessageBubble.tsx
import React from 'react';
import { MdDoneAll, MdPlayArrow, MdPause } from 'react-icons/md'; // For read receipts and audio controls

interface MessageBubbleProps {
    sender: 'self' | 'other';
    content?: string;
    time: string;
    type: 'text' | 'audio';
    duration?: string; // Only for audio messages
}

const MessageBubble: React.FC<MessageBubbleProps> = ({
    sender,
    content,
    time,
    type,
    duration,
}) => {
    const isSelf = sender === 'self';
    const bubbleClasses = isSelf
        ? 'bg-green-100 self-end rounded-br-none'
        : 'bg-white self-start rounded-bl-none';

    return (
        <div className={`flex w-full my-1 ${isSelf ? 'justify-end' : 'justify-start'}`}>
            <div
                className={`relative max-w-sm px-3 py-2 rounded-lg shadow-sm ${bubbleClasses}`}
            >
                {type === 'text' && (
                    <p className="text-sm text-gray-800">{content}</p>
                )}
                {type === 'audio' && (
                    <div className="flex items-center space-x-2">
                        <button className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500 text-white">
                            <MdPlayArrow className="text-xl" /> {/* Or MdPause */}
                        </button>
                        <div className="relative flex-grow h-1 bg-gray-200 rounded-full">
                            <div className="absolute top-0 left-0 h-full w-1/3 bg-green-500 rounded-full"></div>{' '}
                            {/* Progress */}
                            <div className="absolute top-1/2 -translate-y-1/2 left-[33%] w-3 h-3 bg-green-700 rounded-full"></div>{' '}
                            {/* Playhead */}
                        </div>
                        <span className="text-xs text-gray-600">{duration}</span>
                    </div>
                )}

                <div
                    className={`text-xs text-gray-500 mt-1 flex items-center ${isSelf ? 'justify-end' : 'justify-start'
                        }`}
                >
                    {time}
                    {isSelf && (
                        <MdDoneAll className="ml-1 text-blue-400 text-sm" />
                    )}{' '}
                    {/* Read receipt icon */}
                </div>
            </div>
        </div>
    );
};

export default MessageBubble;