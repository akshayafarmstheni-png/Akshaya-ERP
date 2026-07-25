const BaseController = require("../../core/controller/BaseController");
const roleService = require("./role.service");

class RoleController extends BaseController {

    constructor() {

        super(roleService);

        this.assignPermissions = this.assignPermissions.bind(this);
        this.addPermission = this.addPermission.bind(this);
        this.removePermission = this.removePermission.bind(this);
        this.getPermissions = this.getPermissions.bind(this);

    }

    /**
     * Get Role With Permissions
     */
    async getPermissions(req, res, next) {

        try {

            const result =
                await roleService.getRoleWithPermissions(
                    req.params.id
                );

            return res.json({

                success: true,

                data: result

            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Assign Multiple Permissions
     */
    async assignPermissions(req, res, next) {

        try {

            const result =
                await roleService.assignPermissions(

                    req.params.id,

                    req.body.permissions

                );

            return res.json({

                success: true,

                message: "Permissions assigned successfully.",

                data: result

            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Add Single Permission
     */
    async addPermission(req, res, next) {

        try {

            const result =
                await roleService.addPermission(

                    req.params.id,

                    req.body.permissionId

                );

            return res.json({

                success: true,

                message: "Permission added successfully.",

                data: result

            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Remove Single Permission
     */
    async removePermission(req, res, next) {

        try {

            const result =
                await roleService.removePermission(

                    req.params.id,

                    req.params.permissionId

                );

            return res.json({

                success: true,

                message: "Permission removed successfully.",

                data: result

            });

        } catch (error) {

            next(error);

        }

    }

}

module.exports = new RoleController();