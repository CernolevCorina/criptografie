const codeCesar = document.getElementById('code-cesar');
const decodeCesar = document.getElementById('decode-cesar');
const codeCezarTwo = document.getElementById('code-cesar-two');
const decodeCezarTwo = document.getElementById('decode-cezar-two-keys');
const alphabet = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];

const validateKeyMessage = (key, message) => {
  if(!key || key<1 || key > 25){
    window.alert('Cheia este obligatorie, trebuie sa fie mai mare ca 1 si mai mica ca 25');
    return false;
  }

  let res = /[a-zA-Z\s]*$/.test(message);
  if(!message || !res){
    window.alert('Mesajul este obligatoriu, trebuie sa contina doar caractere ale alfabetului englez');
    return false;
  }

  return true;
}

const getResult = (message, key, alphabet) => {
  let result = '';

  for(let i in message) {
    if (message[i] !== ' ') {
      const code = (alphabet.indexOf(message[i].toUpperCase()) + key) % alphabet.length
      result += alphabet[code];
    } else {
      result += ' ';
    }
  }

  return result;
}

codeCesar.addEventListener('click', (e) => {
  e.preventDefault();
  const key = Number(document.getElementById('key').value);
  const message = document.getElementById('message').value

  if(validateKeyMessage(key, message)){
    const result = getResult(message, key, alphabet);

    document.getElementById('codeCezar').innerHTML = `Rezultat: ${result}`;
  }
})

decodeCesar.addEventListener('click', (e) => {
  e.preventDefault();
  const message = document.getElementById('decode-message').value

  let res = /[a-zA-Z\s]*$/.test(message);
  if(!message || !res){
    window.alert('Mesajul este obligatoriu, trebuie sa contina doar caractere ale alfabetului englez');
    return;
  }

  for(let j = 1; j<=25; j++){
    let result = '';
    for(let i in message){
      if(message[i] !== ' '){
        const indexOfKey = alphabet.indexOf(message[i].toUpperCase()) - j;
        const code = indexOfKey >= 0 ? indexOfKey % alphabet.length : alphabet.length - (-1*Number(indexOfKey))
        result += alphabet[code];
      }else{
        result += ' ';
      }
    }

    const component = document.createElement('p');
    component.textContent += `${j}. ${result}`;

    document.getElementById('decodeCezar').appendChild(component);
  }
})

codeCezarTwo.addEventListener('click', (e) => {
  e.preventDefault();
  const firstKey = Number(document.getElementById('first-key').value);
  const secondKey = document.getElementById('second-key').value.toUpperCase();
  const message = document.getElementById('message-two-keys').value

  const newAlphabet = Array.from(new Set([...secondKey, ...alphabet]));

  const result = getResult(message, firstKey, newAlphabet);

  document.getElementById('code-cesar-two-result').innerHTML = `Rezultat: ${result}`;
})

decodeCezarTwo.addEventListener('click', (e) => {
  e.preventDefault();
  const secondKey = document.getElementById('second-key-decode').value.toUpperCase();
  const message = document.getElementById('decode-message-two-keys').value

  const newAlphabet = Array.from(new Set([...secondKey, ...alphabet]));

  for(let j = 1; j<=25; j++){
    let result = '';
    for(let i in message){
      if(message[i] !== ' '){
        const indexOfKey = newAlphabet.indexOf(message[i].toUpperCase()) - j;
        const code = indexOfKey >= 0 ? indexOfKey % newAlphabet.length : newAlphabet.length - (-1*Number(indexOfKey))
        result += newAlphabet[code];
      }else{
        result += ' ';
      }
    }

    const component = document.createElement('p');
    component.textContent += `${j}. ${result}`;

    document.getElementById('decode-cezar-two-keys-result').appendChild(component);
  }
})