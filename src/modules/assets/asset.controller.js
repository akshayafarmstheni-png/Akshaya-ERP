const assetService = require("./asset.service");

class AssetController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const asset = await assetService.create(req.body);

            return res.status(201).json({
                success: true,
                message: "Asset created successfully.",
                data: asset
            });

        } catch (error) {

            next(error);

        }

    }

    async findAll(req, res, next) {

        try {

            const assets = await assetService.findAll(req.query);

            return res.json({
                success: true,
                data: assets
            });

        } catch (error) {

            next(error);

        }

    }

    async findById(req, res, next) {

        try {

            const asset = await assetService.findById(req.params.id);

            return res.json({
                success: true,
                data: asset
            });

        } catch (error) {

            next(error);

        }

    }

    async update(req, res, next) {

        try {

            const asset = await assetService.update(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: "Asset updated successfully.",
                data: asset
            });

        } catch (error) {

            next(error);

        }

    }

    async delete(req, res, next) {

        try {

            await assetService.delete(req.params.id);

            return res.json({
                success: true,
                message: "Asset deleted successfully."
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

    async findByAssetNumber(req, res, next) {

        try {

            const asset = await assetService.findByAssetNumber(
                req.params.assetNumber
            );

            return res.json({
                success: true,
                data: asset
            });

        } catch (error) {

            next(error);

        }

    }

    async findBySerialNumber(req, res, next) {

        try {

            const asset = await assetService.findBySerialNumber(
                req.params.serialNumber
            );

            return res.json({
                success: true,
                data: asset
            });

        } catch (error) {

            next(error);

        }

    }

    async findByEmployee(req, res, next) {

        try {

            const assets = await assetService.findByEmployee(
                req.params.employeeId
            );

            return res.json({
                success: true,
                data: assets
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Asset Assignment
    |--------------------------------------------------------------------------
    */

    async assignAsset(req, res, next) {

        try {

            const asset = await assetService.assignAsset(
                req.params.id,
                req.body.employeeId,
                req.body.assignedDate
            );

            return res.json({
                success: true,
                message: "Asset assigned successfully.",
                data: asset
            });

        } catch (error) {

            next(error);

        }

    }

    async returnAsset(req, res, next) {

        try {

            const asset = await assetService.returnAsset(
                req.params.id,
                req.body.returnDate
            );

            return res.json({
                success: true,
                message: "Asset returned successfully.",
                data: asset
            });

        } catch (error) {

            next(error);

        }

    }

    async transferAsset(req, res, next) {

        try {

            const asset = await assetService.transferAsset(
                req.params.id,
                req.body.employeeId
            );

            return res.json({
                success: true,
                message: "Asset transferred successfully.",
                data: asset
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Maintenance
    |--------------------------------------------------------------------------
    */

    async scheduleMaintenance(req, res, next) {

        try {

            const asset = await assetService.scheduleMaintenance(
                req.params.id,
                req.body.maintenanceDueDate
            );

            return res.json({
                success: true,
                message: "Maintenance scheduled successfully.",
                data: asset
            });

        } catch (error) {

            next(error);

        }

    }

    async completeMaintenance(req, res, next) {

        try {

            const asset = await assetService.completeMaintenance(
                req.params.id
            );

            return res.json({
                success: true,
                message: "Maintenance completed successfully.",
                data: asset
            });

        } catch (error) {

            next(error);

        }

    }

    async disposeAsset(req, res, next) {

        try {

            const asset = await assetService.disposeAsset(
                req.params.id,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Asset disposed successfully.",
                data: asset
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

    async availableAssets(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await assetService.availableAssets()
            });

        } catch (error) {

            next(error);

        }

    }

    async assignedAssets(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await assetService.assignedAssets()
            });

        } catch (error) {

            next(error);

        }

    }

    async maintenanceDueAssets(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await assetService.maintenanceDueAssets()
            });

        } catch (error) {

            next(error);

        }

    }

    async warrantyExpiring(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await assetService.warrantyExpiring(
                    req.query.days
                )
            });

        } catch (error) {

            next(error);

        }

    }

    async assetRegister(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await assetService.assetRegister()
            });

        } catch (error) {

            next(error);

        }

    }

    async depreciationReport(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await assetService.depreciationReport()
            });

        } catch (error) {

            next(error);

        }

    }

    async statistics(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await assetService.statistics()
            });

        } catch (error) {

            next(error);

        }

    }

    async search(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await assetService.search(
                    req.query.keyword
                )
            });

        } catch (error) {

            next(error);

        }

    }

}

module.exports = new AssetController();