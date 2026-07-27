const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth.middleware");
const allowBusiness = require("../middleware/accountType.middleware");
const authorize = require("../middleware/authorize.middleware");

const {
    getBusinessDashboard
} = require("../controllers/business.controller");

router.get(
    "/dashboard",
    auth,
    allowBusiness,
    authorize(["Owner", "Manager"]),
    getBusinessDashboard
);

module.exports = router;