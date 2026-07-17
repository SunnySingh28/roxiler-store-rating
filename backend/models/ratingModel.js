const db = require("../config/db");

exports.createRating = async (user_id, store_id, rating) => {

    const [result] = await db.execute(
        `INSERT INTO ratings(user_id, store_id, rating)
         VALUES(?,?,?)`,
        [user_id, store_id, rating]
    );

    return result;

};

exports.getUserRating = async (user_id, store_id) => {

    const [rows] = await db.execute(
        `SELECT * FROM ratings
         WHERE user_id=? AND store_id=?`,
        [user_id, store_id]
    );

    return rows[0];

};

exports.updateRating = async (user_id, store_id, rating) => {

    const [result] = await db.execute(
        `UPDATE ratings
         SET rating=?
         WHERE user_id=? AND store_id=?`,
        [rating, user_id, store_id]
    );

    return result;

};