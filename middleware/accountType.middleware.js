const allowBusiness = (req, res, next) => {

    if (req.user.accountType !== "Business") {
        return res.status(403).json({
            success: false,
            message: "Business account required"
        });
    }

    next();

};

module.exports = allowBusiness;