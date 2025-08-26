export default class Cl_Partcipante{
    private _cedula: string;
    private _tipo: number;
    private _edad: number;

    constructor(cedula: string, tipo: number, edad: number){
        this._cedula = cedula;
        this._edad = edad;
        this._tipo = tipo;
    }

    set cedula(cedula:string){
        this._cedula = cedula;
    }

    get cedula(){
        return this._cedula;
    }

    set tipo(tipo:number){
        this._tipo = +tipo;
    }

    get tipo(){
        return this._tipo;
    }

    set edad(edad:number){
        this._edad = edad;
    }

    get edad(){
        return this._edad;
    }

    montoPagar(): number{
        if(this.tipo == 1){
            return 10;
        }

        else if(this.tipo == 2){
            return 15;
        }

        else{ 
            return 20;
        }
    }
}