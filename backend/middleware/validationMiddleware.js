exports.validateUser = (req, res, next) => {

    const { name, email, password, address } = req.body;

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const passwordRegex =
        /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/;

    if (name && (name.length < 20 || name.length > 60)) {
        return res.status(400).json({
            success: false,
            message: "Name must be between 20 and 60 characters"
        });
    }

    if (address && address.length > 400) {
        return res.status(400).json({
            success: false,
            message: "Address cannot exceed 400 characters"
        });
    }

    if (email && !emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Invalid email format"
        });
    }

    if (password && !passwordRegex.test(password)) {
        return res.status(400).json({
            success: false,
            message:
                "Password must be 8-16 characters and include one uppercase letter and one special character"
        });
    }

    next();
};