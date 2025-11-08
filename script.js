function generateNumber() {
    const randomNumber = Math.floor(Math.random() * 20) + 1;
    document.getElementById('numberDisplay').textContent = randomNumber;
}
