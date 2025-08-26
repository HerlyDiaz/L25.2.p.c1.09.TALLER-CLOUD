export default class Cl_Partcipante {
    _cedula;
    _tipo;
    _edad;
    constructor(cedula, tipo, edad) {
        this._cedula = cedula;
        this._edad = edad;
        this._tipo = tipo;
    }
    set cedula(cedula) {
        this._cedula = cedula;
    }
    get cedula() {
        return this._cedula;
    }
    set tipo(tipo) {
        this._tipo = +tipo;
    }
    get tipo() {
        return this._tipo;
    }
    set edad(edad) {
        this._edad = edad;
    }
    get edad() {
        return this._edad;
    }
    montoPagar() {
        if (this.tipo == 1) {
            return 10;
        }
        else if (this.tipo == 2) {
            return 15;
        }
        else
            return 20;
    }
}
