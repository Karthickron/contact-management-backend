
const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
       trim: true,
        lowercase: true
    },

    phone: {
    type: String,
    required: true,
    trim: true
    },
     company: {
      type: String,
    },
     address: {
      type: String,
    },
     notes: {
      type: String,
    },

    group: {
        type: String,
        trim: true,
        default: "General"
},

    categories: {
    type: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category"
    }],
    default: []
},
    favorite: {
    type: Boolean,
    default: false
},
    owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
    },

    },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Contact", contactSchema);