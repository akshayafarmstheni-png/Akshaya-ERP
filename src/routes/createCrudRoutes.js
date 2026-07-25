const express = require("express");

module.exports = function(controller) {

    const router = express.Router();

    router.get("/", controller.getAll);

    router.get("/search", controller.search);

    router.get("/:id", controller.getById);

    router.post("/", controller.create);

    router.put("/:id", controller.update);

    router.delete("/:id", controller.remove);

    return router;
};