sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, MessageToast, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("supplier.portal.controller.OrdenesCompra", {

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
            var aItems = oModel.getProperty("/purchaseOrders") || [];
            oModel.setProperty("/poTableInfo",
                this._getText("poShowingCount", [aItems.length, aItems.length])
            );
        },

        onFilterChange: function () {
            this._applyFilters();
        },

        onSearch: function (oEvent) {
            this._sSearchQuery = oEvent.getParameter("newValue");
            this._applyFilters();
        },

        _applyFilters: function () {
            var oTable = this.byId("poTable");
            var oBinding = oTable.getBinding("items");
            var aFilters = [];

            var sStatus = this.byId("filterStatus").getSelectedKey();
            if (sStatus && sStatus !== "all") {
                aFilters.push(new Filter("status", FilterOperator.EQ, sStatus));
            }

            if (this._sSearchQuery) {
                aFilters.push(new Filter({
                    filters: [
                        new Filter("poNumber", FilterOperator.Contains, this._sSearchQuery),
                        new Filter("description", FilterOperator.Contains, this._sSearchQuery)
                    ],
                    and: false
                }));
            }

            oBinding.filter(aFilters);
        },

        onResetFilters: function () {
            this.byId("filterStatus").setSelectedKey("all");
            this._sSearchQuery = "";
            var oTable = this.byId("poTable");
            oTable.getBinding("items").filter([]);
            MessageToast.show(this._getText("poFiltersReset"));
        },

        onPODetail: function (oEvent) {
            var oSource = oEvent.getSource();
            var oContext = oSource.getBindingContext();
            var sPath = oContext.getPath();
            var iIndex = parseInt(sPath.split("/").pop(), 10);

            this.getOwnerComponent().getRouter().navTo("ordenCompraDetalle", {
                poIndex: iIndex
            });
        }
    });
});
