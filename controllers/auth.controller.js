const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const register = async (req, res) => {
    try {
        const { name, email, password, accountType,role } = req.body;

        if (!name || !email || !password)
        {
            return res.status(400).json({ 
                success: false,
                message: 'All fields are required' });
        }
        
        
        
        const existingUser = await User.findOne({ email });
        
            if (existingUser) {
                return res.status(409).json(
                { success: false,
                message: 'Email already registered' }
            )}
        
            
        const hashedPassword = await bcrypt.hash(password, 10);

        const assignedRole =
        accountType === "Business"
            ? "Owner"
            : "Owner";

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            accountType,
            role: assignedRole
        });
       
        const token = jwt.sign(
                {
                    id: user._id,
                    email: user.email,
                    accountType: user.accountType,
                    role: user.role
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "7d",
                }
            );

       res.status(201).json({
                        success: true,
                        message: "User registered successfully",
                        token,
                        user: {
                            id: user._id,
                            name: user.name,
                            email: user.email,
                            accountType: user.accountType,
                            role: user.role
                        }
                    });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const login = async (req, res) => {
    try {

        const { email, password, accountType, role } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                        success: false,
                        message: "Email and password are required"
                    });
                }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
                            password,
                            user.password
                        );
        
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                accountType: user.accountType,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d",
            }
        );

        return res.status(200).json({
                success: true,
                message: "Login successful",
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    accountType: user.accountType,
                    role: user.role
                }
            });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const forgotPassword = async (req, res) => {
    try {

        const { email } = req.body;

        // Check if email is provided
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        // Find user by email
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Generate secure reset token
        const resetToken = crypto.randomBytes(32).toString("hex");

        // Token expires in 15 minutes
        const resetPasswordExpires = Date.now() + 15 * 60 * 1000;

        // Save token and expiry
        user.resetPasswordToken = resetToken;
        user.resetPasswordExpires = resetPasswordExpires;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password reset token generated successfully",
            resetToken,
            expiresAt: user.resetPasswordExpires
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const resetPassword = async (req, res) => {

    try {

        const { token, password } = req.body;

        // Validate input
        if (!token || !password) {
            return res.status(400).json({
                success: false,
                message: "Token and new password are required"
            });
        }

        // Find user by token
        const user = await User.findOne({
            resetPasswordToken: token
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid reset token"
            });
        }

        // Check token expiry
        if (user.resetPasswordExpires < Date.now()) {

            return res.status(400).json({
                success: false,
                message: "Reset token has expired"
            });

        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Update password
        user.password = hashedPassword;

        // Clear reset fields
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password reset successfully"
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const logout = async (req, res) => {

    return res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });

};

const uploadProfileImage = async (req, res) => {
    try {

        // Check if file exists
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        // Update logged-in user's profile image
        const user = await User.findByIdAndUpdate(
            req.user.id,
            {
                profileImage: req.file.filename
            },
            {
                new: true
            }
        );

        return res.status(200).json({
            success: true,
            message: "Profile image uploaded successfully",
            profileImage: user.profileImage,
            user
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const changePassword = async (req, res) => {

    try {

        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Current password and new password are required"
            });
        }

        // Find logged-in user
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Compare current password
        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Current password is incorrect"
            });
        }

        // Prevent using the same password
        if (currentPassword === newPassword) {
            return res.status(400).json({
                success: false,
                message: "New password must be different from current password"
            });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password changed successfully"
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const updateProfile = async (req, res) => {

    try {

        const {
            name,
            phone
        } = req.body;

        const user = await User.findByIdAndUpdate(

            req.user.id,

            {
                name,
                phone
            },

            {
                new: true
            }

        ).select("-password");

        return res.status(200).json({

            success: true,
            message: "Profile updated successfully",
            user

        });

    } catch (error) {

        return res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


const getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id)
            .select("-password");

        return res.status(200).json({
            success: true,
            user
        });

    }

    catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    register,
    login,
    forgotPassword,
    resetPassword,
    changePassword,
    logout,
    uploadProfileImage,
    updateProfile,
    getProfile
};