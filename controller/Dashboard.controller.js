sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("supplier.portal.controller.Dashboard", {

        onInit: function () {},

        onNavToProfile: function () {
            this.getOwnerComponent().getRouter().navTo("datosGenerales");
        },

        onNavToDocuments: function () {
            this.getOwnerComponent().getRouter().navTo("cargaDocumentos");
        }
    });
});
