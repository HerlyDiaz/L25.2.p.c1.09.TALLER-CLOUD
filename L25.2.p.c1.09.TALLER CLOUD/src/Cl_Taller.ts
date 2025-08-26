import Cl_Partcipante from "./Cl_Participante.js";

export default class Cl_Taller {
    private mayPart:number = 0;
    private acTotal:number = 0.0;
    private cntTipo1:number = 0;
    private cntTipo2:number = 0;
    private cntTipo3:number = 0;
    private auxTipo:string = "";

    constructor(){}

    procesarParticipante(p:Cl_Partcipante){
        this.acTotal += p.montoPagar();

        if(p.tipo == 1)
            this.cntTipo1++;

        else if(p.tipo == 2)
            this.cntTipo2++;

        else{
            this.cntTipo3++;
        }

        if(this.cntTipo1 > this.mayPart){
            this.mayPart = this.cntTipo1
            this.auxTipo = ("estudiante")
        }

        else if(this.cntTipo2 > this.mayPart){
            this.mayPart = this.cntTipo2
            this.auxTipo = ("profesor")
        }

        else {this.mayPart = this.cntTipo3
        this.auxTipo = ("invitado")
        }
    }

    tipoPartMay():string {
        return this.auxTipo;
    }

    totalRecaudado():number {
        return this.acTotal;
    }

    inpuestoOrg():number {
        return (this.acTotal * 30) / 100;
    }
}