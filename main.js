/*Primero tenemos nuestra lista de canciones*/
const playlist = [ /*una constante de arrays de objetos que seria cada cancion
    que va a contener el titulo y el mp3*/
    { title: 'CALL ME - LNRT', src: 'audio/callme_nrt.mp3' }, /*Este es el elemento 0 del array, es decir que va a empezara a contar desde aca*/
    { title: 'Tellin Me - Simon Doty', src: 'audio/simondoty_tellinme.mp3' },
    { title: 'Track 3', src: 'audio/3.mp3' }
];

/*Metemos nuestros elementos de html aca*/
/*la cancion*/
const audio = document.getElementById('audio');
/*el boton de play*/
const playButton = document.getElementById('playButton');
/*slider de volumen*/
const volumen = document.getElementById('volumen');
/*Un div con la playlist*/
const playListDiv = document.getElementById('playList');
/*El div que tiene el track name*/
const trackNameDiv = document.getElementById('trackName');
/*el slider con la posicion donde va la cancion*/
const statusRange = document.getElementById('status');
/*boton cancion anterior*/
const previousSongBt=document.getElementById("previousSong");
/*boton sig cancion*/
const nextSongBt=document.getElementById("nextSong");

const volbtn=document.getElementById("volbtn");
/*Esta es la variable que va a ser el indice de que cancion esta sonando*/
/*es let por que va a cambiar*/
let currentTrack = 0;

/*Nuestras funciones*/
/*basicamente muestra el nombre de nuestra cancion*/
function playHandler() {
    trackNameDiv.textContent = playlist[currentTrack].title;
}

function volumeHandler() {
    /*decimos que el volumen de nuestro audio, sea igual al valor del slider
    del volumen*/
    /*nosotros pusimos que nuestro slider vaya de 0 a 1
    y justamente el audio.volume acepta entre 0 y 1*/
    audio.volume = volumen.value;
    volumen.style.setProperty('--fill', (volumen.value * 100) + '%');
}
function volumeBtnHandler()
{
    if(audio.volume>0)
    {
        audio.volume=0;
        volumen.value=audio.volume
        volbtn.textContent=" 🔇 ";
        volumen.style.setProperty('--fill', (volumen.value * 100) + '%');
    }
    else{
        volumen.value=0.5;
        audio.volume=volumen.value;
        volbtn.textContent="🔊";
        volumen.style.setProperty('--fill', (volumen.value * 100) + '%');
    }
}

/*para pausar y despausar*/
/*esta funcion la vamos a llamar en el click event de nuestro boton*/
function playActionHandler() {
    /*si el audio esta pausado, que se despause lol, y el botoncito sea de pausar*/
    if (audio.paused) {
        audio.play();
        playButton.textContent = '⏸';
    } else {/*si el audio no esta pausado, que se pause y el botoncito cambie a play*/
        audio.pause();
        playButton.textContent = '▶';
    }
}


function previousSongHandler(){
    /*aca como queremos ir para atrás, nos iriamos a negativo
    aun haciendole el % es negativo, entonces
    si le sumamos la playlist.lenght, es como que le damos la vuelta
    y lo pasamos a su posicion en positiv0*/
    currentTrack = (currentTrack - 1 + playlist.length) % playlist.length;
    audio.src=playlist[currentTrack].src;
    audio.play();
    playButton.textContent = '⏸';
}

/*Lo que sucede cuando termina una canción, es decir que pase a la siguiente*/
/*Lo vamos a llamar en el event de que termine la cancion*/

function endTrackHandler() {
    /*El current track, se le va a sumar uno, pero lo vamos a dividir por el
    largo de la playlist, y nos vamos a quedar  con ese resto
    entonces current track nunca  va a ser mas largo que
    el largo de la playlist*/
    /*por que cuadno llegue a 3 va a ser 3 dividido 3 es 1, pero el resto
    es 0. Entonecs current track va  ser 0 otra vez y empieza desde 0 la plyalist*/
    currentTrack = (currentTrack + 1) % playlist.length;
    /*seteamos que el audio sea el del indice current track*/
    audio.src = playlist[currentTrack].src;
    /*play*/
    audio.play();
    playButton.textContent = '⏸';
}

/*La barra del progreso de la cancion*/
/*lo vamos a llamar el evento timeupdate del audio
es decir, todo el tiempo*/
function timeUpdateHandler() {
    /*le decimos que el valor de nuesto slider sea el currenttime del audio
    dividio la duracion de ese audio*/
    /*por que la barra va de 0 a 1.  Si la cancion durara 200 segs
    y va por el 100, al hacer  100/200 da 0,5 por ej, la mitad*/
    statusRange.value = audio.currentTime / audio.duration;
    statusRange.style.setProperty('--fill', (statusRange.value * 100) + '%'); 
}
/*Cuando movamos nosotros la barra, hace lo inverso, lo transforma de 0 a 1
a los segundos*/
/*lo vamos a llamar en el evento input de nuestro slider*/
function statusHandler() {
    audio.currentTime = statusRange.value * audio.duration;
    statusRange.style.setProperty('--fill', (statusRange.value * 100) + '%'); 
}

/*para clickear una cancion en la lista*/
/*cada vez */
function trackClickHandler(e) {
    const index = Array.from(playListDiv.children).indexOf(e.target);
    currentTrack = index;
    audio.src = playlist[currentTrack].src;
    audio.play();
    playButton.textContent = '⏸';
}

/*Muestra la lista en pantalla*/
/*tiene un parametro que seria para ponerle los objetos del array*/
function paintTracks(track) {
    /*creamos un div, que de momento no tiene nada, vacio y no esta en 
    ningun lado*/
    const trackDiv = document.createElement('div');
    /*lo ponemos una clase al div, asi tambien podemos modificarlo
    en css*/
    trackDiv.className = 'track';
    /*el text va a ser el titulo dla song*/
    trackDiv.textContent = track.title; 
    /*si lo clickeamos se ejectua al clickear la  cancion de la lsita
    y que suene esa*/
    trackDiv.addEventListener('click', trackClickHandler);
    /*metemos el div que creamos que tiene la cancion y la agrega en el div
    que teniamos en html
    de la playlist para que se muestre*/
    playListDiv.appendChild(trackDiv);

    /*esta funcion la vamos a llamar en el for each de nuestro array 
    entonces lo va a aplicar por cada cancion que tengamos, y en el html al
    ejecutarse quedaria asi
    <div id="playList">
        <div class="track">Track 1</div>
        <div class="track">Track 2</div>
        <div class="track">Track 3</div>
    </div>*/
}

/*cuando el audio empezoa a sonar , se muestra el nombre de nuestra cancion*/
audio.addEventListener('play', playHandler);
/*cuando el audio termina de sonar, ejectuasmos el endtrack que
pasa a la siguiente cancion*/
audio.addEventListener('ended', endTrackHandler);
/*durante el timeupdate usamos el timeupdate handler paara que la 
barrita de progreso ee mueva*/
audio.addEventListener('timeupdate', timeUpdateHandler);

/*si tocamos el input del volumen, que cambie el vol de la canncion*/
volumen.addEventListener('input', volumeHandler);
/*que si le damos click a playbutton, se pause o se playee*/
playButton.addEventListener('click', playActionHandler);
/*que si tocamos la barrita del progrreso, la cancion se mueva a ese punto*/
statusRange.addEventListener('input', statusHandler);
previousSongBt.addEventListener("click", previousSongHandler);
nextSongBt.addEventListener("click", endTrackHandler);
volbtn.addEventListener("click",volumeBtnHandler);

/*para cada cancion de nuestro array va a ejercutar el paint tracks
es decir que lo va a dibujar ahi en la lista*/
/*el for each solo al llamar a paint tracks pasa como parametro los objetos 
del array*/
/*Acá la estamos referenciandoooo!!!! NO la estamos
invocando , por eso no le pasamos ningun parametro
se esta invocando cuando le opnemos parentesis
si no tiene parentesis se esta referenciadn*/
playlist.forEach(paintTracks);