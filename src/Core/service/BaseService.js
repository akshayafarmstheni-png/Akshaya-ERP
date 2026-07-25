class BaseService {

    constructor(repository) {

        if (!repository) {
            throw new Error("BaseService requires a repository.");
        }

        this.repository = repository;

    }

    /**
     * Create
     */
    async create(data) {

        return await this.repository.create(data);

    }

    /**
     * Find By ID
     */
    async findById(id, populate = "", select = "", includeDeleted = false) {

        return await this.repository.findById(

            id,
            populate,
            select,
            includeDeleted

        );

    }

    /**
     * Find One
     */
    async findOne(filter = {}, populate = "", select = "", includeDeleted = false) {

        return await this.repository.findOne(

            filter,
            populate,
            select,
            includeDeleted

        );

    }

    /**
     * Find All
     */
    async findAll(filter = {}, options = {}) {

        return await this.repository.findAll(

            filter,
            options

        );

    }

    /**
     * Search
     */
    async search(keyword, fields = [], options = {}) {

        return await this.repository.search(

            keyword,
            fields,
            options

        );

    }

    /**
     * Filter
     */
    async filter(filter = {}, options = {}) {

        return await this.repository.filter(

            filter,
            options

        );

    }

    /**
     * Update
     */
    async update(id, data) {

        return await this.repository.update(

            id,
            data

        );

    }

    /**
     * Replace
     */
    async replace(id, data) {

        return await this.repository.replace(

            id,
            data

        );

    }

    /**
     * Delete Permanently
     */
    async delete(id) {

        return await this.repository.delete(id);

    }

    /**
     * Soft Delete
     */
    async softDelete(id, deletedBy = null) {

        return await this.repository.softDelete(

            id,
            deletedBy

        );

    }

    /**
     * Restore
     */
    async restore(id) {

        return await this.repository.restore(id);

    }

    /**
     * Count
     */
    async count(filter = {}, includeDeleted = false) {

        return await this.repository.count(

            filter,
            includeDeleted

        );

    }

    /**
     * Exists
     */
    async exists(filter = {}, includeDeleted = false) {

        return await this.repository.exists(

            filter,
            includeDeleted

        );

    }

    /**
     * First
     */
    async first(filter = {}, includeDeleted = false) {

        return await this.repository.first(

            filter,
            includeDeleted

        );

    }

    /**
     * Last
     */
    async last(filter = {}, includeDeleted = false) {

        return await this.repository.last(

            filter,
            includeDeleted

        );

    }

    /**
     * Distinct
     */
    async distinct(field, filter = {}, includeDeleted = false) {

        return await this.repository.distinct(

            field,
            filter,
            includeDeleted

        );

    }

    /**
     * Find By IDs
     */
    async findByIds(ids = [], includeDeleted = false) {

        return await this.repository.findByIds(

            ids,
            includeDeleted

        );

    }

    /**
     * Active Records
     */
    async active(filter = {}) {

        return await this.repository.active(filter);

    }

    /**
     * Inactive Records
     */
    async inactive(filter = {}) {

        return await this.repository.inactive(filter);

    }

    /**
     * Update Many
     */
    async updateMany(filter = {}, data = {}) {

        return await this.repository.updateMany(

            filter,
            data

        );

    }

    /**
     * Delete Many
     */
    async deleteMany(filter = {}) {

        return await this.repository.deleteMany(filter);

    }

    /**
     * Soft Delete Many
     */
    async softDeleteMany(filter = {}, deletedBy = null) {

        return await this.repository.softDeleteMany(

            filter,
            deletedBy

        );

    }

    /**
     * Restore Many
     */
    async restoreMany(filter = {}) {

        return await this.repository.restoreMany(filter);

    }

    /**
     * Bulk Create
     */
    async bulkCreate(data = []) {

        return await this.repository.bulkCreate(data);

    }

    /**
     * Bulk Delete
     */
    async bulkDelete(ids = []) {

        return await this.repository.bulkDelete(ids);

    }

    /**
     * Aggregate
     */
    async aggregate(pipeline = []) {

        return await this.repository.aggregate(pipeline);

    }

    /**
     * Execute Transaction
     */
    async withTransaction(callback) {

        return await this.repository.withTransaction(callback);

    }

    /**
     * Get Repository
     */
    getRepository() {

        return this.repository;

    }

}

module.exports = BaseService;