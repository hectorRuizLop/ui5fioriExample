sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("com.nubexx.hr.exercisesproject.controller.View2", {

        onSearch: function () {
            let aFilters = [], 
                sNombre = this.byId("inputNombre").getValue(), 
                sTipo = this.byId("inputTipo").getValue();

            if (sNombre) {
                aFilters.push(new Filter("nombre", FilterOperator.Contains, sNombre));
            }

            if (sTipo) {
                aFilters.push(new Filter("tipo1", FilterOperator.Contains, sTipo));
            }

            const oTable = this.byId("pokemonTable"),
                  oBinding = oTable.getBinding("items");

            oBinding.filter(aFilters);
        },

        onClear: function () {
            this.byId("inputNombre").setValue("");
            this.byId("inputTipo").setValue("");
            
            const oBinding = this.byId("pokemonTable").getBinding("items");
            oBinding.filter([]);
        },

        onNavBack: function () {
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteView1");
        }
    });
});