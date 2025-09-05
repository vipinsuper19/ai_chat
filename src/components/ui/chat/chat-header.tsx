// src/components/ChatHeader.tsx
import React from 'react';
import { MdSearch, MdOutlineMoreVert } from 'react-icons/md';

interface ChatHeaderProps {
    chatName: string;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ chatName }) => {
    return (
        <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200 shadow-sm">
            <div className="flex items-center">
                <img
                    src="https://via.placeholder.com/40/f00" // Example avatar for the active chat
                    alt={chatName}
                    className="w-10 h-10 rounded-full mr-3 object-cover"
                />
                <h3 className="font-semibold text-gray-800">{chatName}</h3>
            </div>
            {/* <div className="flex items-center space-x-4 text-gray-500">
                <MdSearch className="text-2xl cursor-pointer" />
                <MdOutlineMoreVert className="text-2xl cursor-pointer" />
            </div> */}
        </div>
    );
};

export default ChatHeader;