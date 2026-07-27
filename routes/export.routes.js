const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth.middleware");

const authorize = require("../middleware/authorize.middleware");

const {
    exportContacts
} = require("../controllers/export.controller");

router.get(
    "/contacts",
    auth,
    authorize(["Owner", "Manager"]),
    exportContacts
);

module.exports = router;