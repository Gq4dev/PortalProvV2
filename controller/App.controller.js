sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("supplier.portal.controller.App", {

        onInit: function () {},

        onToggleSideNav: function () {
            var oToolPage = this.byId("toolPage");
            oToolPage.setSideExpanded(!oToolPage.getSideExpanded());
        },

        onSideNavSelect: function (oEvent) {
            var sKey = oEvent.getParameter("item").getKey();
            var oRouter = this.getOwnerComponent().getRouter();

            switch (sKey) {
                case "dashboard":
                    oRouter.navTo("dashboard");
                    break;
                case "datosGenerales":
                    oRouter.navTo("datosGenerales");
                    break;
                case "cargaDocumentos":
                    oRouter.navTo("cargaDocumentos");
                    break;
                case "datosBancarios":
                    oRouter.navTo("datosBancarios");
                    break;
                case "purchaseOrders":
                    oRouter.navTo("ordenesCompra");
                    break;
                case "invoices":
                    oRouter.navTo("facturas");
                    break;
                default:
                    break;
            }
        },

        onNavTo: function (oEvent) {
            var sRoute = oEvent.getSource().data("route");
            if (sRoute) {
                this.getOwnerComponent().getRouter().navTo(sRoute);
            }
        }
    });
});
