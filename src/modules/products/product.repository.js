const BaseRepository = require("../../core/repository/BaseRepository");
const Product = require("./product.model");

class ProductRepository extends BaseRepository {

    constructor() {
        super(Product);
    }

    /*
    |--------------------------------------------------------------------------
    | Find By Product Code
    |--------------------------------------------------------------------------
    */

    async findByProductCode(productCode) {

        return await this.model
            .findOne({
                productCode,
                isDeleted: false
            })
            .populate("category brand unit warehouse supplier");

    }

    /*
    |--------------------------------------------------------------------------
    | Find By SKU
    |--------------------------------------------------------------------------
    */

    async findBySKU(sku) {

        return await this.model
            .findOne({
                sku,
                isDeleted: false
            })
            .populate("category brand unit");

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Barcode
    |--------------------------------------------------------------------------
    */

    async findByBarcode(barcode) {

        return await this.model.findOne({
            barcode,
            isDeleted: false
        });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Category
    |--------------------------------------------------------------------------
    */

    async findByCategory(categoryId) {

        return await this.model.find({
            category: categoryId,
            isDeleted: false
        });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Brand
    |--------------------------------------------------------------------------
    */

    async findByBrand(brandId) {

        return await this.model.find({
            brand: brandId,
            isDeleted: false
        });

    }

    /*
    |--------------------------------------------------------------------------
    | Find By Warehouse
    |--------------------------------------------------------------------------
    */

    async findByWarehouse(warehouseId) {

        return await this.model.find({
            warehouse: warehouseId,
            isDeleted: false
        });

    }

    /*
    |--------------------------------------------------------------------------
    | Active Products
    |--------------------------------------------------------------------------
    */

    async activeProducts() {

        return await this.model.find({
            status: "ACTIVE",
            isDeleted: false
        });

    }

    /*
    |--------------------------------------------------------------------------
    | Inactive Products
    |--------------------------------------------------------------------------
    */

    async inactiveProducts() {

        return await this.model.find({
            status: "INACTIVE",
            isDeleted: false
        });

    }

    /*
    |--------------------------------------------------------------------------
    | Low Stock
    |--------------------------------------------------------------------------
    */

    async lowStockProducts() {

        return await this.model.find({

            $expr: {
                $lte: [
                    "$currentStock",
                    "$reorderLevel"
                ]
            },

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Out Of Stock
    |--------------------------------------------------------------------------
    */

    async outOfStockProducts() {

        return await this.model.find({

            currentStock: 0,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Search
    |--------------------------------------------------------------------------
    */

    async search(keyword) {

        return await this.model.find({

            isDeleted: false,

            $or: [

                {
                    productCode: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    sku: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    barcode: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    productName: {
                        $regex: keyword,
                        $options: "i"
                    }
                },

                {
                    shortName: {
                        $regex: keyword,
                        $options: "i"
                    }
                }

            ]

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard Statistics
    |--------------------------------------------------------------------------
    */

    async statistics() {

        const total = await this.model.countDocuments({
            isDeleted: false
        });

        const active = await this.model.countDocuments({
            status: "ACTIVE",
            isDeleted: false
        });

        const inactive = await this.model.countDocuments({
            status: "INACTIVE",
            isDeleted: false
        });

        const lowStock = await this.model.countDocuments({

            $expr: {
                $lte: [
                    "$currentStock",
                    "$reorderLevel"
                ]
            },

            isDeleted: false

        });

        const outOfStock = await this.model.countDocuments({

            currentStock: 0,

            isDeleted: false

        });

        return {

            total,

            active,

            inactive,

            lowStock,

            outOfStock

        };

    }

    /*
    |--------------------------------------------------------------------------
    | Zoho Item
    |--------------------------------------------------------------------------
    */

    async findByZohoItemId(zohoItemId) {

        return await this.model.findOne({

            zohoItemId,

            isDeleted: false

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Shopify Product
    |--------------------------------------------------------------------------
    */

    async findByShopifyProductId(shopifyProductId) {

        return await this.model.findOne({

            shopifyProductId,

            isDeleted: false

        });

    }

}

module.exports = new ProductRepository();