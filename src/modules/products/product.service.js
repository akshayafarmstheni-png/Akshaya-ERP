const BaseService = require("../../core/service/BaseService");
const productRepository = require("./product.repository");

class ProductService extends BaseService {

    constructor() {
        super(productRepository);
    }

    /*
    |--------------------------------------------------------------------------
    | Find Methods
    |--------------------------------------------------------------------------
    */

    async findByProductCode(productCode) {
        return await productRepository.findByProductCode(productCode);
    }

    async findBySKU(sku) {
        return await productRepository.findBySKU(sku);
    }

    async findByBarcode(barcode) {
        return await productRepository.findByBarcode(barcode);
    }

    async findByCategory(categoryId) {
        return await productRepository.findByCategory(categoryId);
    }

    async findByBrand(brandId) {
        return await productRepository.findByBrand(brandId);
    }

    async findByWarehouse(warehouseId) {
        return await productRepository.findByWarehouse(warehouseId);
    }

    async activeProducts() {
        return await productRepository.activeProducts();
    }

    async inactiveProducts() {
        return await productRepository.inactiveProducts();
    }

    async lowStockProducts() {
        return await productRepository.lowStockProducts();
    }

    async outOfStockProducts() {
        return await productRepository.outOfStockProducts();
    }

    async findByZohoItemId(zohoItemId) {
        return await productRepository.findByZohoItemId(zohoItemId);
    }

    async findByShopifyProductId(shopifyProductId) {
        return await productRepository.findByShopifyProductId(shopifyProductId);
    }

    /*
    |--------------------------------------------------------------------------
    | Search
    |--------------------------------------------------------------------------
    */

    async search(keyword) {
        return await productRepository.search(keyword);
    }

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */

    async statistics() {
        return await productRepository.statistics();
    }

    /*
    |--------------------------------------------------------------------------
    | Status
    |--------------------------------------------------------------------------
    */

    async activate(productId) {

        return await this.repository.update(productId, {

            status: "ACTIVE",

            updatedAt: new Date()

        });

    }

    async deactivate(productId) {

        return await this.repository.update(productId, {

            status: "INACTIVE",

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Pricing
    |--------------------------------------------------------------------------
    */

    async updateSellingPrice(productId, sellingPrice) {

        return await this.repository.update(productId, {

            sellingPrice,

            updatedAt: new Date()

        });

    }

    async updatePurchasePrice(productId, purchasePrice) {

        return await this.repository.update(productId, {

            purchasePrice,

            updatedAt: new Date()

        });

    }

    async updateMRP(productId, mrp) {

        return await this.repository.update(productId, {

            mrp,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Stock
    |--------------------------------------------------------------------------
    */

    async stockIn(productId, quantity) {

        const product = await this.findById(productId);

        if (!product) {
            throw new Error("Product not found");
        }

        return await this.repository.update(productId, {

            currentStock: product.currentStock + quantity,

            updatedAt: new Date()

        });

    }

    async stockOut(productId, quantity) {

        const product = await this.findById(productId);

        if (!product) {
            throw new Error("Product not found");
        }

        if (product.currentStock < quantity) {
            throw new Error("Insufficient stock");
        }

        return await this.repository.update(productId, {

            currentStock: product.currentStock - quantity,

            updatedAt: new Date()

        });

    }

    async adjustStock(productId, quantity) {

        return await this.repository.update(productId, {

            currentStock: quantity,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Tax
    |--------------------------------------------------------------------------
    */

    async updateGST(productId, gstPercentage) {

        return await this.repository.update(productId, {

            gstPercentage,

            updatedAt: new Date()

        });

    }

    async updateHSN(productId, hsnCode) {

        return await this.repository.update(productId, {

            hsnCode,

            updatedAt: new Date()

        });

    }

    /*
    |--------------------------------------------------------------------------
    | Integration
    |--------------------------------------------------------------------------
    */

    async updateZohoItemId(productId, zohoItemId) {

        return await this.repository.update(productId, {

            zohoItemId,

            updatedAt: new Date()

        });

    }

    async updateShopifyProductId(productId, shopifyProductId) {

        return await this.repository.update(productId, {

            shopifyProductId,

            updatedAt: new Date()

        });

    }

}

module.exports = new ProductService();