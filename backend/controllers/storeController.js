const Store = require("../models/storeModel");

const {
    searchStores,
    getOwnerDashboard,
} = require("../models/storeModel");

exports.createStore = async (req, res) => {
    try {

        const { name, email, address, owner_id } = req.body;

        if (!name || !email || !address || !owner_id) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        await Store.createStore(
            name,
            email,
            address,
            owner_id
        );

        res.status(201).json({
            success: true,
            message: "Store Created Successfully"
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};

exports.getAllStores = async (req, res) => {

    try {

        const stores = await Store.getAllStores(req.user.id);

        res.json({
            success: true,
            stores
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

exports.ownerDashboard = async (req,res)=>{

    try{

        const stores=await Store.getOwnerStores(req.user.id);

        res.json({
            success:true,
            stores
        });

    }catch(err){

        console.log(err);

        res.status(500).json({
            success:false,
            message:"Server Error"
        });

    }

};

exports.searchStores = async (req, res) => {

    try {

        const keyword = req.query.search || "";

        const stores = await searchStores(
            keyword,
            req.user.id
        );

        res.json({
            success: true,
            stores
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

exports.ownerDashboard = async (req, res) => {

    try {

        const data = await getOwnerDashboard(req.user.id);

        const averageRating =
            data.length > 0
                ? data[0].average_rating
                : 0;

        res.json({
            success: true,
            averageRating,
            ratings: data
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};