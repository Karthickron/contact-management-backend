const Contact = require("../models/Contact");

const getBusinessDashboard = async (req, res) => {

    try {

        const owner = req.user.id;

        const totalContacts = await Contact.countDocuments({
            owner
        });

        const customers = await Contact.countDocuments({
            owner,
            contactType: "Customer"
        });

        const suppliers = await Contact.countDocuments({
            owner,
            contactType: "Supplier"
        });

        const employees = await Contact.countDocuments({
            owner,
            contactType: "Employee"
        });

        const favorites = await Contact.countDocuments({
            owner,
            favorite: true
        });

        return res.status(200).json({
            success: true,
            dashboard: {
                totalContacts,
                customers,
                suppliers,
                employees,
                favorites
            }
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    getBusinessDashboard
};