const express = require("express");

const router = express.Router();

const roleController = require("./role.controller");

const {
    authenticate
} = require("../../middleware/auth.middleware");

const {
    authorizePermission
} = require("../../middleware/rbac.middleware");

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

router.post(
    "/",
    authenticate,
    authorizePermission("ROLES_CREATE"),
    roleController.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("ROLES_READ"),
    roleController.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("ROLES_READ"),
    roleController.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("ROLES_UPDATE"),
    roleController.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("ROLES_UPDATE"),
    roleController.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("ROLES_DELETE"),
    roleController.delete
);

/*
|--------------------------------------------------------------------------
| Role Permissions
|--------------------------------------------------------------------------
*/

router.get(
    "/:id/permissions",
    authenticate,
    authorizePermission("ROLES_READ"),
    roleController.getPermissions
);

router.put(
    "/:id/permissions",
    authenticate,
    authorizePermission("ROLES_UPDATE"),
    roleController.assignPermissions
);

router.post(
    "/:id/permissions",
    authenticate,
    authorizePermission("ROLES_UPDATE"),
    roleController.addPermission
);

router.delete(
    "/:id/permissions/:permissionId",
    authenticate,
    authorizePermission("ROLES_UPDATE"),
    roleController.removePermission
);

module.exports = router;