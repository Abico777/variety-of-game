const cardArray = [
    {
        name: "fries",
        img: "images/fries.png",
    },
    {
        name: "cheeseburger",
        img: "images/cheeseburger.png",
    },
    {
        name: "hotdog",
        img: "images/hotdog.png",
    },
    {
        name: "ice-cream",
        img: "images/ice-cream.png",
    },
    {
        name: "milkshake",
        img: "images/milkshake.png",
    },
    {
        name: "pizza",
        img: "images/pizza.png",
    },
    {
        name: "fries",
        img: "images/fries.png",
    },
    {
        name: "cheeseburger",
        img: "images/cheeseburger.png",
    },
    {
        name: "hotdog",
        img: "images/hotdog.png",
    },
    {
        name: "ice-cream",
        img: "images/ice-cream.png",
    },
    {
        name: "milkshake",
        img: "images/milkshake.png",
    },
    {
        name: "pizza",
        img: "images/pizza.png",
    },
];

cardArray.sort(() => 0.5 - Math.random());

const gridDisplay =  document.querySelector('#grid');
let resultDisplay = document.querySelector('#result')
let cardChosen = []
let cardChosenId = []
const cardwon = []


function createBoard() {
    for (let i = 0;i < cardArray.length; i++) {
        const card = document.createElement('img')
        card.setAttribute('src', 'images/blank.png')
        card.setAttribute('date-id', i)
        card.addEventListener('click', flipCard)
        gridDisplay.appendChild(card)
    }
}



createBoard()

function checkMatch() { 
    const cards = document.querySelectorAll('#grid img')
    const optionOneId = cardChosenId[0]
    const optionTwoId = cardChosenId[1]
    console.log(cards)
    console.log('check for Match')
    if (optionOneId == optionTwoId) {
        cards[optionOneId].setAttribute('src', 'images/blank.png')
        cards[optionTwoId].setAttribute('src', 'images/blank.png')
        alert('You have clicked the same image!')
    }
    if (cardChosen[0]== cardChosen[1] ) {
        alert('you found a Match')
        cards[optionOneId].setAttribute("src", "images/white.png");
        cards[optionTwoId].setAttribute("src", "images/white.png");
        cards[optionOneId].removeEventListener("click", flipCard);
        cards[optionTwoId].removeEventListener("click", flipCard);
        cardwon.push(cardChosen)
    } else {
        cards[optionOneId].setAttribute("src", "images/blank.png");
        cards[optionTwoId].setAttribute("src", "images/blank.png");
        alert('Sorry try again!')
    }
    resultDisplay.textContent = cardwon.length;
    cardChosen = [];
    cardChosenId = []

    if (cardwon.length == cardArray.length/2){
        resultDisplay.textContent = ' Congratulations you found then all!'
    }
}

function flipCard() {
    const cardId = this.getAttribute('date-id')
    cardChosen.push(cardArray[cardId].name)
    cardChosenId.push(cardId)
    console.log(cardChosen)
    console.log(cardChosenId)
    this.setAttribute('src', cardArray[cardId].img)
    if ( cardChosen.length ===2) {
            setTimeout(checkMatch, 500)
    }
}