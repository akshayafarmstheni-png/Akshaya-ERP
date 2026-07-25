const mongoose = require("mongoose");

class BaseRepository {
    constructor(model) {
        if (!model) {
            throw new Error("BaseRepository requires a Mongoose model.");
        }

        this.model = model;
    }

    /**
     * Automatically exclude soft deleted records
     */
    buildFilter(filter = {}, includeDeleted = false) {
        if (includeDeleted) {
            return filter;
        }

        return {
            ...filter,
            isDeleted: false
        };
    }

    /**
     * Create a new document
     */
    async create(data, session = null) {
        if (session) {
            const docs = await this.model.create([data], { session });
            return docs[0];
        }

        return await this.model.create(data);
    }

    /**
     * Find document by ID
     */
    async findById(
        id,
        populate = "",
        select = "",
        includeDeleted = false
    ) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return null;
        }

        let query = this.model.findOne({
            _id: id,
            ...this.buildFilter({}, includeDeleted)
        });

        if (populate) {
            query = query.populate(populate);
        }

        if (select) {
            query = query.select(select);
        }

        return await query.exec();
    }

    /**
     * Find one document
     */
    async findOne(
        filter = {},
        populate = "",
        select = "",
        includeDeleted = false
    ) {
        let query = this.model.findOne(
            this.buildFilter(filter, includeDeleted)
        );

        if (populate) {
            query = query.populate(populate);
        }

        if (select) {
            query = query.select(select);
        }

        return await query.exec();
    }

    /**
     * Update document
     */
    async update(id, data = {}, options = {}) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return null;
        }

        return await this.model.findOneAndUpdate(
            {
                _id: id,
                isDeleted: false
            },
            data,
            {
                new: true,
                runValidators: true,
                ...options
            }
        );
    }

    /**
     * Replace document
     */
    async replace(id, data = {}) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return null;
        }

        return await this.model.findOneAndReplace(
            {
                _id: id,
                isDeleted: false
            },
            data,
            {
                new: true,
                runValidators: true
            }
        );
    }

    /**
     * Permanent Delete
     */
    async delete(id) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return null;
        }

        return await this.model.findByIdAndDelete(id);
    }

    /**
     * Soft Delete
     */
    async softDelete(id, deletedBy = null) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return null;
        }

        return await this.model.findOneAndUpdate(
            {
                _id: id,
                isDeleted: false
            },
            {
                isDeleted: true,
                deletedAt: new Date(),
                deletedBy
            },
            {
                new: true
            }
        );
    }

    /**
     * Restore Soft Deleted Record
     */
    async restore(id) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return null;
        }

        return await this.model.findOneAndUpdate(
            {
                _id: id,
                isDeleted: true
            },
            {
                isDeleted: false,
                deletedAt: null,
                deletedBy: null
            },
            {
                new: true
            }
        );
    }

    /**
     * Check existence
     */
    async exists(filter = {}, includeDeleted = false) {
        return await this.model.exists(
            this.buildFilter(filter, includeDeleted)
        );
    }

    /**
     * Count documents
     */
    async count(filter = {}, includeDeleted = false) {
        return await this.model.countDocuments(
            this.buildFilter(filter, includeDeleted)
        );
    }
    /**
 * Find all documents with pagination, sorting, populate & select
 */
async findAll(filter = {}, options = {}) {

    const {
        page = 1,
        limit = 10,
        sort = { createdAt: -1 },
        populate = "",
        select = "",
        includeDeleted = false,
        lean = true
    } = options;

    const currentPage = Math.max(parseInt(page) || 1, 1);

    const pageSize = Math.min(
        Math.max(parseInt(limit) || 10, 1),
        100
    );

    const skip = (currentPage - 1) * pageSize;

    const finalFilter = this.buildFilter(
        filter,
        includeDeleted
    );

    let query = this.model
        .find(finalFilter)
        .sort(sort)
        .skip(skip)
        .limit(pageSize);

    if (select) {
        query = query.select(select);
    }

    if (populate) {
        query = query.populate(populate);
    }

    if (lean) {
        query = query.lean();
    }

    const [data, total] = await Promise.all([

        query.exec(),

        this.model.countDocuments(finalFilter)

    ]);

    return {

        success: true,

        data,

        pagination: {

            page: currentPage,

            limit: pageSize,

            total,

            totalPages: Math.ceil(total / pageSize),

            hasNextPage:
                currentPage < Math.ceil(total / pageSize),

            hasPreviousPage:
                currentPage > 1

        }

    };

}
/**
 * Get first record
 */
async first(filter = {}, includeDeleted = false) {

    return await this.model
        .findOne(
            this.buildFilter(
                filter,
                includeDeleted
            )
        )
        .sort({ createdAt: 1 })
        .lean();

}

/**
 * Get latest record
 */
async last(filter = {}, includeDeleted = false) {

    return await this.model
        .findOne(
            this.buildFilter(
                filter,
                includeDeleted
            )
        )
        .sort({ createdAt: -1 })
        .lean();

}
/**
 * Get distinct values
 */
async distinct(field, filter = {}, includeDeleted = false) {

    return await this.model.distinct(

        field,

        this.buildFilter(
            filter,
            includeDeleted
        )

    );

}
/**
 * Find multiple documents by IDs
 */
async findByIds(ids = [], includeDeleted = false) {

    return await this.model.find(

        this.buildFilter(
            {
                _id: { $in: ids }
            },
            includeDeleted
        )

    );

}
/**
 * Return active records
 */
async active(filter = {}) {

    return await this.findAll(

        {

            ...filter,

            status: "ACTIVE"

        }

    );

}
/**
 * Return inactive records
 */
async inactive(filter = {}) {

    return await this.findAll(

        {

            ...filter,

            status: "INACTIVE"

        }

    );

}
/**
 * Search documents
 */
async search(
    keyword = "",
    fields = [],
    options = {}
) {

    const {
        page = 1,
        limit = 10,
        sort = { createdAt: -1 },
        populate = "",
        select = "",
        includeDeleted = false
    } = options;

    if (!keyword || fields.length === 0) {
        return this.findAll({}, options);
    }

    const regex = new RegExp(keyword, "i");

    const filter = {
        $or: fields.map(field => ({
            [field]: regex
        }))
    };

    return await this.findAll(filter, {
        page,
        limit,
        sort,
        populate,
        select,
        includeDeleted
    });

}

/**
 * Filter documents
 */
async filter(filters = {}, options = {}) {

    return await this.findAll(filters, options);

}

/**
 * Find with custom query
 */
async find(filter = {}, options = {}) {

    return await this.findAll(filter, options);

}

/**
 * Update multiple documents
 */
async updateMany(filter = {}, data = {}) {

    return await this.model.updateMany(
        this.buildFilter(filter),
        data
    );

}

/**
 * Delete multiple documents permanently
 */
async deleteMany(filter = {}) {

    return await this.model.deleteMany(filter);

}

/**
 * Soft delete multiple documents
 */
async softDeleteMany(filter = {}, deletedBy = null) {

    return await this.model.updateMany(

        this.buildFilter(filter),

        {
            isDeleted: true,
            deletedAt: new Date(),
            deletedBy
        }

    );

}

/**
 * Restore multiple documents
 */
async restoreMany(filter = {}) {

    return await this.model.updateMany(

        {
            ...filter,
            isDeleted: true
        },

        {
            isDeleted: false,
            deletedAt: null,
            deletedBy: null
        }

    );

}

/**
 * Bulk Insert
 */
async bulkCreate(data = []) {

    return await this.model.insertMany(data);

}

/**
 * Bulk Delete by IDs
 */
async bulkDelete(ids = []) {

    return await this.model.deleteMany({

        _id: {
            $in: ids
        }

    });

}

/**
 * Aggregate
 */
async aggregate(pipeline = []) {

    return await this.model.aggregate(pipeline);

}

/**
 * Execute MongoDB Transaction
 */
async withTransaction(callback) {

    const session = await mongoose.startSession();

    session.startTransaction();

    try {

        const result = await callback(session);

        await session.commitTransaction();

        session.endSession();

        return result;

    } catch (error) {

        await session.abortTransaction();

        session.endSession();

        throw error;

    }

}

/**
 * Execute Raw Query
 */
async raw(query) {

    return await query.exec();

}

/**
 * Get Model
 */
getModel() {

    return this.model;

}

}

module.exports = BaseRepository;