const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");
const authorize = require("../middleware/authorize.middleware");
const {
    createCategory,
    getCategories,
    updateCategory,
    deleteCategory
} = require("../controllers/category.controller");

router.post(
    "/",
    auth,
    authorize(["Owner", "Manager"]),
    createCategory
);

router.get(
    "/",
    auth,
    authorize(["Owner", "Manager", "Sales", "HR"]),
    getCategories
);

router.put(
    "/:id",
    auth,
    authorize(["Owner", "Manager"]),
    updateCategory
);

router.delete(
    "/:id",
    auth,
    authorize(["Owner"]),
    deleteCategory
);
module.exports = router;