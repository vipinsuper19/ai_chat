// src/components/MediaGrid.tsx
import React from 'react';
import { MdDoneAll } from 'react-icons/md';

interface MediaGridProps {
    images: string[];
    remaining: number;
    time: string;
}

const MediaGrid: React.FC<MediaGridProps> = (
    { images, remaining, time }
) => {
    const visibleImages = images.slice(0, 5); // Show first 5 images in a 2x3 grid (or similar)

    return (
        <div className="self-end my-2 max-w-md w-full">
            <div className="grid grid-cols-3 gap-1 bg-green-100 p-2 rounded-lg rounded-br-none shadow-sm">
                {visibleImages.map((src, index) => (
                    <div key={index} className="relative w-full h-24 overflow-hidden rounded-md">
                        <img src={src} alt={`Media ${index + 1}`} className="w-full h-full object-cover" />
                        {index === visibleImages.length - 1 && remaining > 0 && (
                            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white text-lg font-bold">
                                +{remaining}
                            </div>
                        )}
                    </div>
                ))}
                {/* Ensure at least one placeholder if less than 5 images to fill the grid appearance */}
                {visibleImages.length < 6 && (
                    <>
                        {Array(6 - visibleImages.length).fill(0).map((_, i) => (
                            <div key={`placeholder-${i}`} className="w-full h-24 bg-gray-200 rounded-md"></div>
                        ))}
                    </>
                )}
            </div>
            <div className="text-xs text-gray-500 mt-1 flex items-center justify-end pr-2">
                {time}
                <MdDoneAll className="ml-1 text-blue-400 text-sm" />
            </div>
        </div>
    );
};

export default MediaGrid;