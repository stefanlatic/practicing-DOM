const rezultati = [
    'Arsenal - Everton 1:1',
    'Barselona - Athletico Madrid 2:0',
    'Bayern Munich - Borussia 2:3',
    'PSG - Marseille 4:1'
]

let mainSpan = document.querySelector('span');
let index = 0;

let loop = setInterval(display, 2500);

function display() {
    let current = rezultati[index].split("") // razdvoji ga na slova 
    mainSpan.innerHTML = "";
    let loop2 = setInterval(function () {

        if (current.length > 0) {
            mainSpan.innerHTML += current.shift();         //+= sluzi da doda
        } else {
            clearInterval(loop2);
        }
        
    }, 30)
    index++;
        if (index === rezultati.length) {
            index = 0;
        }
}
display()