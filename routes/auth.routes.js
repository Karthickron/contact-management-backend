const express = require("express");
const router = express.Router();

const {
    register,
    login,
    forgotPassword,
    resetPassword,
    changePassword,
    logout,
    uploadProfileImage,
    updateProfile,
    getProfile
} = require("../controllers/auth.controller");

const auth = require("../middleware/auth.middleware");
//const upload = require("../middleware/upload.middleware");

const upload = require("../middleware/upload.middleware");


// Public Routes
router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.put(
    "/change-password",
    auth,
    changePassword
);
router.put(
    "/profile",
    auth,
    updateProfile
);
router.post("/logout", auth, logout);
// Protected Route
router.get(
    "/profile",
    auth,
    getProfile
);


//Upload Profile Image
router.post(
    "/upload-profile",
    auth,
    upload.single("profileImage"),
    uploadProfileImage
);

module.exports = router;