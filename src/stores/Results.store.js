import { action, makeObservable, observable } from 'mobx';

export class ResultsStore {
	results = [];
	themeFilter = null;
	levelFilter = null;

	constructor() {
		makeObservable(this, {
			results: observable,
			themeFilter: observable,
			levelFilter: observable,
			setResults: action,
			setThemeFilter: action,
			setLevelFilter: action
		});
		this.setLevelFilter = this.setLevelFilter.bind(this);
		this.setThemeFilter = this.setThemeFilter.bind(this);
		this.sortResults = this.sortResults.bind(this);
		this.resetFilters = this.resetFilters.bind(this);
		this.loadResults();
	}

	setResults(results) {
		this.results = results;
		localStorage.setItem('results', JSON.stringify(this.results));
	}

	setThemeFilter(theme) {
		this.themeFilter = theme;
	}

	setLevelFilter(level) {
		this.levelFilter = level;
	}

	loadResults() {
		const results = localStorage.getItem('results');
		if (results) this.results = JSON.parse(results);
	}

	addResult(result) {
		const results = [...this.results, result];
		this.setResults(results);
	}

	sortResults() {
		let filteredResults = [...this.results];

		if (this.themeFilter !== null) {
			filteredResults = filteredResults.filter(
				(result) => result.theme === this.themeFilter
			);
		}

		if (this.levelFilter !== null) {
			filteredResults = filteredResults.filter(
				(result) => result.level === this.levelFilter
			);
		}

		filteredResults.sort((a, b) => a.moves - b.moves);

		return filteredResults;
	}

	resetFilters() {
		this.setLevelFilter(null);
		this.setThemeFilter(null);
	}
}

export const resultsStore = new ResultsStore();
