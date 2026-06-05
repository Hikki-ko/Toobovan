// Récupération des informations de contact de l'API
// const API_URL = 'https://api.openaq.org/v3/';
// import API_KEY from './config.json' with { type: 'json' };

const questionRange = document.getElementById('questionRange').value;
console.log(questionRange);
const numberOfQuestions = document.getElementById('numberOfQuestions');

numberOfQuestions.textContent = questionRange;
