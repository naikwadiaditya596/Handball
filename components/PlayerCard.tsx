
import React from 'react';
import { Player } from '../types';

interface PlayerCardProps {
    player: Player;
}

const PlayerCard: React.FC<PlayerCardProps> = ({ player }) => {
    return (
        <div className="bg-white rounded-lg shadow-lg text-center overflow-hidden">
            <img className="w-full h-56 object-cover object-center" src={player.photoUrl} alt={player.name} />
            <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900">{player.name}</h3>
                <p className="text-md text-blue-600 font-semibold">{player.position}</p>
                <p className="text-sm text-gray-600 mt-1">{player.team}</p>
            </div>
        </div>
    );
};

export default PlayerCard;
