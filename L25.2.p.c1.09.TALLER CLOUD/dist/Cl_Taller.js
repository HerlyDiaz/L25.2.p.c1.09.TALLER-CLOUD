import Cl_Partcipante from "./Cl_Participante.js";
export default class Cl_Taller {
    mayPart = 0;
    acTotal = 0.0;
    cntTipo1 = 0;
    cntTipo2 = 0;
    cntTipo3 = 0;
    auxTipo = "";
    constructor() { }
    procesarParticipante(p) {
        this.acTotal += p.montoPagar();
        if (p.tipo == 1)
            this.cntTipo1++;
        else if (p.tipo == 2)
            this.cntTipo2++;
        else
            this.cntTipo3++;
        if (this.cntTipo1 > this.mayPart) {
            this.mayPart = this.cntTipo1;
            this.auxTipo = ("estudiante");
        }
        else if (this.cntTipo2 > this.mayPart) {
            this.mayPart = this.cntTipo2;
            this.auxTipo = ("profesor");
        }
        else {
            this.mayPart = this.cntTipo3;
            this.auxTipo = ("invitado");
        }
    }
    tipoPartMay() {
        return this.auxTipo;
    }
    totalRecaudado() {
        return this.acTotal;
    }
    inpuestoOrg() {
        return (this.acTotal * 30) / 100;
    }
}
