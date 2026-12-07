// Mapeando os Elementos da DOM

/* Elementos que eu preciso mapear: 

A caixa de texto (#caixa-de-texto)
A saída de tempo (#tempo-leitura)
A saída de palavras (#total-palavras)
A saída de caracteres (#total-caracteres)
A lista ordenada de palavras frequentes (#lista-palavras-frequentes)

*/


const textArea = document.querySelector('#caixa-de-texto');
const tempoLeitura = document.querySelector('#tempo-leitura');
const totalDePalavras = document.querySelector('#total-palavras');
const totalDeCaracteres = document.querySelector('#total-caracteres');
const listaDePalavrasFrequentes = document.querySelector('#lista-palavras-frequentes');

// Função do Código (Motor principal do site)

function calcularMetricas() {
    const texto = textArea.value;


    const textoSemEspacos = texto.replace(/\s/g, '');
    const caracteres = textoSemEspacos.length;
    totalDeCaracteres.textContent = caracteres;

    const textoLimpo = texto.trim();
    if (textoLimpo === '') {
        palavras = [];
    } else {
        palavras = textoLimpo.split(/\s+/);


        totalDePalavras.textContent = palavras.length;
    }

    const division = Math.ceil(palavras.length / 200);
    const total = palavras.length;

    if (total === 0) {
        tempoLeitura.textContent = "0 min";
    } else if (total < 200) {
        tempoLeitura.textContent = "Menos de 1 min";
    } else {
        const minutos = Math.ceil(total / 200);
        tempoLeitura.textContent = `${minutos} min`;
    }


    if (palavras.length === 0) {
        listaDePalavrasFrequentes.innerHTML = '<li>Nenhuma palavra-chave analisada</li>';
        return;
    }

    const frequencia = {};

    palavras.forEach(element => {
        // 1. Limpa a palavra atual: minúscula e sem pontuação
        const palavraLimpa = element.toLowerCase().replace(/[.,!?;:]/g, '');

        // 2. Só conta se a palavra não ficou vazia após a limpeza
        if (palavraLimpa) {
            // 3. Incrementa o contador no objeto
            frequencia[palavraLimpa] = (frequencia[palavraLimpa] || 0) + 1;
        }
    });

    const palavrasArray = Object.entries(frequencia);
    palavrasArray.sort((a, b) => b[1] - a[1]);
    const top5 = palavrasArray.slice(0, 5);

    listaDePalavrasFrequentes.innerHTML = '';
    top5.forEach(([palavra, qtd]) => {
        const li = document.createElement('li');
        li.textContent = `${palavra}: ${qtd}x`;
        listaDePalavrasFrequentes.appendChild(li);
    });



};



textArea.addEventListener('input', calcularMetricas);