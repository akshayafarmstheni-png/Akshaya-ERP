const bomService = require("./bom.service");

class BOMController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const bom = await bomService.createBOM(req.body);

            return res.status(201).json({
                success: true,
                message: "BOM created successfully.",
                data: bom
            });

        } catch (error) {

            next(error);

        }

    }

    async findAll(req, res, next) {

        try {

            const data = await bomService.findAll(req.query);

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async findById(req, res, next) {

        try {

            const data = await bomService.findById(req.params.id);

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async update(req, res, next) {

        try {

            const data = await bomService.update(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: "BOM updated successfully.",
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async delete(req, res, next) {

        try {

            await bomService.delete(req.params.id);

            return res.json({
                success: true,
                message: "BOM deleted successfully."
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByBOMNumber(req, res, next) {

        try {

            const data = await bomService.findByBOMNumber(
                req.params.bomNumber
            );

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async findByFinishedProduct(req, res, next) {

        try {

            const data = await bomService.findByFinishedProduct(
                req.params.productId
            );

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async findActiveBOM(req, res, next) {

        try {

            const data = await bomService.findActiveBOM(
                req.params.productId
            );

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async findByProductionType(req, res, next) {

        try {

            const data = await bomService.findByProductionType(
                req.params.productionType
            );

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Lifecycle
    |--------------------------------------------------------------------------
    */

    async activateBOM(req, res, next) {

        try {

            const data = await bomService.activateBOM(
                req.params.id
            );

            return res.json({
                success: true,
                message: "BOM activated successfully.",
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async deactivateBOM(req, res, next) {

        try {

            const data = await bomService.deactivateBOM(
                req.params.id
            );

            return res.json({
                success: true,
                message: "BOM deactivated successfully.",
                data
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Approval Workflow
    |--------------------------------------------------------------------------
    */

    async approveBOM(req, res, next) {

        try {

            const data = await bomService.approveBOM(
                req.params.id,
                req.body.approverId
            );

            return res.json({
                success: true,
                message: "BOM approved successfully.",
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async rejectBOM(req, res, next) {

        try {

            const data = await bomService.rejectBOM(
                req.params.id,
                req.body.approverId,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "BOM rejected.",
                data
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Versioning
    |--------------------------------------------------------------------------
    */

    async cloneBOM(req, res, next) {

        try {

            const data = await bomService.cloneBOM(
                req.params.id
            );

            return res.json({
                success: true,
                message: "BOM cloned successfully.",
                data
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Planning & Analysis
    |--------------------------------------------------------------------------
    */

    async materialRequirement(req, res, next) {

        try {

            const data = await bomService.materialRequirement(
                req.params.productId,
                Number(req.query.quantity)
            );

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async yieldAnalysis(req, res, next) {

        try {

            const data = await bomService.yieldAnalysis();

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async validateForProduction(req, res, next) {

        try {

            const data = await bomService.validateForProduction(
                req.params.productId
            );

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics(req, res, next) {

        try {

            const data = await bomService.statistics();

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

    async search(req, res, next) {

        try {

            const data = await bomService.search(
                req.query.keyword
            );

            return res.json({
                success: true,
                data
            });

        } catch (error) {

            next(error);

        }

    }

}

module.exports = new BOMController();