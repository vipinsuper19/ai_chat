// src/components/ChatList.tsx
import React from 'react';
import ChatListItem from './chatlistitem';
import { MdOutlineMoreVert, MdEdit, MdSearch } from 'react-icons/md';

const ChatList = () => {
    // Example chat data (you'd fetch this from an API)
    const chats = [
        {
            id: 1,
            name: 'Active Members only',
            lastMessage: 'Preeti: Happy Onam to all 🎉',
            time: '14:08',
            unread: 84,
            avatar: 'https://via.placeholder.com/30/f0f', // Placeholder image
        },
        {
            id: 2,
            name: 'Charts/Technical Discussions',
            lastMessage: 'Info Ki Kirpa Se Saje Hum. We in grp...',
            time: '14:00',
            unread: 12,
            avatar: 'https://via.placeholder.com/30/0ff',
        },
        {
            id: 3,
            name: 'Celebrate Life! 🎉',
            lastMessage: 'Sunita: https://www.instagram.com/re...',
            time: '12:01',
            unread: 4,
            avatar: 'https://via.placeholder.com/30/ff0',
        },
        {
            id: 4,
            name: 'Shweta Home',
            lastMessage: 'Reacted ❤️ to "Ye ulta bhan diya"',
            time: '11:18',
            unread: 0,
            avatar: 'https://via.placeholder.com/30/f00',
            active: true, // Mark as active for styling
        },
        {
            id: 5,
            name: 'General Discussions (Closed)',
            lastMessage: '~M. Wish you happy teachers day to...',
            time: '10:46',
            unread: 0,
            avatar: 'https://via.placeholder.com/30/0f0',
            muted: true,
        },
        {
            id: 6,
            name: 'Rashmi Nandan St Thomas',
            lastMessage: 'I feel truly blessed and grateful for the...',
            time: '09:14',
            unread: 0,
            avatar: 'https://via.placeholder.com/30/00f',
        },
        {
            id: 7,
            name: 'Jnv yara',
            lastMessage: 'Sachin bharti: https://youtube.com/sh...',
            time: 'Yesterday',
            unread: 0,
            avatar: 'https://via.placeholder.com/30/ccc',
        },
        {
            id: 8,
            name: 'Sonia Sonipat',
            lastMessage: 'Pihuuuuuuu tuuuu',
            time: 'Yesterday',
            unread: 0,
            avatar: 'https://via.placeholder.com/30/eee',
        },
        {
            id: 9,
            name: 'TFAT-Jun',
            lastMessage: '~Mahendra: Missed today\'s session w...',
            time: 'Yesterday',
            unread: 0,
            avatar: 'https://via.placeholder.com/30/abc',
        },
    ];

    return (
        <div className="w-96 bg-white border-r border-gray-200 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold">Chats</h2>
                <div className="flex space-x-4 text-gray-500">
                    <MdEdit className="text-2xl cursor-pointer" />
                    <MdOutlineMoreVert className="text-2xl cursor-pointer" />
                </div>
            </div>

            {/* Search Bar */}
            <div className="p-3 border-b border-gray-200">
                <div className="relative">
                    <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search or start a new chat"
                        className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-300"
                    />
                </div>
            </div>

            {/* Chat List Items */}
            <div className="flex-grow overflow-y-auto">
                {chats.map((chat) => (
                    <ChatListItem key={chat.id} chat={chat} />
                ))}
            </div>
        </div>
    );
};

export default ChatList;