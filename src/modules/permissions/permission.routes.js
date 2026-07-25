const express = require("express");

const router = express.Router();

const permissionController = require("./permission.controller");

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
    authorizePermission("PERMISSIONS_CREATE"),
    permissionController.create
);

router.get(
    "/",
    authenticate,
    authorizePermission("PERMISSIONS_READ"),
    permissionController.findAll
);

router.get(
    "/:id",
    authenticate,
    authorizePermission("PERMISSIONS_READ"),
    permissionController.findById
);

router.put(
    "/:id",
    authenticate,
    authorizePermission("PERMISSIONS_UPDATE"),
    permissionController.update
);

router.patch(
    "/:id",
    authenticate,
    authorizePermission("PERMISSIONS_UPDATE"),
    permissionController.update
);

router.delete(
    "/:id",
    authenticate,
    authorizePermission("PERMISSIONS_DELETE"),
    permissionController.delete
);

/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

router.get(
    "/module/:module",
    authenticate,
    authorizePermission("PERMISSIONS_READ"),
    permissionController.findByModule
);

router.get(
    "/action/:action",
    authenticate,
    authorizePermission("PERMISSIONS_READ"),
    permissionController.findByAction
);

router.get(
    "/module/:module/action/:action",
    authenticate,
    authorizePermission("PERMISSIONS_READ"),
    permissionController.findByModuleAction
);

module.exports = router;