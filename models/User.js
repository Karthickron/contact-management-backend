
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
    type: String
},

    accountType: {
        type: String,
        enum: ["Personal", "Business"],
        default: "Personal"
},
    role: {
    type: String,
    enum: ["Owner", "Manager", "Sales", "HR"],
    default: "Owner"
},
    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    profileImage: {
      type: String,
      default: "",
    },
    resetPasswordToken: {
    type: String
    },

    resetPasswordExpires: {
        type: Date
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);