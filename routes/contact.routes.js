const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const authorize = require("../middleware/authorize.middleware");

const {
    createContact,
    getContacts,
    getContactById,
    updateContact,
    deleteContact,
    searchContacts,
    filterContacts,
    toggleFavorite,
    getFavoriteContacts,
    getContactsByGroup,
    assignCategories,
    getContactsByCategory
} = require("../controllers/contact.controller");


// Create Contact
router.post(
    "/",
    auth,
    authorize(["Owner", "Manager", "Sales"]),
    createContact
);
router.get(
    "/",
    auth,
    authorize(["Owner", "Manager", "Sales", "HR"]),
    getContacts
);
router.get(
    "/search",
    auth,
    authorize(["Owner", "Manager", "Sales", "HR"]),
    searchContacts
);
router.get(
    "/filter",
    auth,
    authorize(["Owner", "Manager", "Sales", "HR"]),
    filterContacts
);
router.get(
    "/favorites",
    auth,
    authorize(["Owner", "Manager", "Sales", "HR"]),
    getFavoriteContacts
);


router.get(
    "/group/:group",
    auth,
    authorize(["Owner", "Manager", "Sales", "HR"]),
    getContactsByGroup
);

router.get(
    "/category/:categoryId",
    auth,
    authorize(["Owner", "Manager", "Sales", "HR"]),
    getContactsByCategory
);

router.patch(
    "/:id/categories",
    auth,
    authorize(["Owner", "Manager", "Sales"]),
    assignCategories
);

router.get(
    "/:id",
    auth,
    authorize(["Owner", "Manager", "Sales", "HR"]),
    getContactById
);
router.patch(
    "/:id/favorite",
    auth,
    authorize(["Owner", "Manager", "Sales", "HR"]),
    toggleFavorite
);
router.put(
    "/:id",
    auth,
    authorize(["Owner", "Manager", "Sales"]),
    updateContact
);
router.delete(
    "/:id",
    auth,
    authorize(["Owner"]),
    deleteContact
);



module.exports = router;