// src/components/ChatListItem.tsx
import React from 'react';
import { MdVolumeOff } from 'react-icons/md';

interface ChatListItemProps {
    chat: {
        id: number;
        name: string;
        lastMessage: string;
        time: string;
        unread: number;
        avatar: string;
        active?: boolean;
        muted?: boolean;
    };
}

const ChatListItem: React.FC<ChatListItemProps> = ({ chat }) => {
    return (
        <div
            className={`flex items-center p-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${chat.active ? 'bg-blue-50' : ''
                }`}
        >
            <img
                src={chat.avatar}
                alt={chat.name}
                className="w-10 h-10 rounded-full mr-3 object-cover"
            />
            <div className="flex-grow">
                <div className="flex justify-between items-center">
                    <p className="font-medium text-gray-800">{chat.name}</p>
                    <span className="text-xs text-gray-500">{chat.time}</span>
                </div>
                <div className="flex justify-between items-center mt-0.5">
                    <p className="text-sm text-gray-600 truncate max-w-[calc(100%-40px)]">
                        {chat.lastMessage}
                    </p>
                    <div className="flex items-center space-x-1">
                        {chat.muted && <MdVolumeOff className="text-gray-400 text-sm" />}
                        {chat.unread > 0 && (
                            <span className="bg-green-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                {chat.unread}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatListItem;