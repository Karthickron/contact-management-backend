const Contact = require("../models/Contact");
const Category = require("../models/Category");

const getDashboard = async (req, res) => {

    try {

        // Total Contacts
        const totalContacts = await Contact.countDocuments({
            owner: req.user.id
        });

        // Favorite Contacts
        const favoriteContacts = await Contact.countDocuments({
            owner: req.user.id,
            favorite: true
        });

        // Recently Added
        const recentlyAdded = await Contact.find({
            owner: req.user.id
        })
        .sort({ createdAt: -1 })
        .limit(5)
        .select("firstName lastName email phone createdAt");

        // Recently Updated
        const recentlyUpdated = await Contact.find({
            owner: req.user.id
        })
        .sort({ updatedAt: -1 })
        .limit(5)
        .select("firstName lastName email phone updatedAt");

        const categorySummary = await Category.aggregate([
    {
        $match: {
            owner: req.user._id
        }
    },
    {
        $lookup: {
            from: "contacts",
            localField: "_id",
            foreignField: "categories",
            as: "contacts"
        }
    },
    {
        $project: {
            name: 1,
            color: 1,
            count: {
                $size: "$contacts"
            }
        }
    },
    {
        $sort: {
            count: -1
        }
    }
]);

        return res.status(200).json({
            success: true,
            dashboard: {
                totalContacts,
                favoriteContacts,
                recentlyAdded,
                recentlyUpdated,
                categorySummary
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
    getDashboard
};