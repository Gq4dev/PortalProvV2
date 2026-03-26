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
                companyName: "Altromondo S.A.",
                vendorId: "10042",
                applicationId: "REG-2025-00042",
                submittedBy: "Guillermo Torres",
                lastModified: "15 Mar, 2025",
                registrationProgress: 25,
                registrationStatus: "Validado",
                expiresIn: "142 d\u00EDas",
                pendingTasks: 12,
                criticalActions: 3,
                validatedDocuments: 45,
                lastUpload: "hace 2 horas",
                taxId: "30-71234567-9",
                industrySegment: "Technology",
                website: "www.altromondo.com",
                legalRepName: "Guillermo Torres",
                idType: "National ID",
                idNumber: "34.567.890",
                streetAddress: "Av. Corrientes 1234, Piso 8, Of. B",
                postalCode: "C1043AAZ",
                city: "Buenos Aires",
                stateRegion: "CABA",
                country: "Colombia",
                bankName: "Banco Galicia",
                accountNumber: "4056789012345",
                accountType: "Checking / Current",
                currency: "USD - US Dollar",
                swiftCode: "GAABORBA",
                w9Form: false,
                taxExemption: false,
                // === \u00D3rdenes de Compra ===
                poTotalActive: "24",
                poTotalAmount: "$347,820.00",
                purchaseOrders: [
                    { poNumber: "PO-2024-88912", description: "Suministros de Oficina Q3", status: "Completada", statusState: "Success", date: "12 Oct, 2024", amount: "$12,450.00", deliveryDate: "25 Oct, 2024" },
                    { poNumber: "PO-2024-88944", description: "Hardware Tecnol\u00F3gico", status: "En Proceso", statusState: "Information", date: "14 Oct, 2024", amount: "$4,120.50", deliveryDate: "30 Oct, 2024" },
                    { poNumber: "PO-2024-88950", description: "Servicios de Consultor\u00EDa", status: "Borrador", statusState: "None", date: "15 Oct, 2024", amount: "$2,800.00", deliveryDate: "---" },
                    { poNumber: "PO-2024-88972", description: "Contrato de Mantenimiento", status: "Vencida", statusState: "Error", date: "28 Sep, 2024", amount: "$8,900.00", deliveryDate: "10 Oct, 2024" },
                    { poNumber: "PO-2024-89001", description: "Mobiliario Corporativo", status: "Completada", statusState: "Success", date: "18 Oct, 2024", amount: "$22,300.00", deliveryDate: "01 Nov, 2024" },
                    { poNumber: "PO-2024-89015", description: "Licencias de Software", status: "En Proceso", statusState: "Information", date: "20 Oct, 2024", amount: "$15,750.00", deliveryDate: "15 Nov, 2024" }
                ],

                // === Facturas ===
                invTotalPendingAmount: "$450,230.00",
                invDueSoonAmount: "$82,100.00",
                invTotalCount: 128,
                invObservations: "",
                invoices: [
                    { invoiceNumber: "F-2023-9081", poRef: "45000231", issueDate: "24 Oct, 2023", amount: "$124,500.00", status: "Pagada", statusState: "Success" },
                    { invoiceNumber: "F-2023-9102", poRef: "45000245", issueDate: "15 Nov, 2023", amount: "$32,000.00", status: "Procesando", statusState: "Information" },
                    { invoiceNumber: "F-2023-9128", poRef: "45000289", issueDate: "02 Dic, 2023", amount: "$18,450.00", status: "Rechazada", statusState: "Error" },
                    { invoiceNumber: "F-2023-9140", poRef: "45000301", issueDate: "05 Dic, 2023", amount: "$275,280.00", status: "Pendiente", statusState: "None" }
                ],
                payments: [
                    { paymentRef: "PAG-2023-4501", invoiceRef: "F-2023-9081", date: "30 Oct, 2023", amount: "$124,500.00", status: "Completado", statusState: "Success" },
                    { paymentRef: "PAG-2023-4420", invoiceRef: "F-2023-8990", date: "15 Sep, 2023", amount: "$45,200.00", status: "Completado", statusState: "Success" },
                    { paymentRef: "PAG-2023-4388", invoiceRef: "F-2023-8875", date: "01 Ago, 2023", amount: "$67,800.00", status: "Completado", statusState: "Success" }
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
