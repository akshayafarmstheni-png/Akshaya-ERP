const batchService = require("./batch.service");

class BatchController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const batch = await batchService.createBatch(req.body);

            return res.status(201).json({

                success: true,

                message: "Batch created successfully.",

                data: batch

            });

        } catch (error) {

            next(error);

        }

    }

    async findAll(req, res, next) {

        try {

            const data = await batchService.findAll(req.query);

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

            const data = await batchService.findById(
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

            const data = await batchService.update(
                req.params.id,
                req.body
            );

            return res.json({

                success: true,

                message: "Batch updated successfully.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async delete(req, res, next) {

        try {

            await batchService.delete(req.params.id);

            return res.json({

                success: true,

                message: "Batch deleted successfully."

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

    async findByBatchNumber(req, res, next) {

        try {

            const data =
                await batchService.findByBatchNumber(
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

    async findByLotNumber(req, res, next) {

        try {

            const data =
                await batchService.findByLotNumber(
                    req.params.lotNumber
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
                await batchService.findByProduct(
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

    async findByWarehouse(req, res, next) {

        try {

            const data =
                await batchService.findByWarehouse(
                    req.params.warehouseId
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
    | Allocation
    |--------------------------------------------------------------------------
    */

    async allocateBatch(req, res, next) {

        try {

            const data =
                await batchService.allocateBatch(

                    req.body.productId,

                    req.body.quantity,

                    req.body.method

                );

            return res.json({

                success: true,

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async reserveBatch(req, res, next) {

        try {

            const data =
                await batchService.reserveBatch(

                    req.params.id,

                    req.body.quantity

                );

            return res.json({

                success: true,

                message: "Batch reserved successfully.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async releaseReservation(req, res, next) {

        try {

            const data =
                await batchService.releaseReservation(

                    req.params.id,

                    req.body.quantity

                );

            return res.json({

                success: true,

                message: "Reservation released successfully.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async issueBatch(req, res, next) {

        try {

            const data =
                await batchService.issueBatch(

                    req.params.id,

                    req.body.quantity

                );

            return res.json({

                success: true,

                message: "Batch issued successfully.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async receiveReturnedBatch(req, res, next) {

        try {

            const data =
                await batchService.receiveReturnedBatch(

                    req.params.id,

                    req.body.quantity

                );

            return res.json({

                success: true,

                message: "Returned batch received.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Status
    |--------------------------------------------------------------------------
    */

    async recallBatch(req, res, next) {

        try {

            const data =
                await batchService.recallBatch(

                    req.params.id,

                    req.body.remarks

                );

            return res.json({

                success: true,

                message: "Batch recalled successfully.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async blockBatch(req, res, next) {

        try {

            const data =
                await batchService.blockBatch(

                    req.params.id,

                    req.body.remarks

                );

            return res.json({

                success: true,

                message: "Batch blocked successfully.",

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async unblockBatch(req, res, next) {

        try {

            const data =
                await batchService.unblockBatch(
                    req.params.id
                );

            return res.json({

                success: true,

                message: "Batch unblocked successfully.",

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

    async expiredBatches(req, res, next) {

        try {

            const data =
                await batchService.expiredBatches();

            return res.json({

                success: true,

                data

            });

        } catch (error) {

            next(error);

        }

    }

    async recalledBatches(req, res, next) {

        try {

            const data =
                await batchService.recalledBatches();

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
                await batchService.batchTraceability(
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

    async productGenealogy(req, res, next) {

        try {

            const data =
                await batchService.productGenealogy(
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

            const data =
                await batchService.statistics();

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
                await batchService.search(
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

module.exports = new BatchController();