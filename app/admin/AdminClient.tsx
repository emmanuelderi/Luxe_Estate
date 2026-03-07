"use client";

import { useState } from "react";
import { Property } from "@/types/property";
import { togglePropertyFeatured } from "@/lib/adminActions";
import Image from "next/image";

interface AdminClientProps {
    featured: Property[];
    other: Property[];
}

export default function AdminClient({ featured, other }: AdminClientProps) {
    const [error, setError] = useState<string | null>(null);
    const [loadingId, setLoadingId] = useState<string | null>(null);
    const [isDraggingOver, setIsDraggingOver] = useState(false);

    const handleToggle = async (propertyId: string, isCurrentlyFeatured: boolean) => {
        setLoadingId(propertyId);
        setError(null);
        try {
            const result = await togglePropertyFeatured(propertyId, isCurrentlyFeatured);
            if (!result.success) {
                setError(result.error || "An error occurred");
            }
        } catch (e: any) {
            setError(e.message || "Failed to update property.");
        }
        setLoadingId(null);
    };

    // Drag and Drop handlers
    const handleDragStart = (e: React.DragEvent<HTMLDivElement>, propertyId: string) => {
        e.dataTransfer.setData("propertyId", propertyId);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault(); // Necessary to allow dropping
        if (featured.length < 3) {
            setIsDraggingOver(true);
        }
    };

    const handleDragLeave = () => {
        setIsDraggingOver(false);
    };

    const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDraggingOver(false);

        const propertyId = e.dataTransfer.getData("propertyId");
        if (!propertyId || featured.length >= 3) return;

        // Ensure we don't try to add a property that's already featured
        const isAlreadyFeatured = featured.some(p => p.id === propertyId);
        if (isAlreadyFeatured) return;

        await handleToggle(propertyId, false); // false = previously not featured
    };

    return (
        <div>
            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-md mb-6 transition-all">
                    {error}
                </div>
            )}

            {/* Featured Properties limit to 3 */}
            <div className="mb-14">
                <h2 className="text-xl font-medium text-nordic-dark mb-4">
                    Featured Collections ({featured.length}/3)
                </h2>

                <div
                    className={`p-6 rounded-xl border-2 border-dashed transition-colors min-h-[16rem] flex flex-col justify-center ${isDraggingOver
                            ? 'border-mosque bg-mosque/5'
                            : featured.length >= 3
                                ? 'border-gray-200 bg-gray-50'
                                : 'border-gray-300 bg-white'
                        }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                >
                    {featured.length === 0 && (
                        <div className="text-center text-nordic-muted">
                            <span className="material-icons text-4xl mb-2 opacity-50">move_to_inbox</span>
                            <p className="text-sm">Drag and drop a property here, or click the button below to feature one.</p>
                        </div>
                    )}

                    {featured.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full">
                            {featured.map((property) => (
                                <div key={property.id} className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm flex flex-col relative group">
                                    <div className="absolute top-2 right-2 bg-mosque text-white text-xs px-2 py-1 rounded-md z-10 shadow-sm font-medium">
                                        Featured
                                    </div>
                                    <div className="relative h-40 w-full bg-gray-100">
                                        <img
                                            src={property.imageUrl}
                                            alt={property.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="p-4 flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="font-medium text-nordic-dark truncate">{property.title}</h3>
                                            <p className="text-sm text-nordic-muted truncate">{property.location}</p>
                                        </div>
                                        <button
                                            onClick={() => handleToggle(property.id, true)}
                                            disabled={loadingId === property.id}
                                            className="mt-4 w-full px-4 py-2 bg-red-50 text-red-600 font-medium text-sm rounded-md hover:bg-red-100 transition-colors disabled:opacity-50"
                                        >
                                            {loadingId === property.id ? "Updating..." : "Remove"}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Other Properties */}
            <div>
                <h2 className="text-xl font-medium text-nordic-dark mb-4">
                    Other Properties
                    <span className="text-sm font-normal text-nordic-muted ml-2">
                        (Drag up to Feature)
                    </span>
                </h2>
                {other.length === 0 && (
                    <p className="text-nordic-muted text-sm italic">No other properties available.</p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                    {other.map((property) => (
                        <div
                            key={property.id}
                            draggable={featured.length < 3 && loadingId !== property.id}
                            onDragStart={(e) => handleDragStart(e, property.id)}
                            className={`border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm flex flex-col transition-all
                                ${featured.length < 3 ? 'hover:shadow-md hover:border-mosque/40 cursor-grab active:cursor-grabbing' : 'opacity-70'}
                            `}
                        >
                            <div className="relative h-32 w-full bg-gray-100 pointer-events-none">
                                <img
                                    src={property.imageUrl}
                                    alt={property.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="p-4 flex-1 flex flex-col justify-between">
                                <div>
                                    <h3 className="font-medium text-nordic-dark truncate text-sm pointer-events-none">{property.title}</h3>
                                </div>
                                <button
                                    onClick={() => handleToggle(property.id, false)}
                                    disabled={loadingId === property.id || featured.length >= 3}
                                    className="mt-4 w-full px-3 py-1.5 bg-mosque text-white font-medium text-sm rounded-md hover:opacity-90 transition-colors disabled:opacity-50"
                                >
                                    {loadingId === property.id ? "Updating..." : "Set as Featured"}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
