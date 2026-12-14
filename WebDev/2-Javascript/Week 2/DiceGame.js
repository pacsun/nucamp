function rollDice() {
  let goldCoins = 0;
  for (let i = 0; i < 10; i++) {
    let roll = Math.floor(Math.random() * 6) + 1;
    alert("You rolled a " + roll);
    if (roll === 1) {
      alert("You rolled a 1! Game over , no more rolls.");
      break;
    }
    if (roll === 4) {
      if (goldCoins > 0) {
        alert("You rolled a 4! You lose 1 gold coin.");
        goldCoins--;
      }
    } else if (roll < 5) {
      alert("You rolled a " + roll + "! No reward, but you get to roll again.");
    } else if ([5, 6].includes(roll)) {
      goldCoins += roll;
      alert(
        "You rolled a " +
          roll +
          "! You win " +
          roll +
          " gold coins. Total gold coins: " +
          goldCoins,
      );
    }
  }

  alert("You have won " + goldCoins + " gold coins!");
}
