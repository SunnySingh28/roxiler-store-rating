const express = require("express");
const router = express.Router();

const { 
    dashboard,
    getUsers,
    getStores,
    addUser,
    addStore,
    getUser,
} = require("../controllers/adminController");

const {
    verifyToken,
    isAdmin,
} = require("../middleware/authMiddleware");

const {
    validateUser,
} = require("../middleware/validationMiddleware");

// Admin Dashboard
router.get("/dashboard", verifyToken, isAdmin, dashboard);

router.get("/users", verifyToken, isAdmin, getUsers);

router.get("/stores", verifyToken, isAdmin, getStores);

router.get(
    "/users/:id",
    verifyToken,
    isAdmin,
    getUser
);

router.post("/users", verifyToken, isAdmin, validateUser,addUser);

router.post("/stores", verifyToken, isAdmin, addStore);

module.exports = router;