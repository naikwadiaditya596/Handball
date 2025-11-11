import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_PLAYERS, INTERNATIONAL_PLAYERS_DATA, AWARD_WINNING_PLAYERS_DATA } from '../constants';
import { Player, InternationalPlayer, AwardWinningPlayer, AnyPlayer } from '../types';

// Type guards to differentiate player types
function isStatePlayer(player: AnyPlayer): player is Player {
    return 'position' in player;
}

function isInternationalPlayer(player: AnyPlayer): player is InternationalPlayer {
    return 'country' in player;
}

function isAwardWinner(player: AnyPlayer): player is AwardWinningPlayer {
    return 'award' in player;
}

const PlayerDetailPage: React.FC = () => {
    const { playerId } = useParams<{ playerId: string }>();

    const allPlayers: AnyPlayer[] = [
        ...MOCK_PLAYERS,
        ...INTERNATIONAL_PLAYERS_DATA,
        ...AWARD_WINNING_PLAYERS_DATA,
    ];

    const player = allPlayers.find(p => p.id === playerId);

    if (!player) {
        return (
            <div className="text-center p-20">
                <h2 className="text-3xl font-bold text-gray-800">Player Not Found</h2>
                <p className="mt-4 text-gray-600">The player you are looking for does not exist.</p>
                <Link to="/players" className="mt-8 inline-block bg-blue-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-700">
                    Back to Players
                </Link>
            </div>
        );
    }
    
    const photoUrl = isAwardWinner(player) || isStatePlayer(player) ? player.photoUrl : `https://picsum.photos/seed/${player.name.replace(' ', '-')}/400/600`;

    return (
        <div className="bg-gray-50 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                 <Link to="/players" className="text-blue-600 hover:text-blue-800 font-medium mb-4 inline-block">
                    &larr; Back to all players
                </Link>
                <div className="bg-white shadow-xl rounded-lg overflow-hidden md:flex">
                    <div className="md:w-1/3">
                        <img className="h-64 w-full object-cover md:h-full" src={photoUrl} alt={player.name} />
                    </div>
                    <div className="p-8 md:w-2/3">
                        <h1 className="text-3xl font-bold text-gray-900">{player.name}</h1>
                        
                        {isStatePlayer(player) && (
                            <>
                                <p className="text-xl text-blue-600 font-semibold mt-2">{player.position}</p>
                                <p className="text-lg text-gray-500">{player.team}</p>
                            </>
                        )}

                        {isInternationalPlayer(player) && (
                            <div className="mt-4 text-lg">
                                <p><span className="font-semibold">Category:</span> {player.category}</p>
                                <p><span className="font-semibold">Represented {player.country} in:</span> {player.year}</p>
                            </div>
                        )}

                        {isAwardWinner(player) && (
                             <div className="mt-4">
                                <p className="text-xl text-amber-600 font-semibold">{player.award}</p>
                                <blockquote className="mt-2 border-l-4 border-gray-200 pl-4">
                                    <p className="text-gray-700 italic">{player.achievement}</p>
                                </blockquote>
                            </div>
                        )}
                        
                        <div className="mt-6 pt-6 border-t border-gray-200">
                             <h2 className="text-xl font-semibold text-gray-800">Biography</h2>
                             <p className="mt-2 text-gray-600">
                                 Detailed biography for {player.name} is not available at the moment. This section will be updated with career highlights, statistics, and personal information soon.
                             </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlayerDetailPage;
