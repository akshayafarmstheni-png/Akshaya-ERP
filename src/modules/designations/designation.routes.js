const BaseCrudRouter=require("../../core/router/BaseCrudRouter");

const controller=require("./designation.controller");

const {
    authenticate
}=require("../../middleware/auth.middleware");

const {
    authorizePermission
}=require("../../middleware/rbac.middleware");

const router=BaseCrudRouter(controller);

router.get(
    "/active/list",
    authenticate,
    authorizePermission("DESIGNATIONS_READ"),
    controller.getActiveDesignations
);

router.get(
    "/code/:designationCode",
    authenticate,
    authorizePermission("DESIGNATIONS_READ"),
    controller.findByCode
);

router.get(
    "/department/:departmentId",
    authenticate,
    authorizePermission("DESIGNATIONS_READ"),
    controller.findByDepartment
);

module.exports=router;