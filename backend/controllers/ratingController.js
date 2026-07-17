const {
    createRating,
    getUserRating,
    updateRating
} = require("../models/ratingModel");

exports.submitRating = async (req, res) => {

    try {

        const user_id = req.user.id;
        const { store_id, rating } = req.body;

        if (rating < 1 || rating > 5) {
            return res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5"
            });
        }

        const existing = await getUserRating(user_id, store_id);

        if (existing) {

            await updateRating(user_id, store_id, rating);

            return res.json({
                success: true,
                message: "Rating Updated Successfully"
            });

        }

        await createRating(user_id, store_id, rating);

        res.status(201).json({
            success: true,
            message: "Rating Submitted Successfully"
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};