// buat ganti warna pada page html 
document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('changeColor');
    const body = document.body;

    function getRandomHexColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    button.addEventListener('click', () => {
        const randomColor = getRandomHexColor();
        body.style.backgroundColor = randomColor;
    });
});

// buat hitung panjang text
document.addEventListener('DOMContentLoaded', function() {
    const textArea = document.getElementById('inputText');
    const countButton = document.getElementById('countButton');
    
    countButton.addEventListener('click', function() {
        const text = textArea.value;
        const length = text.length;
        alert(length);
    });
});

// waktu realtime ini
function updateClock() {
    let now = new Date();
    let hours = now.getHours().toString().padStart(2, '0');
    let minutes = now.getMinutes().toString().padStart(2, '0');
    let seconds = now.getSeconds().toString().padStart(2, '0');
    let timeString = `${hours}:${minutes}:${seconds}`;

    document.getElementById('displayClock').textContent = timeString; 
}

setInterval(updateClock, 1000); // supaya update setiap 1 detik
updateClock(); 

// cek ganjil genap pada angka
const inputAngka = document.getElementById('inputNumber');
const tombolCek = document.getElementById('checkNumber');
const hasilTeks = document.getElementById('result');

tombolCek.addEventListener('click', function() {
  const angka = parseInt(inputAngka.value);

  if (isNaN(angka)) {
    hasilTeks.textContent = "masukin angka nya yang benar 😒";
    hasilTeks.style.color = 'red';
    return;
  }

  if (angka % 2 === 0) {
    hasilTeks.textContent = `${angka} adalah bilangan genap.`;
    hasilTeks.style.color = '#333'; 
  } else {
    hasilTeks.textContent = `${angka} adalah bilangan ganjil.`;
    hasilTeks.style.color = '#333'; 
  }
});

// buat input item
const itemInput = document.getElementById('itemInput');
const addItemBtn = document.getElementById('addItemBtn');
const itemList = document.getElementById('itemList');

addItemBtn.addEventListener('click', () => {
    const newItemText = itemInput.value.trim(); 

    if (newItemText !== '') {
        const listItem = document.createElement('li');

        listItem.textContent = newItemText;

        itemList.appendChild(listItem);
    
        itemInput.value = '';
    } else {
        alert('Masukan nama item nya 😌');
    }
});