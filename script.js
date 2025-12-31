const compliments = [
    "You are allowed to take your time.",
    "You are softer than the world, and that’s rare.",
    "You tried today. That counts.",
    "You make things warmer just by being here.",
    "You don’t have to be perfect to be loved."
  ];
  
  function newCompliment() {
    const randomIndex = Math.floor(Math.random() * compliments.length);
    document.getElementById("compliment").innerText =
      compliments[randomIndex];
  }
  