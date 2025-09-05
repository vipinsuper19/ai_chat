// src/components/MessageBubble.tsx
import React from 'react';
import { MdDoneAll, MdPlayArrow, MdPause } from 'react-icons/md'; // For read receipts and audio controls

interface MessageBubbleProps {
    sender: 'user' | 'eva';
    text?: string;
    timestamp: Date;
    id: string;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({
    sender,
    text,
    timestamp,
    id,
}) => {
    const isSelf = sender === 'user';
    const bubbleClasses = isSelf
        ? 'bg-green-100 self-end rounded-br-none'
        : 'bg-white self-start rounded-bl-none';

    return (
        <div className={`flex w-full my-1 ${isSelf ? 'justify-end' : 'justify-start'}`}>
            <div
                className={`relative max-w-sm px-3 py-2 rounded-lg shadow-sm ${bubbleClasses}`}
            >
                <p className="text-sm text-gray-800">{text}</p>

                <div
                    className={`text-xs text-gray-500 mt-1 flex items-center ${isSelf ? 'justify-end' : 'justify-start'
                        }`}
                >
                    {timestamp.getTime()}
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