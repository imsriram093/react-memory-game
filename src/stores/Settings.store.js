import { action, makeObservable, observable } from 'mobx';

import { Theme, Level } from '@/models';

export class SettingsStore {
	theme = null;

	level = null;

	username = '';

	constructor() {
		makeObservable(this, {
			theme: observable,
			level: observable,
			setTheme: action,
			setLevel: action
		});
		this.loadSettings();
	}

	setTheme = (theme) => {
		this.theme = theme;
		localStorage.setItem('theme', theme);
	};

	setLevel = (level) => {
		this.level = level;
		localStorage.setItem('level', `${level}`);
	};

	setUsername = (name) => {
		this.username = name;
	};

	loadSettings() {
		const theme = localStorage.getItem('theme') || Theme.Food;
		const level = localStorage.getItem('level') || Level.One;

		this.setTheme(theme);
		this.setLevel(level);
	}
}

export const settingsStore = new SettingsStore();
