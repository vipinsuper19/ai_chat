// src/components/Sidebar.tsx
import React from 'react';
import {
    MdAcUnit,
    MdChat,
    MdGroup,
    MdOutlineArchive,
    MdOutlineBookmarkBorder,
    MdOutlineSettings,
    MdOutlineStarBorder,
    MdOutlineTune,
    MdOutlineLightMode,
    MdOutlineDarkMode,
    MdLogout
} from 'react-icons/md'; // You'd install react-icons
import { FaRegUser } from "react-icons/fa";
import { BiCustomize } from "react-icons/bi";
const Sidebar = () => {
    return (
        <div className="w-36  text-gray-400 flex flex-col items-center py-4 px-2 space-y-6 border-r">
            <div className="w-16 h-16 rounded-full bg-gray-600 flex items-center justify-center text-white font-bold text-sm mb-4">
                Eva
            </div>
            <div className='w-full flex flex-row items-center gap-1 mt-6 text-sm text-primary bg-primary/10 p-2 rounded-lg'>
                <MdChat className="" />
                <span className=''>Chat</span>
            </div>
            <div className='w-full flex flex-row items-center gap-1 text-foreground/70  px-2'>
                <BiCustomize className="" />
                <span className=''>Customize</span>
            </div>
            <div className='w-full flex flex-row items-center gap-1 text-foreground/70  px-2'>
                <FaRegUser className="" />
                <span className=''>Profile</span>
            </div>
            {/* <div className="relative">
                <MdChat className="text-2xl text-blue-500" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    3
                </span>
            </div>
            <MdGroup className="text-2xl hover:text-white cursor-pointer" />
            <MdOutlineStarBorder className="text-2xl hover:text-white cursor-pointer" />
            <MdOutlineArchive className="text-2xl hover:text-white cursor-pointer" />
            <MdOutlineBookmarkBorder className="text-2xl hover:text-white cursor-pointer" /> */}
            <div className="flex-grow"></div> {/* Spacer */}
            <div className='w-full flex flex-row items-center gap-1 text-foreground/70  px-2'>
                <MdOutlineLightMode className="" />
                <span className=''>Light Mode</span>
            </div>
            <div className='w-full flex flex-row items-center gap-1 text-foreground/70  px-2'>
                <MdLogout className="" />
                <span className=''>Sign Out</span>
            </div>
        </div>
    );
};

export default Sidebar;