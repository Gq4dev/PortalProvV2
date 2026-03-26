sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("supplier.portal.controller.Facturas", {

        onInit: function () {
            this._updateTableInfo();
        },

        _getText: function (sKey, aArgs) {
            return this.getOwnerComponent().getModel("i18n").getResourceBundle().getText(sKey, aArgs);
        },

        _getModel: function () {
            return this.getOwnerComponent().getModel();
        },

        _updateTableInfo: function () {
            var oModel = this._getModel();
            var aInvoices = oModel.getProperty("/invoices") || [];
            var iTotal = oModel.getProperty("/invTotalCount") || aInvoices.length;
            oModel.setProperty("/invTableInfo",
                this._getText("invShowingCount", [aInvoices.length, iTotal])
            );
        },

        onTabSelect: function (oEvent) {
            var sKey = oEvent.getParameter("key");
            if (sKey === "list") {
                this._updateTableInfo();
            }
        },

        onInvoiceAction: function (oEvent) {
            var oContext = oEvent.getSource().getBindingContext();
            var sInvoice = oContext.getProperty("invoiceNumber");
            var sStatus = oContext.getProperty("status");

            if (sStatus === "Rechazada") {
                MessageBox.information(this._getText("invReviewMsg", [sInvoice]));
            } else {
                MessageToast.show(this._getText("invDetailMsg", [sInvoice]));
            }
        },

        onSubmitInvoice: function () {
            MessageBox.success(this._getText("invSubmitSuccess"));
        },

        onBulkUpload: function () {
            MessageToast.show(this._getText("invBulkUploadMsg"));
        }
    });
});
