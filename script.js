let firstPage = document.getElementById("firstPage")
let gamePage = document.getElementById("GamePage")
let showCards = document.getElementById("show-cards")
let messageR = document.getElementById("message-result")
let yesNo = document.getElementById("yesNo")
let sum = 0


function startGame() {
    firstPage.style.display = 'none'
    gamePage.style.display = 'block'
    showCards.textContent = "you've got the following cards: "
    let card1 = getRandomCard()
    let card2 = getRandomCard()
    showCards.textContent += card1 + " - " + card2 + " "
    sum = card1 + card2
    verifyResult(sum)
    
}

function getRandomCard() {
    return Math.floor(Math.random() * 10 + 2);
}


function verifyResult(sum) {
    if (sum < 21) {
        messageR.textContent = "SUM : " + sum + "  not bad, want another card?"
        yesNo.style.display = 'block'
    } else if (sum === 21) {
        messageR.textContent = "SUM : " + sum + "   you're the BlackJack"
        yesNo.style.display = 'none'
    } else {
        messageR.textContent = "SUM : " + sum + "   out of the game."
        yesNo.style.display = 'none'
    }
}


function new_card() {
    let newcard = getRandomCard();
    sum += newcard

    showCards.textContent += " - " + newcard
    verifyResult(sum)
}

function wait_untiltheEnd() {
    console.log("wait")
    messageR.textContent = "SUM : " + sum + " Wait to the end for the results of the party"
    yesNo.style.display = 'none'
}