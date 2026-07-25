const mrpService = require("./mrp.service");

class MRPController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const mrp = await mrpService.generateMRP(req.body);

            return res.status(201).json({

                success: true,

                message: "MRP generated successfully.",

                data: mrp

            });

        } catch (error) {

            next(error);

        }

    }

    async findAll(req, res, next) {

        try {

            const data = await mrpService.findAll(req.query);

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

            const data = await mrpService.findById(
                req.params.id
            );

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

            const data = await mrpService.update(
                req.params.id,
                req.body
            );

            return res.json({

                success: true,

                message: "MRP updated successfully.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async delete(req, res, next) {

        try {

            await mrpService.delete(req.params.id);

            return res.json({

                success: true,

                message: "MRP deleted successfully."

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

    async findByMRPNumber(req, res, next) {

        try {

            const data =
                await mrpService.findByMRPNumber(
                    req.params.mrpNumber
                );

            return res.json({

                success: true,

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async findByProduction(req, res, next) {

        try {

            const data =
                await mrpService.findByProduction(
                    req.params.productionId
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

            const data =
                await mrpService.findByFinishedProduct(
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
    | Planning
    |--------------------------------------------------------------------------
    */

    async checkMaterialAvailability(req, res, next) {

        try {

            const data =
                await mrpService.checkMaterialAvailability(
                    req.params.id
                );

            return res.json({

                success: true,

                message: "Material availability checked.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async reserveMaterials(req, res, next) {

        try {

            const data =
                await mrpService.reserveMaterials(
                    req.params.id
                );

            return res.json({

                success: true,

                message: "Materials reserved successfully.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async createPurchaseRequisition(req, res, next) {

        try {

            const data =
                await mrpService.createPurchaseRequisition(
                    req.params.id
                );

            return res.json({

                success: true,

                message: "Purchase requisition created.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async completeMRP(req, res, next) {

        try {

            const data =
                await mrpService.completeMRP(
                    req.params.id
                );

            return res.json({

                success: true,

                message: "MRP completed successfully.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async cancelMRP(req, res, next) {

        try {

            const data =
                await mrpService.cancelMRP(
                    req.params.id,
                    req.body.remarks
                );

            return res.json({

                success: true,

                message: "MRP cancelled successfully.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async mrpRegister(req, res, next) {

        try {

            const data =
                await mrpService.mrpRegister(
                    req.query.startDate,
                    req.query.endDate
                );

            return res.json({

                success: true,

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async shortageReport(req, res, next) {

        try {

            const data =
                await mrpService.shortageReport();

            return res.json({

                success: true,

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async purchaseRequirementReport(req, res, next) {

        try {

            const data =
                await mrpService.purchaseRequirementReport();

            return res.json({

                success: true,

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async reservedMaterials(req, res, next) {

        try {

            const data =
                await mrpService.reservedMaterials();

            return res.json({

                success: true,

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async inventoryAllocation(req, res, next) {

        try {

            const data =
                await mrpService.inventoryAllocation();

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

            const data =
                await mrpService.statistics();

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

            const data =
                await mrpService.search(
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

module.exports = new MRPController();