// script.js (corrigido)
document.addEventListener('DOMContentLoaded', () => {
  const icons = ['🍎','🍌','🍇','🍉','🍒','🍓','🍍','🥝']; // sem espaços estranhos
  let cardArray = icons.concat(icons);

  const gameBoard = document.getElementById('game-board');
  const restartBtn = document.getElementById('restart');

  // Fisher-Yates shuffle
  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function buildBoard() {
    gameBoard.innerHTML = '';
    shuffle(cardArray);
    cardArray.forEach((icon, index) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.dataset.icon = icon;
      card.dataset.index = index; // opcional para debug
      card.textContent = ''; // inicialmente vazio
      gameBoard.appendChild(card);
    });
  }

  let firstCard = null, secondCard = null;
  let hasFlippedCard = false;
  let lockBoard = false;
  let matches = 0;

  function resetTurn() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
  }

  function handleCardClick(e) {
    const clicked = e.target;
    // garantir que só reaja se for uma carta
    if (!clicked.classList || !clicked.classList.contains('card')) return;
    // não permitir clicar em cartas já viradas ou já combinadas
    if (clicked.classList.contains('flipped') || clicked.classList.contains('matched')) return;
    if (lockBoard) return;

    // virar carta
    clicked.classList.add('flipped');
    clicked.textContent = clicked.dataset.icon;

    if (!hasFlippedCard) {
      hasFlippedCard = true;
      firstCard = clicked;
      return;
    }

    secondCard = clicked;
    hasFlippedCard = false;

    // comparar
    if (firstCard.dataset.icon === secondCard.dataset.icon) {
      firstCard.classList.add('matched');
      secondCard.classList.add('matched');
      matches++;
      resetTurn();
      // opcional: checar fim do jogo
      if (matches === icons.length) {
        setTimeout(() => alert('Parabéns — você encontrou todos os pares!'), 300);
      }
    } else {
      lockBoard = true;
      setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        firstCard.textContent = '';
        secondCard.textContent = '';
        resetTurn();
      }, 800);
    }
  }

  gameBoard.addEventListener('click', handleCardClick);

  restartBtn.addEventListener('click', () => {
    // reinicializa estado
    matches = 0;
    cardArray = icons.concat(icons);
    resetTurn();
    buildBoard();
  });

  // Inicializar
  buildBoard();
});
