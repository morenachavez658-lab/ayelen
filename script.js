let currentRound = 1;
let correctChar = null;
let usedIndexes = [];

// Base de datos expandida a 20 personajes con datos no obvios
const characters = [
    { name: "Tanjiro Kamado", clue: "Posee una frente inusualmente dura y un sentido del olfato que le permite detectar emociones. Su meta es revertir una transformación biológica en su única familia sobreviviente." },
    { name: "Giyu Tomioka", clue: "Viste un haori con dos patrones distintos, uno de los cuales pertenecía a su hermana y el otro a un amigo fallecido en la Selección Final. Se cree indigno de su posición actual." },
    { name: "Nezuko Kamado", clue: "A pesar de su naturaleza actual, se niega a consumir carne humana. Visualiza a todos los humanos como si fueran los miembros de su familia perdida para protegerlos." },
    { name: "Zenitsu Agatsuma", clue: "Su cabello cambió de color tras ser alcanzado por un rayo. Posee un oído absoluto, siendo capaz de escuchar el sonido de los latidos del corazón y los pensamientos de los demás." },
    { name: "Muzan Kibutsuji", clue: "Un ser obsesionado con la perfección biológica que ha vivido más de mil años. Teme profundamente a cualquier individuo que porte pendientes de cartas Hanafuda." },
    { name: "Shinobu Kocho", clue: "Debido a su falta de fuerza física para cortar cabezas, utiliza el ingenio químico para eliminar a sus enemigos. Siempre mantiene un tono de voz tranquilo que oculta un odio profundo." },
    { name: "Inosuke Hashibira", clue: "Posee una flexibilidad corporal inhumana que le permite mover sus órganos internos de lugar. Ignora las normas sociales y tiene dificultades para recordar nombres correctamente." },
    { name: "Kyojuro Rengoku", clue: "Un hombre de principios inquebrantables que nunca baja la mirada. Su madre le enseñó que aquellos que nacen fuertes tienen el deber de proteger a los débiles." },
    { name: "Akaza", clue: "Un artista marcial que busca el 'Reino Supremo'. Se niega rotundamente a herir o consumir mujeres, manteniendo un código de honor incluso tras perder su humanidad." },
    { name: "Tengen Uzui", clue: "Un antiguo ejecutor que abandonó las sombras para buscar una vida brillante. Utiliza explosivos en combate y considera que su propia vida vale menos que la de sus tres compañeras." },
    { name: "Mitsuri Kanroji", clue: "Su color de cabello es el resultado de haber comido demasiados mochis de cereza. Busca un compañero que sea capaz de aceptarla tal como es, incluyendo su fuerza descomunal." },
    { name: "Kokushibo", clue: "Posee seis ojos para observar el mundo con una precisión aterradora. Fue impulsado por la envidia hacia su hermano menor, quien era un prodigio natural que él nunca pudo igualar." },
    { name: "Sanemi Shinazugawa", clue: "Su cuerpo está cubierto de cicatrices y posee una sangre especial 'marechi' que marea a los demonios. Trata con extrema dureza a su hermano para mantenerlo alejado del peligro." },
    { name: "Douma", clue: "Un ser incapaz de sentir emociones humanas reales desde su nacimiento. Lidera un culto religioso y cree que devorar a sus seguidoras es una forma de 'salvación' para que vivan dentro de él." },
    { name: "Obanai Iguro", clue: "Tiene heterocromía (ojos de diferente color) y lleva la boca vendada para ocultar una deformidad del pasado. Posee un fuerte sentido del deber y una devoción secreta hacia la Pilar del Amor." },
    { name: "Muichiro Tokito", clue: "Un joven prodigio que suele estar distraído y mirando las nubes debido a una severa amnesia causada por un trauma infantil. Recupera sus recuerdos en medio de una batalla desesperada." },
    { name: "Gyomei Himejima", clue: "A pesar de su imponente y gigantesco físico, es una persona sumamente sensible que llora con facilidad por la compasión que siente hacia los demás. Quedó ciego en su juventud." },
    { name: "Kanao Tsuyuri", clue: "Debido a un trauma de la infancia, le costaba tomar decisiones por sí misma, dependiendo de lanzar una moneda para elegir qué hacer hasta que conoció a Tanjiro." },
    { name: "Gyutaro", clue: "Vivió una infancia miserable en la pobreza extrema debido a su aspecto físico. Comparte su cuerpo y su vida con su hermosa hermana menor, a quien protege con una furia implacable." },
    { name: "Tamayo", clue: "Una doctora con siglos de existencia que logró liberarse del control mental del creador de los demonios. Dedica su vida a investigar una cura química junto a su fiel asistente Yushiro." }
];

function startGame() {
    currentRound = 1;
    usedIndexes = []; // Limpiar historial al empezar nuevo juego
    showScreen('game-screen');
    setupRound();
}

function setupRound() {
    document.getElementById('current-round').innerText = currentRound;
    
    // Elegir un personaje aleatorio que NO se haya usado en rondas anteriores
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * characters.length);
    } while (usedIndexes.includes(randomIndex));
    
    usedIndexes.push(randomIndex);
    correctChar = characters[randomIndex];

    document.getElementById('clue-text').innerText = correctChar.clue;

    // Generar la lista de 5 opciones en total (la correcta + 4 impostores)
    let options = [correctChar.name];
    while(options.length < 5) {
        let rName = characters[Math.floor(Math.random() * characters.length)].name;
        if(!options.includes(rName)) options.push(rName);
    }
    
    // Mezclar las opciones al azar para que la correcta no esté siempre en el mismo botón
    options.sort(() => Math.random() - 0.5);

    // Dibujar los botones dinámicamente
    const container = document.getElementById('options-container');
    container.innerHTML = '';
    options.forEach(name => {
        const btn = document.createElement('button');
        btn.className = 'btn-option';
        btn.innerText = name;
        btn.onclick = () => check(name);
        container.appendChild(btn);
    });
}

function check(selected) {
    if(selected === correctChar.name) {
        if(currentRound < 5) { // Condición cambiada a 5 rondas
            currentRound++;
            setupRound();
        } else {
            showScreen('victory-screen');
        }
    } else {
        showScreen('game-over-screen');
    }
}

function showScreen(id) {
    const ids = ['start-screen', 'game-screen', 'game-over-screen', 'victory-screen'];
    ids.forEach(s => document.getElementById(s).classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
}

function goToHome() { 
    showScreen('start-screen'); 
}

window.onload = () => console.log("Sistema cargado y blindado.");