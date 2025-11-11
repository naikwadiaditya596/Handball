
import React from 'react';

// Fix: Create the MediaPage component to resolve routing and module not found errors.
const mediaData = [
    { id: 1, type: 'image', src: 'https://images.unsplash.com/photo-1610016330267-4250277e486c?q=80&w=1974&auto=format&fit=crop', alt: 'A handball player jumping to score a goal' },
    { id: 2, type: 'image', src: 'https://images.unsplash.com/photo-1579292393869-58810a4f509a?q=80&w=2070&auto=format&fit=crop', alt: 'A handball goalkeeper making a save' },
    { id: 3, type: 'image', src: 'https://images.unsplash.com/photo-1541252260730-0412e8e2108e?q=80&w=2070&auto=format&fit=crop', alt: 'A team celebrating a point in a handball match' },
    { id: 4, type: 'image', src: 'https://images.unsplash.com/photo-1587280455079-99a38f955407?q=80&w=2070&auto=format&fit=crop', alt: 'Close-up of a handball' },
    { id: 5, type: 'image', src: 'https://images.unsplash.com/photo-1600965959820-f1a5a72706e2?q=80&w=2070&auto=format&fit=crop', alt: 'Handball players in action during a match' },
    { id: 6, type: 'image', src: 'https://images.unsplash.com/photo-1612871689351-7f7a21746b97?q=80&w=1935&auto=format&fit=crop', alt: 'A player preparing to take a penalty shot' },
];

const MediaPage: React.FC = () => {
    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
                    Media Gallery
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                    Capturing the spirit and action of handball in India.
                </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {mediaData.map(item => (
                    <div key={item.id} className="group relative">
                        <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-200">
                            <img
                                src={item.src}
                                alt={item.alt}
                                className="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity"
                            />
                        </div>
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <p className="text-white text-center p-4 text-lg font-semibold">{item.alt}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MediaPage;