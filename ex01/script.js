let vetorAleatorio = [];

for (let i = 0; i < 7; i++) {

    vetorAleatorio[i] = Math.floor(Math.random() * 100) + 1;
}

// Mostra os valores gerados
alert("Valores gerados aleatoriamente:", vetorAleatorio);