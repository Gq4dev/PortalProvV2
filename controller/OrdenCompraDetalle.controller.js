sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("supplier.portal.controller.OrdenCompraDetalle", {

        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("ordenCompraDetalle").attachPatternMatched(this._onRouteMatched, this);
        },

        _getText: function (sKey, aArgs) {
            return this.getOwnerComponent().getModel("i18n").getResourceBundle().getText(sKey, aArgs);
        },

        _getModel: function () {
            return this.getOwnerComponent().getModel();
        },

        _onRouteMatched: function (oEvent) {
            var sIndex = oEvent.getParameter("arguments").poIndex;
            var iIndex = parseInt(sIndex, 10);
            var oModel = this._getModel();
            var aPOs = oModel.getProperty("/purchaseOrders") || [];

            if (iIndex >= 0 && iIndex < aPOs.length) {
                var oPO = aPOs[iIndex];
                var oDetail = this._buildDetail(oPO);
                oModel.setProperty("/poDetail", oDetail);
            }
        },

        _buildDetail: function (oPO) {
            var aLineItems = this._getLineItemsForPO(oPO.poNumber);
            var fSubtotal = 0;
            aLineItems.forEach(function (item) {
                fSubtotal += item.totalRaw;
            });
            var fTax = Math.round(fSubtotal * 0.19 * 100) / 100;

            return {
                poNumber: oPO.poNumber,
                description: oPO.description,
                status: oPO.status,
                statusState: oPO.statusState,
                date: oPO.date,
                deliveryDate: oPO.deliveryDate,
                amount: oPO.amount,
                itemCount: aLineItems.length + "",
                subtotal: "$" + this._formatNumber(fSubtotal),
                tax: "$" + this._formatNumber(fTax),
                buyer: "Guillermo Torres - Depto. Compras",
                paymentTerms: "Neto 30 d\u00EDas",
                currency: "USD - D\u00F3lar Estadounidense",
                deliveryAddress: "Av. Corrientes 1234, Piso 8, Of. B, Buenos Aires, Argentina",
                notes: "Coordinar entrega con recepci\u00F3n de Altromondo S.A. en horario de 9:00 a 18:00. Requiere orden de ingreso previa.",
                lineItems: aLineItems,
                timeline: this._getTimeline(oPO),
                relatedDocs: this._getRelatedDocs(oPO)
            };
        },

        _formatNumber: function (n) {
            return n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        },

        _getLineItemsForPO: function (sPONumber) {
            var oItems = {
                "PO-2024-88912": [
                    { pos: "10", material: "Papel A4 Resma x500", materialCode: "MAT-001122", quantity: "200 UN", unitPrice: "$12.50", totalPrice: "$2,500.00", totalRaw: 2500, itemStatus: "Entregado", itemStatusState: "Success" },
                    { pos: "20", material: "T\u00F3ner HP LaserJet 85A", materialCode: "MAT-003344", quantity: "50 UN", unitPrice: "$45.00", totalPrice: "$2,250.00", totalRaw: 2250, itemStatus: "Entregado", itemStatusState: "Success" },
                    { pos: "30", material: "Carpetas Archivo x100", materialCode: "MAT-005566", quantity: "30 PK", unitPrice: "$28.00", totalPrice: "$840.00", totalRaw: 840, itemStatus: "Entregado", itemStatusState: "Success" },
                    { pos: "40", material: "Bol\u00EDgrafos Caja x24", materialCode: "MAT-007788", quantity: "100 CJ", unitPrice: "$8.60", totalPrice: "$860.00", totalRaw: 860, itemStatus: "Entregado", itemStatusState: "Success" }
                ],
                "PO-2024-88944": [
                    { pos: "10", material: "Monitor Dell 27\" 4K", materialCode: "HW-010020", quantity: "10 UN", unitPrice: "$289.00", totalPrice: "$2,890.00", totalRaw: 2890, itemStatus: "En tr\u00E1nsito", itemStatusState: "Information" },
                    { pos: "20", material: "Teclado Mec\u00E1nico USB", materialCode: "HW-010035", quantity: "15 UN", unitPrice: "$52.00", totalPrice: "$780.00", totalRaw: 780, itemStatus: "Pendiente", itemStatusState: "None" },
                    { pos: "30", material: "Docking Station USB-C", materialCode: "HW-010048", quantity: "5 UN", unitPrice: "$90.10", totalPrice: "$450.50", totalRaw: 450.50, itemStatus: "Pendiente", itemStatusState: "None" }
                ],
                "PO-2024-88950": [
                    { pos: "10", material: "Consultor\u00EDa SAP - Fase 1", materialCode: "SRV-020010", quantity: "160 HRS", unitPrice: "$12.50", totalPrice: "$2,000.00", totalRaw: 2000, itemStatus: "Borrador", itemStatusState: "None" },
                    { pos: "20", material: "Consultor\u00EDa SAP - Fase 2", materialCode: "SRV-020020", quantity: "80 HRS", unitPrice: "$10.00", totalPrice: "$800.00", totalRaw: 800, itemStatus: "Borrador", itemStatusState: "None" }
                ],
                "PO-2024-88972": [
                    { pos: "10", material: "Mantenimiento HVAC Trimestral", materialCode: "MNT-030010", quantity: "1 SRV", unitPrice: "$4,500.00", totalPrice: "$4,500.00", totalRaw: 4500, itemStatus: "Vencido", itemStatusState: "Error" },
                    { pos: "20", material: "Repuestos Filtros Aire", materialCode: "MNT-030025", quantity: "12 UN", unitPrice: "$120.00", totalPrice: "$1,440.00", totalRaw: 1440, itemStatus: "Vencido", itemStatusState: "Error" },
                    { pos: "30", material: "Inspecci\u00F3n El\u00E9ctrica", materialCode: "MNT-030030", quantity: "1 SRV", unitPrice: "$2,960.00", totalPrice: "$2,960.00", totalRaw: 2960, itemStatus: "Vencido", itemStatusState: "Error" }
                ],
                "PO-2024-89001": [
                    { pos: "10", material: "Escritorio Ejecutivo 180cm", materialCode: "MOB-040010", quantity: "8 UN", unitPrice: "$1,850.00", totalPrice: "$14,800.00", totalRaw: 14800, itemStatus: "Entregado", itemStatusState: "Success" },
                    { pos: "20", material: "Silla Ergon\u00F3mica Premium", materialCode: "MOB-040022", quantity: "15 UN", unitPrice: "$500.00", totalPrice: "$7,500.00", totalRaw: 7500, itemStatus: "Entregado", itemStatusState: "Success" }
                ],
                "PO-2024-89015": [
                    { pos: "10", material: "Microsoft 365 Business (Anual)", materialCode: "SW-050010", quantity: "50 LIC", unitPrice: "$220.00", totalPrice: "$11,000.00", totalRaw: 11000, itemStatus: "Activa", itemStatusState: "Success" },
                    { pos: "20", material: "Adobe Creative Cloud (Anual)", materialCode: "SW-050025", quantity: "10 LIC", unitPrice: "$475.00", totalPrice: "$4,750.00", totalRaw: 4750, itemStatus: "Pendiente", itemStatusState: "None" }
                ]
            };
            return oItems[sPONumber] || [
                { pos: "10", material: "Art\u00EDculo gen\u00E9rico", materialCode: "GEN-000001", quantity: "1 UN", unitPrice: "$100.00", totalPrice: "$100.00", totalRaw: 100, itemStatus: "Pendiente", itemStatusState: "None" }
            ];
        },

        _getTimeline: function (oPO) {
            var aBase = [
                { timelineIcon: "sap-icon://create-form", timelineText: "Orden creada", timelineDate: oPO.date, timelineState: "Information" }
            ];
            if (oPO.status === "Completada") {
                aBase.push(
                    { timelineIcon: "sap-icon://shipping-status", timelineText: "Mercanc\u00EDa enviada", timelineDate: oPO.date, timelineState: "Information" },
                    { timelineIcon: "sap-icon://accept", timelineText: "Entrega confirmada", timelineDate: oPO.deliveryDate, timelineState: "Success" },
                    { timelineIcon: "sap-icon://paid-leave", timelineText: "Factura procesada", timelineDate: oPO.deliveryDate, timelineState: "Success" }
                );
            } else if (oPO.status === "En Proceso") {
                aBase.push(
                    { timelineIcon: "sap-icon://shipping-status", timelineText: "En preparaci\u00F3n de env\u00EDo", timelineDate: "En curso", timelineState: "Information" }
                );
            } else if (oPO.status === "Vencida") {
                aBase.push(
                    { timelineIcon: "sap-icon://warning2", timelineText: "Plazo de entrega vencido", timelineDate: oPO.deliveryDate, timelineState: "Error" }
                );
            }
            return aBase;
        },

        _getRelatedDocs: function (oPO) {
            var aDocs = [
                { docName: "Orden de Compra " + oPO.poNumber, docType: "PDF", docIcon: "sap-icon://pdf-attachment" }
            ];
            if (oPO.status === "Completada") {
                aDocs.push(
                    { docName: "Acta de Entrega", docType: "PDF", docIcon: "sap-icon://pdf-attachment" },
                    { docName: "Factura Asociada", docType: "PDF", docIcon: "sap-icon://sales-order" }
                );
            }
            return aDocs;
        },

        onConfirmReceipt: function () {
            var that = this;
            MessageBox.confirm(this._getText("podConfirmReceiptMsg"), {
                title: this._getText("podBtnConfirmReceipt"),
                onClose: function (oAction) {
                    if (oAction === MessageBox.Action.OK) {
                        MessageToast.show(that._getText("podReceiptConfirmed"));
                    }
                }
            });
        },

        onNavBack: function () {
            this.getOwnerComponent().getRouter().navTo("ordenesCompra");
        }
    });
});
