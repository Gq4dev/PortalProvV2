sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel"
], function (UIComponent, JSONModel) {
    "use strict";

    return UIComponent.extend("supplier.portal.Component", {
        metadata: {
            manifest: "json"
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);

            var oSupplierData = {
                companyName: "Acme Corp Services, Ltd.",
                vendorId: "88201",
                applicationId: "REG-2024-00821",
                submittedBy: "Johnathan Doe",
                lastModified: "Oct 24, 2024",
                registrationProgress: 25,
                registrationStatus: "Fully Validated",
                expiresIn: "142 days",
                pendingTasks: 12,
                criticalActions: 3,
                validatedDocuments: 45,
                lastUpload: "2 hours ago",
                taxId: "900.123.456-7",
                industrySegment: "Professional Services",
                website: "www.acmecorp.com",
                legalRepName: "",
                idType: "Passport",
                idNumber: "",
                streetAddress: "123 Industrial Way, Suite 400",
                postalCode: "00000",
                city: "Metropolis",
                stateRegion: "Central",
                country: "United States",
                bankName: "",
                accountNumber: "",
                accountType: "Checking / Current",
                currency: "USD - US Dollar",
                swiftCode: "",
                w9Form: false,
                taxExemption: false,
                purchaseOrders: [
                    { poNumber: "PO-2024-88912", description: "Office Supplies Q3", status: "Completed", statusState: "Success", date: "Oct 12, 2024", amount: "$12,450.00" },
                    { poNumber: "PO-2024-88944", description: "Tech Hardware Refurb", status: "Processing", statusState: "Information", date: "Oct 14, 2024", amount: "$4,120.50" },
                    { poNumber: "PO-2024-88950", description: "Consulting Services", status: "Draft", statusState: "None", date: "Oct 15, 2024", amount: "$2,800.00" },
                    { poNumber: "PO-2024-88972", description: "Maintenance Contract", status: "Overdue", statusState: "Error", date: "Sep 28, 2024", amount: "$8,900.00" }
                ],
                documents: [
                    { name: "Certificado de Constituci\u00F3n", fileTypes: "PDF, JPG o PNG (M\u00E1x 10MB)", status: "Uploaded", statusIcon: "sap-icon://accept", statusState: "Success", fileName: "inc_cert_2024.pdf", icon: "sap-icon://shield" },
                    { name: "Registro Tributario (RUT)", fileTypes: "PDF, JPG o PNG (M\u00E1x 10MB)", status: "Error", statusIcon: "sap-icon://error", statusState: "Error", fileName: "", errorText: "Resoluci\u00F3n insuficiente. Por favor vuelve a escanear.", icon: "sap-icon://receipt" },
                    { name: "Certificado Bancario", fileTypes: "Debe haber sido emitido en los \u00FAltimos 30 d\u00EDas.", status: "Pending", statusIcon: "sap-icon://pending", statusState: "None", fileName: "", icon: "sap-icon://building" },
                    { name: "Documento de Identidad", fileTypes: "C\u00E9dula o Pasaporte del Representante Legal.", status: "Pending", statusIcon: "sap-icon://pending", statusState: "None", fileName: "", icon: "sap-icon://person-placeholder" }
                ],
                validationErrors: {
                    companyName: false,
                    taxId: true,
                    streetAddress: true,
                    city: true
                }
            };

            var oModel = new JSONModel(oSupplierData);
            this.setModel(oModel);
        },

        createContent: function () {
            var oView = sap.ui.view({
                id: this.createId("app"),
                viewName: "supplier.portal.view.App",
                type: "XML"
            });

            oView.loaded().then(function () {
                this.getRouter().initialize();
            }.bind(this));

            return oView;
        }
    });
});
