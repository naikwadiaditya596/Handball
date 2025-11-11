import React from 'react';

const units = [
    'Pune District Handball Association',
    'Mumbai City Handball Association',
    'Nagpur District Handball Association',
    'Nashik District Handball Association',
    'Kolhapur District Handball Association',
    'Aurangabad District Handball Association',
    'Thane District Handball Association',
    'Solapur District Handball Association',
];

const AffiliatedUnitsPage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-12">Affiliated Units</h1>
            <div className="bg-white p-8 rounded-lg shadow-md">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                    {units.map(unit => (
                        <li key={unit} className="text-lg text-gray-700 py-2 border-b border-gray-200">{unit}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default AffiliatedUnitsPage;
