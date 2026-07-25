const asyncHandler = require("../middleware/asyncHandler");

module.exports = (service) => ({

    getAll: asyncHandler(async (req, res) => {
        const data = await service.getAll();
        res.json({
            success: true,
            data
        });
    }),

    getById: asyncHandler(async (req, res) => {
        const data = await service.getById(req.params.id);

        res.json({
            success: true,
            data
        });
    }),

    create: asyncHandler(async (req, res) => {
        const data = await service.create(req.body);

        res.status(201).json({
            success: true,
            message: "Created successfully",
            data
        });
    }),

    update: asyncHandler(async (req, res) => {
        const data = await service.update(req.params.id, req.body);

        res.json({
            success: true,
            message: "Updated successfully",
            data
        });
    }),

    remove: asyncHandler(async (req, res) => {
        const data = await service.remove(req.params.id);

        res.json({
            success: true,
            message: "Deleted successfully",
            data
        });
    }),

    search: asyncHandler(async (req, res) => {
        const criteria = req.query.criteria;

        const data = await service.search(criteria);

        res.json({
            success: true,
            data
        });
    })

});