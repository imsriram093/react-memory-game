import { action, makeObservable, observable } from 'mobx';

import { CardState, GameStatus } from '@/models';
import { resultsStore, settingsStore } from '@/stores';

export class GameStore {
	cards = [];
	moves = 0;
	gameStatus = GameStatus.Login;
	selectDisabled = false;
	selectedCard = null;

	constructor() {
		makeObservable(this, {
			cards: observable,
			moves: observable,
			gameStatus: observable,
			selectDisabled: observable,
			setCards: action,
			addMoves: action,
			resetMoves: action,
			setGameStatus: action,
			setSelectDisabled: action
		});
		this.resetGame = this.resetGame.bind(this);
	}

	setCards = (cards) => {
		this.cards = cards;
	};

	addMoves = () => {
		this.moves++;
	};

	resetMoves = () => {
		this.moves = 0;
	};

	setGameStatus = (status) => {
		this.gameStatus = status;
	};

	setSelectDisabled = (disabled) => {
		this.selectDisabled = disabled;
	};

	showCard(card) {
		this.updateCards([card.id], CardState.Active);

		if (this.selectedCard) {
			this.setSelectDisabled(true);
			setTimeout(() => {
				this.checkPair(card);
				this.setSelectDisabled(false);
			}, 2000);
		} else {
			this.selectedCard = card;
		}
	}

	resetGame() {
		this.setGameStatus(GameStatus.InProgress);
		this.resetMoves();
	}

	updateCards(ids, state) {
		const cards = this.cards.map((card) => {
			if (ids.includes(card.id)) {
				return { ...card, state };
			}
			return card;
		});

		this.setCards(cards);
	}

	checkPair(card) {
		if (!this.selectedCard) return;

		const state =
			this.selectedCard.pairId === card.pairId
				? CardState.Done
				: CardState.Initial;

		this.updateCards([card.id, this.selectedCard.id], state);

		if (state === CardState.Done) {
			this.checkFinish();
		}

		this.addMoves();
		this.selectedCard = null;
	}

	checkFinish() {
		const undoneCards = this.cards.filter(
			(card) => card.state !== CardState.Done
		);

		if (!undoneCards.length) {
			this.setGameStatus(GameStatus.Win);
			resultsStore.addResult(this.sendResult());
		}
	}

	sendResult() {
		return {
			id: resultsStore.results.length + 1,
			name: settingsStore.username,
			level: settingsStore.level,
			theme: settingsStore.theme,
			moves: this.moves
		};
	}
}

export const gameStore = new GameStore();
