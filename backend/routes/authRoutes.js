const express = require("express");
const router = express.Router();

const {
    register,
    login,
    changePassword,
} = require("../controllers/authController");

const {
    verifyToken,
    isAdmin
} = require("../middleware/authMiddleware");

const {
    validateUser,
} = require("../middleware/validationMiddleware");

router.post("/register", validateUser,register);
router.post("/login", login);
router.put("/change-password", verifyToken, changePassword);
router.get(
    "/admin",
    verifyToken,
    isAdmin,
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome Admin"
        });
    }
);

module.exports = router;