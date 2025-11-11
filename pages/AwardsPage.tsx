import React from 'react';
import { AWARD_WINNING_PLAYERS_DATA } from '../constants';
import { AwardWinningPlayer } from '../types';

const AwardWinnerCard: React.FC<{ player: AwardWinningPlayer }> = ({ player }) => (
     <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col sm:flex-row">
        <img className="sm:w-1/3 h-64 sm:h-auto object-cover" src={player.photoUrl} alt={player.name} />
        <div className="p-6 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-gray-900">{player.name}</h3>
            <p className="text-lg text-blue-600 font-semibold mt-1">{player.award}</p>
            <p className="text-md text-gray-600 mt-4">{player.achievement}</p>
        </div>
    </div>
);


const AwardsPage: React.FC = () => {
    return (
         <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-gray-900">
                    Award Winners
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                   Celebrating the outstanding achievements of our players.
                </p>
            </div>
            <div className="space-y-8">
                 {AWARD_WINNING_PLAYERS_DATA.map(player => (
                    <AwardWinnerCard key={player.id} player={player} />
                ))}
            </div>
        </div>
    );
};

export default AwardsPage;
