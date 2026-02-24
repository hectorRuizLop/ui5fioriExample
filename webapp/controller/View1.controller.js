sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
],
function (Controller, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("com.nubexx.hr.exercisesproject.controller.View1", {
        onInit: function () {
            let datosIniciales={
                numero1: 0,
                numero2: 0
            };
            let model= new JSONModel(datosIniciales);
            this.getView().setModel(model, "calc");
            
        },

        /*
        _getNumeros: function(){
            let number1 = this.byId("input1").getValue();
            let number2 = this.byId("input2").getValue();
            return {
                convNumber1: parseFloat(number1),
                convNumber2: parseFloat(number2)
            };
        },
        */

        onSumar: function(){
            let oModel = this.getView().getModel("calc");
            //let valores = this._getNumeros();
            let n1 = parseFloat(oModel.getProperty("/numero1")),
                n2 = parseFloat(oModel.getProperty("/numero2")),
                resultado= n1+n2;
            this._mostrarResultado(resultado); 
        },

        onRestar: function(){
            let oModel = this.getView().getModel("calc"),
                n1 = oModel.getProperty("/numero1"),
                n2 = oModel.getProperty("/numero2"),
                resultado= n1-n2;
            this._mostrarResultado(resultado); 
        },

        onMultiplicar: function(){
            let oModel = this.getView().getModel("calc"),
                n1 = oModel.getProperty("/numero1"),
                n2 = oModel.getProperty("/numero2"),
                resultado= n1*n2;
            this._mostrarResultado(resultado); 
        },

        // Función para obtener el texto del i18n y mostrarlo
        _mostrarResultado: function(fResultado) {
            let oBundle= this.getView().getModel("i18n").getResourceBundle();
            //leemos la clave pasando el resultado para rellenar el 0
            let sMsg =oBundle.getText("msgResultado", [fResultado]);
            MessageToast.show(sMsg);
        }
    });
});