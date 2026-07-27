const Contact = require("../models/Contact");
const { Parser } = require("json2csv");

const exportContacts = async (req, res) => {

    try {

        const contacts = await Contact.find({
            owner: req.user.id
        })
        .populate("categories", "name")
        .lean();

        if (contacts.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No contacts found"
            });
        }

        const formattedContacts = contacts.map(contact => ({
            FirstName: contact.firstName,
            LastName: contact.lastName,
            Email: contact.email,
            Phone: contact.phone,
            Company: contact.company,
            Address: contact.address,
            Favorite: contact.favorite,
            Group: contact.group,
            Categories: contact.categories?.map(category => category.name).join(", ") || "",
            Notes: contact.notes
        }));

        const parser = new Parser();

        const csv = parser.parse(formattedContacts);

        res.header("Content-Type", "text/csv");

        res.attachment("contacts.csv");

        return res.send(csv);

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    exportContacts
};