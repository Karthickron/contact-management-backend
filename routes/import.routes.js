const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth.middleware");
const authorize = require("../middleware/authorize.middleware");
const upload = require("../middleware/upload.middleware");

const {
    importContacts
} = require("../controllers/import.controller");

router.post(
    "/contacts",
    auth,
    authorize(["Owner", "Manager"]),
    upload.single("file"),
    importContacts
);

module.exports = router;