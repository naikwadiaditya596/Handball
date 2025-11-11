import React from 'react';

const resultsData = [
    { id: 1, tournament: 'Senior State Championship 2024 - Men', winner: 'Pune Panthers', runnerUp: 'Mumbai Masters' },
    { id: 2, tournament: 'Senior State Championship 2024 - Women', winner: 'Nagpur Ninjas', runnerUp: 'Nashik Queens' },
    { id: 3, tournament: 'Inter-District League 2024', winner: 'Kolhapur Kings', runnerUp: 'Pune Panthers' },
];

const ResultsPage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-12">Tournament Results</h1>
             <div className="space-y-8">
                {resultsData.map(result => (
                     <div key={result.id} className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-xl font-bold text-gray-800">{result.tournament}</h2>
                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm font-semibold text-green-600">Winner</p>
                                <p className="text-lg text-gray-900">{result.winner}</p>
                            </div>
                             <div>
                                <p className="text-sm font-semibold text-red-600">Runner-up</p>
                                <p className="text-lg text-gray-900">{result.runnerUp}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ResultsPage;
