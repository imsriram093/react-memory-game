import React from 'react';

import { GameCard } from '@/components';

import './GameGrid.scss';

export const GameGrid = ({ level, cards, onCardClick }) => {
	const gridClass = `game-grid grid-${level}`;

	const cardClickHandler = (card) => {
		onCardClick(card);
	};

	return (
		<div className={gridClass}>
			{cards.map((card) => {
				return (
					<GameCard
						card={card}
						key={card.id}
						onClick={cardClickHandler}
					/>
				);
			})}
		</div>
	);
};
