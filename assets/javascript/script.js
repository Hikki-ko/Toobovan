// Récupération des informations de contact de l'API
// const API_URL = 'https://api.openaq.org/v3/';
// import API_KEY from './config.json' with { type: 'json' };

const numberOfQuestions = document.getElementById('numberOfQuestions');
// Affichage nombre de questions
const questionRange = (document.getElementById('questionRange').oninput =
	function () {
		const value = ((this.value - this.min) / (this.max - this.min)) * 100;

		numberOfQuestions.innerHTML = this.value;
	});
