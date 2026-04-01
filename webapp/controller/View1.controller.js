sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("project2.controller.View1", {

        onInit: function () {

            var oData = {
                employees: []
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);
        },

        onSubmit: function () {

            var oView = this.getView();

            var empId = oView.byId("idEmpId").getValue();
            var name = oView.byId("idName").getValue();
            var role = oView.byId("idRole").getValue();
            var phone = oView.byId("idPhone").getValue();
            var salary = oView.byId("idSalary").getValue();

            var oModel = oView.getModel();
            var aData = oModel.getProperty("/employees");

            // Add new employee
            aData.push({
                empId: empId,
                name: name,
                role: role,
                phone: phone,
                salary: salary
            });

            oModel.setProperty("/employees", aData);

            // Clear inputs
            oView.byId("idEmpId").setValue("");
            oView.byId("idName").setValue("");
            oView.byId("idRole").setValue("");
            oView.byId("idPhone").setValue("");
            oView.byId("idSalary").setValue("");
        }

    });
});