sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("supplier.portal.controller.DatosBancarios", {

        onInit: function () {},

        _getText: function (sKey) {
            return this.getOwnerComponent().getModel("i18n").getResourceBundle().getText(sKey);
        },

        onBrowseFiles: function () {
            MessageToast.show(this._getText("msgBrowseFiles"));
        },

        onSubmit: function () {
            var oModel = this.getOwnerComponent().getModel();
            var oData = oModel.getData();

            if (!oData.bankName || !oData.accountNumber || !oData.swiftCode) {
                MessageBox.warning(this._getText("msgBankRequired"));
            } else {
                MessageBox.success(this._getText("msgBankSuccess"));
            }
        }
    });
});
