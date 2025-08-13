import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  let who=['mi hijo Miguel ', 'mi hijo Luis ', 'mi marido ', 'mi perro '];
  let action=['friega ', 'destroza ', 'ordena ', 'limpia '];
  let what=['la cocina ', 'la terraza ', 'la habitacion ', 'los cojines '];
  let when=['cuando le interesa ', 'cuando se aburre ', 'cuando quiere algo ', 'constantemente '];

 let randomWho= who[(Math.floor(Math.random()*4))];
 let randomAction= action[Math.floor(Math.random()*4)];
 let randomWhat= what[Math.floor(Math.random()*4)];
 let randomWhen= when[Math.floor(Math.random()*4)];

 let excuse= randomWho + randomAction + randomWhat + randomWhen

 document.getElementById("excuse").innerText = excuse;

    
  console.log(excuse);
};
