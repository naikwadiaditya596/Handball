import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_PLAYERS, INTERNATIONAL_PLAYERS_DATA, AWARD_WINNING_PLAYERS_DATA } from '../constants';
import PlayerCard from '../components/PlayerCard';
import Pagination from '../components/Pagination';
import { usePagination } from '../hooks/usePagination';
import { AwardWinningPlayer } from '../types';

const AwardWinnerCard: React.FC<{ player: AwardWinningPlayer }> = ({ player }) => (
    <Link to={`/players/${player.id}`} className="block bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
        <div className="flex flex-col sm:flex-row">
            <img className="sm:w-1/3 h-48 sm:h-auto object-cover" src={player.photoUrl} alt={player.name} />
            <div className="p-6 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-gray-900">{player.name}</h3>
                <p className="text-md text-blue-600 font-semibold mt-1">{player.award}</p>
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">{player.achievement}</p>
            </div>
        </div>
    </Link>
);

const PlayersPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('state');
    const { currentData, currentPage, totalPages, goToPage } = usePagination({
        data: MOCK_PLAYERS,
        itemsPerPage: 6,
    });

    const renderContent = () => {
        switch (activeTab) {
            case 'state':
                return (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {currentData.map(player => (
                                <Link to={`/players/${player.id}`} key={player.id} className="block transform hover:-translate-y-1 transition-transform duration-300">
                                    <PlayerCard player={player} />
                                </Link>
                            ))}
                        </div>
                        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} />
                    </>
                );
            case 'international':
                return (
                    <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
                                    <th scope="col" className="relative px-6 py-3"><span className="sr-only">View</span></th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {INTERNATIONAL_PLAYERS_DATA.map(player => (
                                    <tr key={player.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{player.name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{player.category}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{player.year}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <Link to={`/players/${player.id}`} className="text-blue-600 hover:text-blue-900">View</Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );
            case 'award-winners':
                return (
                    <div className="space-y-8">
                        {AWARD_WINNING_PLAYERS_DATA.map(player => (
                            <AwardWinnerCard key={player.id} player={player} />
                        ))}
                    </div>
                );
            default:
                return null;
        }
    };

    const getTabClass = (tabName: string) => 
        `px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
            activeTab === tabName 
                ? 'bg-blue-600 text-white' 
                : 'text-gray-600 hover:bg-gray-200'
        }`;

    return (
        <div className="bg-gray-50 min-h-[calc(100vh-128px)]">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
                        Our Players
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                       Meet the talented athletes who represent our districts, state, and nation.
                    </p>
                </div>
                
                <div className="mb-8 flex justify-center space-x-2 sm:space-x-4 p-2 bg-gray-100 rounded-lg">
                    <button className={getTabClass('state')} onClick={() => setActiveTab('state')}>State Players</button>
                    <button className={getTabClass('international')} onClick={() => setActiveTab('international')}>International Players</button>
                    <button className={getTabClass('award-winners')} onClick={() => setActiveTab('award-winners')}>Award Winners</button>
                </div>

                <div>
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default PlayersPage;
