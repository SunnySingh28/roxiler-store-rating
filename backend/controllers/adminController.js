const { 
    getDashboardStats,
    getAllUsers,
    getAllStores,
    createUser,
    createStore,
    getUserById,
} = require("../models/adminModel");


exports.dashboard = async (req, res) => {
    try {
        const stats = await getDashboardStats();

        res.status(200).json({
            success: true,
            dashboard: stats,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard stats",
        });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const users = await getAllUsers(req.query);

        res.status(200).json({
            success: true,
            users,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch users",
        });
    }
};

exports.getStores = async (req, res) => {
    try {
        const stores = await getAllStores(req.query);

        res.status(200).json({
            success: true,
            stores,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch stores",
        });
    }
};

exports.addUser = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            address,
            role,
        } = req.body;

        if (!name || !email || !password || !address || !role) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        await createUser({
            name,
            email,
            password,
            address,
            role,
        });

        res.status(201).json({
            success: true,
            message: "User created successfully",
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to create user",
        });
    }
};

exports.addStore = async (req, res) => {
    try {
        const {
            name,
            email,
            address,
            owner_id,
        } = req.body;

        if (!name || !email || !address || !owner_id) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        await createStore({
            name,
            email,
            address,
            owner_id,
        });

        res.status(201).json({
            success: true,
            message: "Store created successfully",
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to create store",
        });
    }
};

exports.getUser = async (req, res) => {

    try {

        const user = await getUserById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.json({
            success: true,
            user
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};