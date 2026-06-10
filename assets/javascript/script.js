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
});
