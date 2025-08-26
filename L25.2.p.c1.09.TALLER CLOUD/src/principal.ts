import Cl_Partcipante from "./Cl_Participante.js";
import Cl_Taller from "./Cl_Taller.js";

const participante1: Cl_Partcipante = new Cl_Partcipante("23111906", 1, 17);
const participante2: Cl_Partcipante = new Cl_Partcipante("14567890", 2, 45);
const participante3: Cl_Partcipante = new Cl_Partcipante("16556788", 3, 25);
const participante4: Cl_Partcipante = new Cl_Partcipante("23456789", 1, 18);


const Taller: Cl_Taller = new Cl_Taller();

Taller.procesarParticipante(participante1);
Taller.procesarParticipante(participante2);
Taller.procesarParticipante(participante3);
Taller.procesarParticipante(participante4);

console.log(`Monto a pagar por el participante con cedula ${participante1.cedula} ${participante1.montoPagar()}`);
console.log(`Monto a pagar por el participante con cedula ${participante2.cedula} ${participante2.montoPagar()}`);
console.log(`Monto a pagar por el participante con cedula ${participante3.cedula} ${participante3.montoPagar()}`);
console.log(`Monto a pagar por el participante con cedula ${participante4.cedula} ${participante4.montoPagar()}`);
console.log(`Tipo de participante más cuantioso es ${Taller.tipoPartMay()}`);
console.log(`Total recabado es ${Taller.totalRecaudado()}`);
console.log(`Impuesto que pagan los organizadores del taller: ${Taller.inpuestoOrg()}`);

let salida: HTMLElement | null = document.getElementById("salida");

if(salida !== null){
    salida.innerHTML = `Monto a pagar por el participante con cedula: ${participante1.cedula} ${participante1.montoPagar()}$<br>
Monto a pagar por el participante con cedula: ${participante2.cedula} ${participante2.montoPagar()}$<br>
Monto a pagar por el participante con cedula: ${participante3.cedula} ${participante3.montoPagar()}$<br>
Monto a pagar por el participante con cedula: ${participante4.cedula} ${participante4.montoPagar()}$<br>
Tipo de participante más cuantioso es: ${Taller.tipoPartMay()}<br>
Total recabado es: ${Taller.totalRecaudado()}$<br>
Impuesto que pagan los organizadores del taller: ${Taller.inpuestoOrg()}$`;
} else console.error("ERROR");