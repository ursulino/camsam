sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("demo.controller.Registro", {
        onInit: function () {
            // Datos iniciales del modelo
            var oData = {
                nombre: "",
                correo: "",
                telefono1: "",
                telefono2: "",
                correo1: "",
                correo2: "",
                num_miembro: "",
                discapacidad: "no",
                sociedad: "no"
            };
            this.getView().setModel(new JSONModel(oData));
        },

        onSubmit: function () {
            var oData = this.getView().getModel().getData();
            console.log("Datos del registro:", oData);

            // Archivos seleccionados
            var aFiles = [
                this.byId("uploaderConstancia").oFileUpload.files[0],
                this.byId("uploaderCedula").oFileUpload.files[0],
                this.byId("uploaderTitulo").oFileUpload.files[0],
                this.byId("uploaderCurp").oFileUpload.files[0],
                this.byId("uploaderSeguro").oFileUpload.files[0],
                this.byId("uploaderDomicilio").oFileUpload.files[0]
            ];

            aFiles.forEach(function (file) {
                if (file) {
                    console.log("Archivo seleccionado:", file.name);
                }
            });

            // Aquí se enviaría al backend con OData o REST
            MessageToast.show("Registro enviado (simulación).");
        }
    });
});
