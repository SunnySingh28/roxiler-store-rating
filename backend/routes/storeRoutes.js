const express = require("express");
const router = express.Router();

const {
    createStore,
    getAllStores,
    searchStores
} = require("../controllers/storeController");

const {
    verifyToken,
    isAdmin,
    isOwner
} = require("../middleware/authMiddleware");

const {
    ownerDashboard
} = require("../controllers/storeController");

router.post(
    "/",
    verifyToken,
    isAdmin,
    createStore
);



router.get(
    "/",
    verifyToken,
    getAllStores
);

router.get(
    "/owner",
    verifyToken,
    isOwner,
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome Store Owner"
        });
    }
);
module.exports = router;

router.get(
    "/my-stores",
    verifyToken,
    isOwner,
    ownerDashboard
);

router.get(
    "/search",
    verifyToken,
    searchStores
);
router.get(
    "/owner-dashboard",
    verifyToken,
    isOwner,
    ownerDashboard
);