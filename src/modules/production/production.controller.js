const productionService = require("./production.service");

class ProductionController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const production = await productionService.createProduction(
                req.body
            );

            return res.status(201).json({

                success: true,

                message: "Production created successfully.",

                data: production

            });

        } catch (error) {

            next(error);

        }

    }

    async findAll(req, res, next) {

        try {

            const productions = await productionService.findAll(
                req.query
            );

            return res.json({

                success: true,

                data: productions

            });

        } catch (error) {

            next(error);

        }

    }

    async findById(req, res, next) {

        try {

            const production = await productionService.findById(
                req.params.id
            );

            return res.json({

                success: true,

                data: production

            });

        } catch (error) {

            next(error);

        }

    }

    async update(req, res, next) {

        try {

            const production = await productionService.update(
                req.params.id,
                req.body
            );

            return res.json({

                success: true,

                message: "Production updated successfully.",

                data: production

            });

        } catch (error) {

            next(error);

        }

    }

    async delete(req, res, next) {

        try {

            await productionService.delete(
                req.params.id
            );

            return res.json({

                success: true,

                message: "Production deleted successfully."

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

    async findByProductionNumber(req, res, next) {

        try {

            const data =
                await productionService.findByProductionNumber(
                    req.params.productionNumber
                );

            return res.json({

                success: true,

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async findByBatchNumber(req, res, next) {

        try {

            const data =
                await productionService.findByBatchNumber(
                    req.params.batchNumber
                );

            return res.json({

                success: true,

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async findByProduct(req, res, next) {

        try {

            const data =
                await productionService.findByProduct(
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
    | Production Workflow
    |--------------------------------------------------------------------------
    */

    async startProduction(req, res, next) {

        try {

            const data =
                await productionService.startProduction(
                    req.params.id
                );

            return res.json({

                success: true,

                message: "Production started successfully.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async completeProduction(req, res, next) {

        try {

            const data =
                await productionService.completeProduction(

                    req.params.id,

                    req.body.actualQuantity,

                    req.body.wastageQuantity

                );

            return res.json({

                success: true,

                message: "Production completed successfully.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async cancelProduction(req, res, next) {

        try {

            const data =
                await productionService.cancelProduction(

                    req.params.id,

                    req.body.remarks

                );

            return res.json({

                success: true,

                message: "Production cancelled successfully.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Quality Control
    |--------------------------------------------------------------------------
    */

    async approveQC(req, res, next) {

        try {

            const data =
                await productionService.approveQC(

                    req.params.id,

                    req.body.approvedBy

                );

            return res.json({

                success: true,

                message: "QC approved successfully.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async rejectQC(req, res, next) {

        try {

            const data =
                await productionService.rejectQC(

                    req.params.id,

                    req.body.approvedBy,

                    req.body.remarks

                );

            return res.json({

                success: true,

                message: "QC rejected.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Inventory Integration
    |--------------------------------------------------------------------------
    */

    async consumeRawMaterials(req, res, next) {

        try {

            const data =
                await productionService.consumeRawMaterials(
                    req.params.id
                );

            return res.json({

                success: true,

                message: "Raw materials consumed.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async receiveFinishedGoods(req, res, next) {

        try {

            const data =
                await productionService.receiveFinishedGoods(
                    req.params.id
                );

            return res.json({

                success: true,

                message: "Finished goods received.",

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

    async productionRegister(req, res, next) {

        try {

            const data =
                await productionService.productionRegister(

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

    async dailyProduction(req, res, next) {

        try {

            const data =
                await productionService.dailyProduction(
                    req.query.date
                );

            return res.json({

                success: true,

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async batchTraceability(req, res, next) {

        try {

            const data =
                await productionService.batchTraceability(
                    req.params.batchNumber
                );

            return res.json({

                success: true,

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async materialConsumption(req, res, next) {

        try {

            const data =
                await productionService.materialConsumption(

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

    async wastageReport(req, res, next) {

        try {

            const data =
                await productionService.wastageReport(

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

    async productionCostSummary(req, res, next) {

        try {

            const data =
                await productionService.productionCostSummary(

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

    async statistics(req, res, next) {

        try {

            const data =
                await productionService.statistics();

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
                await productionService.search(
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

module.exports = new ProductionController();