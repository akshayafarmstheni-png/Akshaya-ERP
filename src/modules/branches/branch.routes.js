const BaseCrudRouter=require("../../core/router/BaseCrudRouter");

const controller=require("./branch.controller");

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
    authorizePermission("BRANCHES_READ"),
    controller.getActiveBranches
);

router.get(
    "/code/:branchCode",
    authenticate,
    authorizePermission("BRANCHES_READ"),
    controller.findByCode
);

router.get(
    "/company/:companyId",
    authenticate,
    authorizePermission("BRANCHES_READ"),
    controller.findByCompany
);

module.exports=router;