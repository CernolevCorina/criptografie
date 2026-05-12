function validateKey(key) {
  return /^[a-zA-Z]{7,}$/.test(key);
}

function buildPlayfairMatrix(key) {
  const alphabet = "ABCDEFGHIKLMNOPQRSTUVWXYZ";
  const keyWithoutDuplicates = Array.from(new Set(key.toUpperCase().replace(/[^A-Z]/g, "")));
  const keyAlphabet = Array.from(new Set(keyWithoutDuplicates.join("") + alphabet));

  const matrix = [];

  for (let i = 0; i < 5; i++) {
    matrix.push([]);
    for (let j = 0; j < 5; j++) {
      matrix[i].push(keyAlphabet[i * 5 + j]);
    }
  }

  return matrix;
}

function getRandomChar() {
  const chars = ['Q', 'X', 'Z'];
  const randomIndex = Math.floor(Math.random() * chars.length);
  return chars[randomIndex];
}

function prepareMessage(message) {
  const preparedMessage = message.toUpperCase().replace(/[^A-Z]/g, "").replace(/J/g, "I");
  let digraphs = [];
  let i = 0;

  while (i < preparedMessage.length) {
    if (i === preparedMessage.length - 1 || preparedMessage[i] === preparedMessage[i + 1]) {
      digraphs.push(preparedMessage[i] + getRandomChar());
      i++;
    } else {
      digraphs.push(preparedMessage[i] + preparedMessage[i + 1]);
      i += 2;
    }
  }

  return digraphs;
}

function playfairCipher(key, message, mode) {
  if(mode === 'encrypt'){
    const matrix = buildPlayfairMatrix(key);
    const digraphs = prepareMessage(message);
    let ciphertext = "";

    for (const digraph of digraphs) {
      const [a, b] = digraph;

      let rowA, colA, rowB, colB;
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
          if (matrix[row][col] === a) {
            rowA = row;
            colA = col;
          }
          if (matrix[row][col] === b) {
            rowB = row;
            colB = col;
          }
        }
      }

      if (rowA === rowB) {
        // In acelasi rand
        ciphertext += matrix[rowA][(colA + 1) % 5];
        ciphertext += matrix[rowB][(colB + 1) % 5];
      } else if (colA === colB) {
        // In aceeasi coloana
        ciphertext += matrix[(rowA + 1) % 5][colA];
        ciphertext += matrix[(rowB + 1) % 5][colB];
      } else {
        // Diferite randuri si coloane
        ciphertext += matrix[rowA][colB];
        ciphertext += matrix[rowB][colA];
      }
    }

    return ciphertext;
  } else {
    return playfairDecipher(key, message)
  }

}

function playfairDecipher(key, ciphertext) {
  const matrix = buildPlayfairMatrix(key);
  let plaintext = "";

  for (let i = 0; i < ciphertext.length; i += 2) {
    const [a, b] = [ciphertext[i], ciphertext[i + 1]];

    let rowA, colA, rowB, colB;
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 5; col++) {
        if (matrix[row][col] === a) {
          rowA = row;
          colA = col;
        }
        if (matrix[row][col] === b) {
          rowB = row;
          colB = col;
        }
      }
    }

    if (rowA === rowB) {
      // In acelasi rand
      plaintext += matrix[rowA][(colA + 4) % 5];
      plaintext += matrix[rowB][(colB + 4) % 5];
    } else if (colA === colB) {
      // In aceeasi coloana
      plaintext += matrix[(rowA + 4) % 5][colA];
      plaintext += matrix[(rowB + 4) % 5][colB];
    } else {
      // Diferite randuri si coloane
      plaintext += matrix[rowA][colB];
      plaintext += matrix[rowB][colA];
    }
  }

  return plaintext;
}

document.getElementById('encrypt').addEventListener('click', function () {
  const key = document.getElementById('key').value;
  const message = document.getElementById('message').value;

  if (!validateKey(key)) {
    alert('Cheia trebuie să conțină cel puțin 7 caractere și să fie formata doar din litere a-z sau A-Z.');
    return;
  }

  const encryptedMessage = playfairCipher(key, message, 'encrypt');
  document.getElementById('output').value = encryptedMessage;
});

document.getElementById('decrypt').addEventListener('click', function () {
  const key = document.getElementById('key').value;
  const ciphertext = document.getElementById('message').value;

  if (!validateKey(key)) {
    alert('Cheia trebuie să conțină cel puțin 7 caractere și să fie formata doar din litere a-z sau A-Z.');
    return;
  }

  const decryptedMessage = playfairCipher(key, ciphertext, 'decrypt');
  document.getElementById('output').value = decryptedMessage;
});
