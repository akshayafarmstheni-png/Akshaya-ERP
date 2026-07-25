const express = require("express");

function BaseCrudRouter(controller) {

    const router = express.Router();

    /**
     * ===========================================================
     * BASIC CRUD
     * ===========================================================
     */

    router.post("/", controller.create);

    router.get("/", controller.findAll);

    router.get("/:id", controller.findById);

    router.put("/:id", controller.update);

    router.patch("/:id", controller.update);

    router.delete("/:id", controller.delete);

    /**
     * ===========================================================
     * SEARCH
     * ===========================================================
     */

    router.get("/search/list", controller.search);

    router.post("/filter", controller.filter);

    /**
     * ===========================================================
     * SOFT DELETE
     * ===========================================================
     */

    router.patch("/:id/soft-delete", controller.softDelete);

    router.patch("/:id/restore", controller.restore);

    /**
     * ===========================================================
     * INFORMATION
     * ===========================================================
     */

    router.get("/count/all", controller.count);

    router.post("/exists", controller.exists);

    router.get("/first/record", controller.first);

    router.get("/last/record", controller.last);

    router.get("/distinct/:field", controller.distinct);

    /**
     * ===========================================================
     * BULK OPERATIONS
     * ===========================================================
     */

    router.post("/bulk/create", controller.bulkCreate);

    router.delete("/bulk/delete", controller.bulkDelete);

    /**
     * ===========================================================
     * AGGREGATE
     * ===========================================================
     */

    router.post("/aggregate", controller.aggregate);

    return router;

}

module.exports = BaseCrudRouter;