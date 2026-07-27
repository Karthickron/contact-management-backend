
const mongoose = require("mongoose");
const Category = require("../models/Category");
const Contact = require("../models/Contact");

const createCategory = async (req, res) => {
    try {

        const { name, color } = req.body;

        // Validation
        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Category name is required"
            });
        }

        // Check duplicate category for the same user
        const existingCategory = await Category.findOne({
            owner: req.user.id,
            name: name.trim()
        });

        if (existingCategory) {
            return res.status(409).json({
                success: false,
                message: "Category already exists"
            });
        }

        const category = await Category.create({
            name: name.trim(),
            color,
            owner: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: "Category created successfully",
            category
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const getCategories = async (req, res) => {

    try {

        const categories = await Category.find({
            owner: req.user.id
        }).sort({ name: 1 });

        return res.status(200).json({
            success: true,
            count: categories.length,
            categories
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const updateCategory = async (req, res) => {

    try {

        const { id } = req.params;
        const { name, color } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid category ID"
            });
        }

        // Check duplicate name (excluding current category)
        const existingCategory = await Category.findOne({
            _id: { $ne: id },
            owner: req.user.id,
            name: { $regex: `^${name.trim()}$`, $options: "i" }
        });

        if (existingCategory) {
            return res.status(409).json({
                success: false,
                message: "Category already exists"
            });
        }

        const category = await Category.findOneAndUpdate(
            {
                _id: id,
                owner: req.user.id
            },
            {
                name: name.trim(),
                color
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Category updated successfully",
            category
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


const deleteCategory = async (req, res) => {

    try {

        const { id } = req.params;

        // Validate ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid category ID"
            });
        }

        // Check if category exists
        const category = await Category.findOne({
            _id: id,
            owner: req.user.id
        });

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        // Remove this category from all contacts
        await Contact.updateMany(
            {
                owner: req.user.id,
                categories: id
            },
            {
                $pull: {
                    categories: id
                }
            }
        );

        // Delete category
        await Category.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Category deleted successfully"
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    createCategory,
    getCategories,
    updateCategory,
    deleteCategory
};