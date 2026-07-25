const BaseController = require("../../core/controller/BaseController");
const permissionService = require("./permission.service");

class PermissionController extends BaseController {

    constructor() {

        super(permissionService);

        this.findByModule = this.findByModule.bind(this);
        this.findByAction = this.findByAction.bind(this);
        this.findByModuleAction =
            this.findByModuleAction.bind(this);

    }

    /**
     * Find By Module
     */
    async findByModule(req, res, next) {

        try {

            const result =
                await permissionService.findByModule(

                    req.params.module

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
     * Find By Action
     */
    async findByAction(req, res, next) {

        try {

            const result =
                await permissionService.findByAction(

                    req.params.action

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
     * Find By Module & Action
     */
    async findByModuleAction(req, res, next) {

        try {

            const result =
                await permissionService.findByModuleAction(

                    req.params.module,

                    req.params.action

                );

            return res.json({

                success: true,

                data: result

            });

        } catch (error) {

            next(error);

        }

    }

}

module.exports = new PermissionController();