// src/app/page.tsx
import Sidebar from '@/components/ui/chat/sidebar';
import ChatList from '@/components/ui/chat/chatlist';
import ChatWindow from '@/components/ui/chat/chat-window';

export default function Home() {
    return (
        <div className="flex h-screen overflow-hidden bg-gray-100">
            {/* Left Sidebar */}
            <Sidebar />

            {/* Main Content Area */}
            <div className="flex flex-grow">
                {/* Chat List Column */}
                <ChatList />

                {/* Chat Window Column */}
                <ChatWindow />
            </div>
        </div>
    );
}