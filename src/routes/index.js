router.use("/auth", require("../modules/auth/auth.routes"));
router.use("/users", require("../modules/users/user.routes"));
router.use("/products", require("../modules/products/product.routes"));
router.get("/health", healthController);

router.get("/version", versionController);

router.get("/", apiController);