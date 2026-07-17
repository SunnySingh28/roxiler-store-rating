const jwt = require("jsonwebtoken");

exports.verifyToken = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            success: false,
            message: "Token Missing"
        });
    }

    const token = authHeader.split(" ")[1];

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (err) {

        return res.status(401).json({
            success: false,
            message: "Invalid Token"
        });

    }

};

exports.isAdmin = (req, res, next) => {

    if (req.user.role !== "ADMIN") {

        return res.status(403).json({
            success: false,
            message: "Admin Access Only"
        });

    }

    next();

};

exports.isOwner = (req, res, next) => {

    if (req.user.role !== "OWNER") {

        return res.status(403).json({
            success: false,
            message: "Store Owner Access Only"
        });

    }

    next();

};
