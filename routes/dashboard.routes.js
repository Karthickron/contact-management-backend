const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth.middleware");
const authorize = require("../middleware/authorize.middleware");

const {
    getDashboard
} = require("../controllers/dashboard.controller");

router.get(
    "/",
    auth,
    authorize(["Owner", "Manager", "Sales", "HR"]),
    getDashboard
);

module.exports = router;