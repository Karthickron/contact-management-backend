const Contact = require("../models/Contact");
const mongoose = require("mongoose");
const Category = require("../models/Category");

const createContact = async (req, res) => {
        try{
                const {
    firstName,
    lastName,
    email,
    phone,
    company,
    address,
    notes,
    group,
    favorite,
    categories
} = req.body;

            if (!firstName || !lastName || !phone) {
                return res.status(400).json({
                    success: false,
                    message: "First name, last name and phone are required."
                });
            }

            const contact = await Contact.create({
    firstName,
    lastName,
    email,
    phone,
    company,
    address,
    notes,
    group,
    favorite,
    categories,
    owner: req.user.id
});

            return res.status(201).json({
                success: true,
                message: "Contact created successfully",
                contact
            });
        }

catch (error) {
     return  res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const getContacts = async (req, res) => {
    try {

        const contacts = await Contact.find({
                     owner: req.user.id
        });
         return res.status(200).json({
            success: true,
            count: contacts.length,
            contacts
        });

        
    }
    
        catch (error) {
    return res.status(500).json({
        success: false,
        message: error.message
    });

    }
};

const getContactById = async (req, res) => {
    try {
    const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
        success: false,
        message: "Invalid contact ID"
    });
}
  const contact = await Contact.findOne({
    _id: id,
    owner: req.user.id
})
.populate("categories", "name color");
      
        if (!contact) {
    return res.status(404).json({
        success: false,
        message: "Contact not found"
    });
        }
        return res.status(200).json({
    success: true,
    contact
});
        }
 catch (error) {
    return res.status(500).json({
        success: false,
        message: error.message
    });
}

};


const updateContact = async (req, res) => {
    try {
        const { id } = req.params;
 
        if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
        success: false,
        message: "Invalid contact ID"
    });
}
        const {
    firstName,
    lastName,
    email,
    phone,
    company,
    address,
    notes,
    group,
    favorite,
    categories
} = req.body;

        const updateData = {
    firstName,
    lastName,
    email,
    phone,
    company,
    address,
    notes,
    group,
    favorite,
    categories
};
        const updatedContact = await Contact.findOneAndUpdate(
    {
        _id: id,
        owner: req.user.id
    },
    updateData,
    {
        new: true,
        runValidators: true
    }
        
   
);
        if (!updatedContact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found"
            });
        }

        return res.status(200).json({
    success: true,
    message: "Contact updated successfully",
    contact: updatedContact
});
    }

     catch (error) {
    return res.status(500).json({
        success: false,
        message: error.message
    });
};
}

const deleteContact = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID"
            });
        }

        const deletedContact = await Contact.findOneAndDelete({
            _id: id,
            owner: req.user.id
        });

        if (!deletedContact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Contact deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const searchContacts = async (req, res) => {
    try {

        const { keyword } = req.query;

        if (!keyword) {
            return res.status(400).json({
                success: false,
                message: "Search keyword is required"
            });
        }

        const contacts = await Contact.find({
            owner: req.user.id,
            $or: [
                {
                    firstName: {
                        $regex: keyword,
                        $options: "i"
                    }
                },
                {
                    lastName: {
                        $regex: keyword,
                        $options: "i"
                    }
                },
                {
                    email: {
                        $regex: keyword,
                        $options: "i"
                    }
                },
                {
                    company: {
                        $regex: keyword,
                        $options: "i"
                    }
                },
                {
                    phone: {
                        $regex: keyword,
                        $options: "i"
                    }
                }
            ]
        });

        return res.status(200).json({
            success: true,
            count: contacts.length,
            contacts
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const filterContacts = async (req, res) => {
    try {

        const { company } = req.query;

        if (!company) {
            return res.status(400).json({
                success: false,
                message: "Company is required"
            });
        }

        const contacts = await Contact.find({
            owner: req.user.id,
            company: company
        });

        return res.status(200).json({
            success: true,
            count: contacts.length,
            contacts
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const toggleFavorite = async (req, res) => {
    try {

        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID"
            });
        }

        const contact = await Contact.findOne({
            _id: id,
            owner: req.user.id
        });

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found"
            });
        }

        contact.favorite = !contact.favorite;

        await contact.save();

        return res.status(200).json({
            success: true,
            message: "Favorite status updated",
            favorite: contact.favorite,
            contact
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const getFavoriteContacts = async (req, res) => {
    try {

        const contacts = await Contact.find({
            owner: req.user.id,
            favorite: true
        });

        return res.status(200).json({
            success: true,
            count: contacts.length,
            contacts
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};



const getContactsByGroup = async (req, res) => {
    try {

        const { group } = req.params;

        const contacts = await Contact.find({
            owner: req.user.id,
            group: group
        });

        return res.status(200).json({
            success: true,
            count: contacts.length,
            contacts
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const assignCategories = async (req, res) => {

    try {

        const { id } = req.params;
        const { categories } = req.body;

        // Validate Contact ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID"
            });
        }

        // Validate categories array
        if (!Array.isArray(categories)) {
            return res.status(400).json({
                success: false,
                message: "Categories must be an array"
            });
        }

        // Find contact
        const contact = await Contact.findOne({
            _id: id,
            owner: req.user.id
        });

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found"
            });
        }

        // Verify all categories belong to this user
        const validCategories = await Category.find({
            _id: { $in: categories },
            owner: req.user.id
        });

        if (validCategories.length !== categories.length) {
            return res.status(400).json({
                success: false,
                message: "One or more categories are invalid"
            });
        }

        // Assign categories
        contact.categories = categories;

        await contact.save();

        return res.status(200).json({
            success: true,
            message: "Categories assigned successfully",
            contact
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


const getContactsByCategory = async (req, res) => {

    try {

        const { categoryId } = req.params;

        // Validate Category ID
        if (!mongoose.Types.ObjectId.isValid(categoryId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid category ID"
            });
        }

        // Check if category exists and belongs to logged-in user
        const category = await Category.findOne({
            _id: categoryId,
            owner: req.user.id
        });

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        // Find contacts belonging to this category
        const contacts = await Contact.find({
            owner: req.user.id,
            categories: categoryId
        }).populate("categories", "name color");

        return res.status(200).json({
            success: true,
            category: category.name,
            count: contacts.length,
            contacts
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};
module.exports = {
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
};