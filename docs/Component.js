sap.ui.define([
    "sap/ui/core/UIComponent"
], function (UIComponent) {
    "use strict";

    return UIComponent.extend("demo.Component", {
        metadata: {
            manifest: "json"
        },

        init: function () {
            // Llamar al constructor de la superclase
            UIComponent.prototype.init.apply(this, arguments);
        }
    });
});
