// src/components/MessageInput.tsx
import React from 'react';
import {
    MdAttachFile,
    MdEmojiEmotions,
    MdKeyboardVoice,
    MdSend,
} from 'react-icons/md';

const MessageInput = () => {
    return (
        <div className="flex items-center p-3 bg-white border-t border-gray-200">
            <MdEmojiEmotions className="text-2xl text-gray-500 cursor-pointer mx-2" />
            <MdAttachFile className="text-2xl text-gray-500 cursor-pointer mr-2" />
            <input
                type="text"
                placeholder="Type a message"
                className="flex-grow py-2 px-4 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <MdKeyboardVoice className="text-2xl text-gray-500 cursor-pointer ml-2" />
            <MdSend className="text-2xl text-blue-500 cursor-pointer ml-2" />
        </div>
    );
};

export default MessageInput;