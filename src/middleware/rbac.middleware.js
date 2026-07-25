const Role = require("../modules/roles/role.model");

/**
 * ==========================================================
 * Check Permission Middleware
 * ==========================================================
 *
 * Example:
 *
 * router.post(
 *      "/",
 *      authenticate,
 *      authorizePermission("LEADS_CREATE"),
 *      controller.create
 * );
 *
 */

const authorizePermission = (permissionCode) => {

    return async (req, res, next) => {

        try {

            if (!req.user) {

                return res.status(401).json({
                    success: false,
                    message: "Authentication required."
                });

            }

            const role = await Role.findById(req.user.role)
                .populate("permissions");

            if (!role) {

                return res.status(403).json({
                    success: false,
                    message: "Role not found."
                });

            }

            if (role.status !== "ACTIVE") {

                return res.status(403).json({
                    success: false,
                    message: "Role is inactive."
                });

            }

            const hasPermission = role.permissions.some(

                permission =>

                    permission.code === permissionCode &&
                    permission.status === "ACTIVE"

            );

            if (!hasPermission) {

                return res.status(403).json({

                    success: false,

                    message:
                        "You don't have permission to perform this action."

                });

            }

            req.role = role;

            next();

        }

        catch (error) {

            return res.status(500).json({

                success: false,

                message: error.message

            });

        }

    };

};

/**
 * ==========================================================
 * Check Multiple Permissions (ANY)
 * ==========================================================
 */

const authorizeAny = (...permissionCodes) => {

    return async (req, res, next) => {

        try {

            if (!req.user) {

                return res.status(401).json({
                    success: false,
                    message: "Authentication required."
                });

            }

            const role = await Role.findById(req.user.role)
                .populate("permissions");

            if (!role) {

                return res.status(403).json({
                    success: false,
                    message: "Role not found."
                });

            }

            const hasPermission = role.permissions.some(

                permission =>

                    permissionCodes.includes(permission.code) &&
                    permission.status === "ACTIVE"

            );

            if (!hasPermission) {

                return res.status(403).json({

                    success: false,

                    message:
                        "Permission denied."

                });

            }

            req.role = role;

            next();

        }

        catch (error) {

            return res.status(500).json({

                success: false,

                message: error.message

            });

        }

    };

};

/**
 * ==========================================================
 * Check Multiple Permissions (ALL)
 * ==========================================================
 */

const authorizeAll = (...permissionCodes) => {

    return async (req, res, next) => {

        try {

            if (!req.user) {

                return res.status(401).json({
                    success: false,
                    message: "Authentication required."
                });

            }

            const role = await Role.findById(req.user.role)
                .populate("permissions");

            if (!role) {

                return res.status(403).json({
                    success: false,
                    message: "Role not found."
                });

            }

            const userPermissions =
                role.permissions.map(
                    permission => permission.code
                );

            const hasAll = permissionCodes.every(

                permission =>

                    userPermissions.includes(permission)

            );

            if (!hasAll) {

                return res.status(403).json({

                    success: false,

                    message:
                        "Required permissions are missing."

                });

            }

            req.role = role;

            next();

        }

        catch (error) {

            return res.status(500).json({

                success: false,

                message: error.message

            });

        }

    };

};

/**
 * ==========================================================
 * Super Admin Only
 * ==========================================================
 */

const superAdminOnly = () => {

    return async (req, res, next) => {

        if (!req.user) {

            return res.status(401).json({

                success: false,

                message: "Authentication required."

            });

        }

        if (req.user.roleName !== "Super Admin") {

            return res.status(403).json({

                success: false,

                message:
                    "Only Super Admin can access this resource."

            });

        }

        next();

    };

};

module.exports = {

    authorizePermission,

    authorizeAny,

    authorizeAll,

    superAdminOnly

};