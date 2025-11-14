function generateNumber() {
    const randomNumber = Math.floor(Math.random() * 20) + 1; /* Aqui o "Match.random" irá gerar um número entre 0 e 1.
    Esse número será multiplicado por 20 e o resultado obtido arredondado para baixo pelo "Match.floor"
    que por sua vez vai garantir que o número 21 não seja gerado. Se o número gerado for "0", será somado + 1.  */
    document.getElementById('numberDisplay').textContent = randomNumber;
}
