const BaseController = require("../../core/controller/BaseController");
const productService = require("./product.service");

class ProductController extends BaseController {

    constructor() {

        super(productService);

        this.findByProductCode = this.findByProductCode.bind(this);
        this.findBySKU = this.findBySKU.bind(this);
        this.findByBarcode = this.findByBarcode.bind(this);
        this.findByCategory = this.findByCategory.bind(this);
        this.findByBrand = this.findByBrand.bind(this);
        this.findByWarehouse = this.findByWarehouse.bind(this);

        this.activeProducts = this.activeProducts.bind(this);
        this.inactiveProducts = this.inactiveProducts.bind(this);

        this.lowStockProducts = this.lowStockProducts.bind(this);
        this.outOfStockProducts = this.outOfStockProducts.bind(this);

        this.search = this.search.bind(this);
        this.statistics = this.statistics.bind(this);

        this.activate = this.activate.bind(this);
        this.deactivate = this.deactivate.bind(this);

        this.stockIn = this.stockIn.bind(this);
        this.stockOut = this.stockOut.bind(this);
        this.adjustStock = this.adjustStock.bind(this);

        this.updateSellingPrice = this.updateSellingPrice.bind(this);
        this.updatePurchasePrice = this.updatePurchasePrice.bind(this);
        this.updateMRP = this.updateMRP.bind(this);

        this.updateGST = this.updateGST.bind(this);
        this.updateHSN = this.updateHSN.bind(this);

        this.updateZohoItemId = this.updateZohoItemId.bind(this);
        this.updateShopifyProductId = this.updateShopifyProductId.bind(this);
    }

    async findByProductCode(req, res, next) {
        try {
            const data = await productService.findByProductCode(req.params.productCode);
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async findBySKU(req, res, next) {
        try {
            const data = await productService.findBySKU(req.params.sku);
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async findByBarcode(req, res, next) {
        try {
            const data = await productService.findByBarcode(req.params.barcode);
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async findByCategory(req, res, next) {
        try {
            const data = await productService.findByCategory(req.params.categoryId);
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async findByBrand(req, res, next) {
        try {
            const data = await productService.findByBrand(req.params.brandId);
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async findByWarehouse(req, res, next) {
        try {
            const data = await productService.findByWarehouse(req.params.warehouseId);
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async activeProducts(req, res, next) {
        try {
            const data = await productService.activeProducts();
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async inactiveProducts(req, res, next) {
        try {
            const data = await productService.inactiveProducts();
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async lowStockProducts(req, res, next) {
        try {
            const data = await productService.lowStockProducts();
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async outOfStockProducts(req, res, next) {
        try {
            const data = await productService.outOfStockProducts();
            res.json({ success: true, data });
        } catch (err) {
            next(err);
        }
    }

    async search(req, res, next) {
        try {
            const keyword = req.query.keyword || "";
            const data = await productService.search(keyword);

            res.json({
                success: true,
                count: data.length,
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async statistics(req, res, next) {
        try {
            const data = await productService.statistics();
            res.json({
                success: true,
                data
            });
        } catch (err) {
            next(err);
        }
    }

    async activate(req, res, next) {
        try {
            const data = await productService.activate(req.params.id);
            res.json({
                success: true,
                message: "Product activated successfully.",
                data
            });
        } catch (err) {
            next(err);
        }
    }

    async deactivate(req, res, next) {
        try {
            const data = await productService.deactivate(req.params.id);
            res.json({
                success: true,
                message: "Product deactivated successfully.",
                data
            });
        } catch (err) {
            next(err);
        }
    }

    async stockIn(req, res, next) {
        try {
            const data = await productService.stockIn(
                req.params.id,
                req.body.quantity
            );

            res.json({
                success: true,
                message: "Stock updated successfully.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async stockOut(req, res, next) {
        try {
            const data = await productService.stockOut(
                req.params.id,
                req.body.quantity
            );

            res.json({
                success: true,
                message: "Stock deducted successfully.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async adjustStock(req, res, next) {
        try {
            const data = await productService.adjustStock(
                req.params.id,
                req.body.quantity
            );

            res.json({
                success: true,
                message: "Stock adjusted successfully.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async updateSellingPrice(req, res, next) {
        try {
            const data = await productService.updateSellingPrice(
                req.params.id,
                req.body.sellingPrice
            );

            res.json({
                success: true,
                message: "Selling price updated.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async updatePurchasePrice(req, res, next) {
        try {
            const data = await productService.updatePurchasePrice(
                req.params.id,
                req.body.purchasePrice
            );

            res.json({
                success: true,
                message: "Purchase price updated.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async updateMRP(req, res, next) {
        try {
            const data = await productService.updateMRP(
                req.params.id,
                req.body.mrp
            );

            res.json({
                success: true,
                message: "MRP updated.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async updateGST(req, res, next) {
        try {
            const data = await productService.updateGST(
                req.params.id,
                req.body.gstPercentage
            );

            res.json({
                success: true,
                message: "GST updated.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async updateHSN(req, res, next) {
        try {
            const data = await productService.updateHSN(
                req.params.id,
                req.body.hsnCode
            );

            res.json({
                success: true,
                message: "HSN updated.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async updateZohoItemId(req, res, next) {
        try {
            const data = await productService.updateZohoItemId(
                req.params.id,
                req.body.zohoItemId
            );

            res.json({
                success: true,
                message: "Zoho Item ID updated.",
                data
            });

        } catch (err) {
            next(err);
        }
    }

    async updateShopifyProductId(req, res, next) {
        try {
            const data = await productService.updateShopifyProductId(
                req.params.id,
                req.body.shopifyProductId
            );

            res.json({
                success: true,
                message: "Shopify Product ID updated.",
                data
            });

        } catch (err) {
            next(err);
        }
    }
}

module.exports = new ProductController();