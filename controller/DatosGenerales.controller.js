sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("supplier.portal.controller.DatosGenerales", {

        onInit: function () {},

        _getText: function (sKey) {
            return this.getOwnerComponent().getModel("i18n").getResourceBundle().getText(sKey);
        },

        onValidate: function () {
            var oModel = this.getOwnerComponent().getModel();
            oModel.setProperty("/validationMode", true);

            var oData = oModel.getData();

            var oErrors = {
                companyName: !oData.companyName || oData.companyName.trim() === "",
                taxId: !oData.taxId || !/^\d{3}\.\d{3}\.\d{3}-\d$/.test(oData.taxId),
                streetAddress: !oData.streetAddress || oData.streetAddress.trim() === "",
                city: !oData.city || oData.city.trim() === ""
            };

            oModel.setProperty("/validationErrors", oErrors);

            var bHasErrors = false;
            for (var key in oErrors) {
                if (oErrors[key]) { bHasErrors = true; break; }
            }

            if (bHasErrors) {
                MessageToast.show(this._getText("msgValidationErrors"));
            } else {
                MessageToast.show(this._getText("msgValidationSuccess"));
            }
        },

        onNext: function () {
            this.getOwnerComponent().getRouter().navTo("cargaDocumentos");
        },

        onCancel: function () {
            this.getOwnerComponent().getRouter().navTo("dashboard");
        }
    });
});
