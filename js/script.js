const form = document.getElementById('form');

form.addEventListener('submit', function(event){
    event.preventDefault();

    const height = document.getElementById('height').value;
    const weight = document.getElementById('weight').value;

    const imc = (weight / (height * height)).toFixed(2);
    const min_weight = (18.5 * (height * height)).toFixed(1);
    const max_weight = (25 * (height * height)).toFixed(1);

    const value = document.getElementById('value');
    const suggestion = document.getElementById('suggestion');
    let description = '';

    value.classList.add('attention');
    document.getElementById('infos').classList.remove('hidden');

    if(imc < 18.5)
    {
        description = `Parece que você está abaixo do peso.`
    }
    else if (imc >= 18.5 && imc <= 25)
    {
        description = "Você está com o peso ideal. Parabéns e continue assim!"
        value.classList.remove('attention')
        value.classList.add('normal');
    }
    else if (imc >= 25 && imc <= 30)
    {
        description = `Você está acima do peso. Vale a pena pensar em fazer uma dieta e exercícios. `
    }
    else if (imc >= 30 && imc <= 35)
    {
        description = `Eita. Você está com obesidade moderada. Ainda dá tempo de correr atrás de uma vida mais saudável.`
    }
    else if (imc >= 35 && imc <= 40)
    {
        description = `Minha nossa!! Você está com obesidade severa. Pare urgentemente de comer como se não ouvesse amanhã e seja saudável!`
    }
    else
    {
        description = `Ó não!!!! Esse é um caso de obesidade mórbida. Já assistiu o filme 'A baleia'? É bom assistir e tomar uma providência antes que seja tarde.`
    }

    suggestion.textContent = `De acordo com a sua altura, seu peso ideal é entre ${min_weight}kg e ${max_weight}kg`;
    value.textContent = imc.replace('.', ',')
    document.getElementById('description').textContent = description
});