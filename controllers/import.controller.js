const fs = require("fs");
const csv = require("csv-parser");

const Contact = require("../models/Contact");
const Category = require("../models/Category");

const importContacts = async (req, res) => {

    console.log("Body:", req.body);
    console.log("File:", req.file);

    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "Please upload a CSV file"
        });
    }

    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a CSV file"
            });
        }

        const results = [];

        fs.createReadStream(req.file.path)
            .pipe(csv())
            .on("data", (data) => {

                results.push(data);

            })
           .on("end", async () => {

    let imported = 0;
    let skipped = 0;
    let errors = [];

    for (let i = 0; i < results.length; i++) {

        const row = results[i];

        // Required fields
        if (
            !row.FirstName ||
            !row.LastName ||
            !row.Phone
        ) {

            skipped++;

            errors.push(`Row ${i + 1}: Required fields missing`);

            continue;
        }

        // Check duplicate phone for this user
        const existingContact = await Contact.findOne({
            owner: req.user.id,
            phone: row.Phone
        });

        if (existingContact) {

            skipped++;

            errors.push(`Row ${i + 1}: Phone already exists`);

            continue;
        }

        await Contact.create({

            firstName: row.FirstName,
            lastName: row.LastName,
            email: row.Email,
            phone: row.Phone,
            company: row.Company,
            address: row.Address,
            notes: row.Notes,
            favorite:
                row.Favorite === "true",

            group:
                row.Group || "General",

            owner: req.user.id

        });

        imported++;

    }

    return res.status(200).json({

        success: true,
        message: "Import completed",

        imported,
        skipped,
        errors

    });

});

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    importContacts
};