class BaseController {

    constructor(service) {

        if (!service) {
            throw new Error("BaseController requires a service.");
        }

        this.service = service;

        // Bind methods
        this.create = this.create.bind(this);
        this.findAll = this.findAll.bind(this);
        this.findById = this.findById.bind(this);
        this.findOne = this.findOne.bind(this);
        this.search = this.search.bind(this);
        this.filter = this.filter.bind(this);
        this.update = this.update.bind(this);
        this.replace = this.replace.bind(this);
        this.delete = this.delete.bind(this);
        this.softDelete = this.softDelete.bind(this);
        this.restore = this.restore.bind(this);
        this.count = this.count.bind(this);
        this.exists = this.exists.bind(this);
        this.first = this.first.bind(this);
        this.last = this.last.bind(this);
        this.distinct = this.distinct.bind(this);
        this.bulkCreate = this.bulkCreate.bind(this);
        this.bulkDelete = this.bulkDelete.bind(this);
        this.aggregate = this.aggregate.bind(this);

    }

    /**
     * Create
     */
    async create(req, res, next) {

        try {

            const result = await this.service.create(req.body);

            return res.status(201).json({
                success: true,
                message: "Created successfully.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Find All
     */
    async findAll(req, res, next) {

        try {

            const filter = {};

            const options = {
                page: req.query.page,
                limit: req.query.limit,
                sort: req.query.sort,
                populate: req.query.populate,
                select: req.query.select
            };

            const result = await this.service.findAll(filter, options);

            return res.json(result);

        } catch (error) {

            next(error);

        }

    }

    /**
     * Find By Id
     */
    async findById(req, res, next) {

        try {

            const result = await this.service.findById(req.params.id);

            if (!result) {

                return res.status(404).json({
                    success: false,
                    message: "Record not found."
                });

            }

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Find One
     */
    async findOne(req, res, next) {

        try {

            const result = await this.service.findOne(req.body);

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Search
     */
    async search(req, res, next) {

        try {

            const keyword = req.query.keyword || "";

            const fields = req.query.fields
                ? req.query.fields.split(",")
                : [];

            const result = await this.service.search(

                keyword,

                fields,

                req.query

            );

            return res.json(result);

        } catch (error) {

            next(error);

        }

    }

    /**
     * Filter
     */
    async filter(req, res, next) {

        try {

            const result = await this.service.filter(

                req.body,

                req.query

            );

            return res.json(result);

        } catch (error) {

            next(error);

        }

    }

    /**
     * Update
     */
    async update(req, res, next) {

        try {

            const result = await this.service.update(

                req.params.id,

                req.body

            );

            return res.json({
                success: true,
                message: "Updated successfully.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Replace
     */
    async replace(req, res, next) {

        try {

            const result = await this.service.replace(

                req.params.id,

                req.body

            );

            return res.json({
                success: true,
                message: "Replaced successfully.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Permanent Delete
     */
    async delete(req, res, next) {

        try {

            await this.service.delete(req.params.id);

            return res.json({
                success: true,
                message: "Deleted successfully."
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Soft Delete
     */
    async softDelete(req, res, next) {

        try {

            const result = await this.service.softDelete(req.params.id);

            return res.json({
                success: true,
                message: "Deleted successfully.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Restore
     */
    async restore(req, res, next) {

        try {

            const result = await this.service.restore(req.params.id);

            return res.json({
                success: true,
                message: "Restored successfully.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Count
     */
    async count(req, res, next) {

        try {

            const total = await this.service.count(req.body);

            return res.json({
                success: true,
                total
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Exists
     */
    async exists(req, res, next) {

        try {

            const exists = await this.service.exists(req.body);

            return res.json({
                success: true,
                exists
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * First
     */
    async first(req, res, next) {

        try {

            const result = await this.service.first(req.body);

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Last
     */
    async last(req, res, next) {

        try {

            const result = await this.service.last(req.body);

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Distinct
     */
    async distinct(req, res, next) {

        try {

            const result = await this.service.distinct(

                req.params.field,

                req.body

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
     * Bulk Create
     */
    async bulkCreate(req, res, next) {

        try {

            const result = await this.service.bulkCreate(req.body);

            return res.status(201).json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Bulk Delete
     */
    async bulkDelete(req, res, next) {

        try {

            const result = await this.service.bulkDelete(req.body.ids);

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Aggregate
     */
    async aggregate(req, res, next) {

        try {

            const result = await this.service.aggregate(req.body);

            return res.json({
                success: true,
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

}

module.exports = BaseController;