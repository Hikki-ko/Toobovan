window.addEventListener('DOMContentLoaded', (event) => {
	const numberOfQuestions = document.getElementById('numberOfQuestions');
	const startGame = document.getElementById('startGame');

	// Affichage nombre de questions
	const questionRange = (document.getElementById('questionRange').oninput =
		function () {
			const value = ((this.value - this.min) / (this.max - this.min)) * 100;

			numberOfQuestions.innerHTML = this.value;
		});

	startGame.addEventListener('click', (event) => {
		window.location.replace('/pages/game.html');
	});

	// Récupérer les messages
	function fetchJSONData() {
		fetch('./messages.json')
			.then((response) => {
				if (!response.ok) {
					throw new Error(`HTTP error! Status: ${response.status}`);
				}
				return response.json();
			})
			.then((data) => console.log(data))
			.catch((error) => console.error('Failed to fetch data:', error));
	}
	fetchJSONData();
});
