import React from 'react';

const circularsData = [
    { id: 1, title: 'Guidelines for Senior State Championship 2025', date: '2025-02-15', link: '#' },
    { id: 2, title: 'Call for Junior National Selection Trials', date: '2025-03-01', link: '#' },
    { id: 3, title: 'Rules and Regulations for Inter-District League 2025', date: '2025-04-10', link: '#' },
    { id: 4, title: 'Anti-Doping Policy Update', date: '2025-01-20', link: '#' },
];

const CircularsPage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-12">Circulars & Notices</h1>
             <div className="bg-white shadow-md rounded-lg overflow-hidden">
                <ul className="divide-y divide-gray-200">
                    {circularsData.map(circular => (
                        <li key={circular.id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
                            <a href={circular.link} target="_blank" rel="noopener noreferrer" className="block">
                                <p className="text-lg font-semibold text-blue-700 hover:underline">{circular.title}</p>
                                <p className="text-sm text-gray-500 mt-1">Published on: {circular.date}</p>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default CircularsPage;
