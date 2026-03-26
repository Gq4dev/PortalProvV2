sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/VBox",
    "sap/m/Text",
    "sap/m/Label",
    "sap/ui/unified/FileUploader"
], function (Controller, MessageToast, MessageBox, Dialog, Button, VBox, Text, Label, FileUploader) {
    "use strict";

    var MAX_FILE_SIZE_MB = 10;
    var ALLOWED_TYPES = "pdf,jpg,jpeg,png";

    return Controller.extend("supplier.portal.controller.CargaDocumentos", {

        onInit: function () {
            this._updateProgress();
        },

        _getText: function (sKey, aArgs) {
            return this.getOwnerComponent().getModel("i18n").getResourceBundle().getText(sKey, aArgs);
        },

        _getModel: function () {
            return this.getOwnerComponent().getModel();
        },

        /**
         * Recalculates upload progress based on uploaded document count
         */
        _updateProgress: function () {
            var oModel = this._getModel();
            var aDocs = oModel.getProperty("/documents") || [];
            var iUploaded = aDocs.filter(function (d) { return d.status === "Uploaded"; }).length;
            var iTotal = aDocs.length;
            var iPercent = iTotal > 0 ? Math.round((iUploaded / iTotal) * 100) : 0;

            oModel.setProperty("/uploadProgress", iPercent);
            oModel.setProperty("/uploadSummary", iUploaded + " " + this._getText("uploadOf") + " " + iTotal + " " + this._getText("uploadVerified"));
        },

        /**
         * Opens the upload dialog for the selected document
         */
        onUploadDocument: function (oEvent) {
            var oSource = oEvent.getSource();
            var oContext = oSource.getBindingContext();
            var sPath = oContext.getPath();
            var sDocName = oContext.getProperty("name");

            this._sCurrentDocPath = sPath;
            this._openUploadDialog(sDocName);
        },

        _openUploadDialog: function (sDocName) {
            var that = this;

            if (this._oFileUploader) {
                this._oFileUploader.destroy();
            }

            this._oFileUploader = new FileUploader({
                name: "fileUploader",
                fileType: ALLOWED_TYPES,
                maximumFileSize: MAX_FILE_SIZE_MB,
                buttonText: this._getText("browseFiles"),
                placeholder: this._getText("uploadPlaceholder"),
                width: "100%",
                style: "Emphasized",
                fileSizeExceed: function (oEvt) {
                    MessageBox.error(that._getText("msgFileTooLarge", [MAX_FILE_SIZE_MB]));
                },
                typeMissmatch: function (oEvt) {
                    MessageBox.error(that._getText("msgInvalidType", [ALLOWED_TYPES.toUpperCase().replace(/,/g, ", ")]));
                }
            });

            if (this._oUploadDialog) {
                this._oUploadDialog.destroy();
            }

            this._oUploadDialog = new Dialog({
                title: this._getText("uploadDialogTitle"),
                contentWidth: "450px",
                type: "Message",
                content: [
                    new VBox({
                        class: "sapUiSmallMargin",
                        items: [
                            new Label({ text: sDocName, design: "Bold", class: "sapUiSmallMarginBottom" }),
                            new Text({
                                text: this._getText("uploadDialogDesc"),
                                class: "sapUiTinyMarginBottom"
                            }),
                            this._oFileUploader
                        ]
                    })
                ],
                beginButton: new Button({
                    text: this._getText("upload"),
                    type: "Emphasized",
                    press: function () {
                        that._handleUploadConfirm();
                    }
                }),
                endButton: new Button({
                    text: this._getText("cancel"),
                    press: function () {
                        that._oUploadDialog.close();
                    }
                }),
                afterClose: function () {
                    that._oUploadDialog.destroy();
                    that._oUploadDialog = null;
                }
            });

            this._oUploadDialog.open();
        },

        /**
         * Handles the confirm action from the upload dialog
         */
        _handleUploadConfirm: function () {
            var oDomRef = this._oFileUploader.getFocusDomRef();
            var oFiles = oDomRef ? oDomRef.files : null;

            if (!oFiles || oFiles.length === 0) {
                MessageToast.show(this._getText("msgNoFileSelected"));
                return;
            }

            var oFile = oFiles[0];
            var that = this;

            // Validate size (double check)
            if (oFile.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
                MessageBox.error(this._getText("msgFileTooLarge", [MAX_FILE_SIZE_MB]));
                return;
            }

            // Read file as base64 for local storage
            var oReader = new FileReader();
            oReader.onload = function (oEvt) {
                var sBase64 = oEvt.target.result;
                that._completeUpload(oFile.name, oFile.size, oFile.type, sBase64);
            };
            oReader.onerror = function () {
                MessageBox.error(that._getText("msgUploadError"));
            };
            oReader.readAsDataURL(oFile);
        },

        /**
         * Updates the model with uploaded file data
         */
        _completeUpload: function (sFileName, iSize, sMimeType, sBase64) {
            var oModel = this._getModel();
            var sPath = this._sCurrentDocPath;

            oModel.setProperty(sPath + "/status", "Uploaded");
            oModel.setProperty(sPath + "/statusIcon", "sap-icon://accept");
            oModel.setProperty(sPath + "/statusState", "Success");
            oModel.setProperty(sPath + "/fileName", sFileName);
            oModel.setProperty(sPath + "/fileSize", iSize);
            oModel.setProperty(sPath + "/fileMimeType", sMimeType);
            oModel.setProperty(sPath + "/fileData", sBase64);
            oModel.setProperty(sPath + "/errorText", "");

            this._updateProgress();
            this._oUploadDialog.close();

            MessageToast.show(this._getText("msgUploadSuccess", [sFileName]));
        },

        /**
         * Deletes an uploaded document and resets its status to Pending
         */
        onDeleteDocument: function (oEvent) {
            var oContext = oEvent.getSource().getBindingContext();
            var sPath = oContext.getPath();
            var sDocName = oContext.getProperty("name");
            var that = this;

            MessageBox.confirm(this._getText("msgDeleteConfirm", [sDocName]), {
                title: this._getText("delete"),
                onClose: function (oAction) {
                    if (oAction === MessageBox.Action.OK) {
                        var oModel = that._getModel();
                        oModel.setProperty(sPath + "/status", "Pending");
                        oModel.setProperty(sPath + "/statusIcon", "sap-icon://pending");
                        oModel.setProperty(sPath + "/statusState", "None");
                        oModel.setProperty(sPath + "/fileName", "");
                        oModel.setProperty(sPath + "/fileSize", 0);
                        oModel.setProperty(sPath + "/fileMimeType", "");
                        oModel.setProperty(sPath + "/fileData", "");
                        oModel.setProperty(sPath + "/errorText", "");

                        that._updateProgress();
                        MessageToast.show(that._getText("msgDeleteSuccess"));
                    }
                }
            });
        },

        onSubmit: function () {
            var oModel = this._getModel();
            var aDocs = oModel.getProperty("/documents");
            var iPending = aDocs.filter(function (d) { return d.status !== "Uploaded"; }).length;

            if (iPending > 0) {
                MessageBox.warning(this._getText("msgDocsPending", [iPending]));
            } else {
                MessageBox.success(this._getText("msgRegistrationSuccess"));
            }
        },

        onCancel: function () {
            this.getOwnerComponent().getRouter().navTo("datosGenerales");
        }
    });
});
