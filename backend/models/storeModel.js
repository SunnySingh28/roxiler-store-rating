const db = require("../config/db");

exports.createStore = async (name, email, address, ownerId) => {

    const [result] = await db.execute(
        `INSERT INTO stores (name, email, address, owner_id)
         VALUES (?, ?, ?, ?)`,
        [name, email, address, ownerId]
    );

    return result;
};

exports.getAllStores = async (userId) => {

    const [rows] = await db.execute(`
        SELECT
            s.id,
            s.name,
            s.email,
            s.address,
            s.owner_id,
            ROUND(AVG(r.rating),1) AS average_rating,
            (
                SELECT rating
                FROM ratings
                WHERE user_id = ?
                AND store_id = s.id
            ) AS user_rating
        FROM stores s
        LEFT JOIN ratings r
        ON s.id = r.store_id
        GROUP BY s.id
    `, [userId]);

    return rows;
};

exports.getOwnerStores = async (owner_id) => {

    const [rows] = await db.execute(`
        SELECT
            s.id,
            s.name,
            ROUND(AVG(r.rating),1) AS average_rating,
            COUNT(r.id) AS total_ratings
        FROM stores s
        LEFT JOIN ratings r
        ON s.id=r.store_id
        WHERE s.owner_id=?
        GROUP BY s.id
    `,[owner_id]);

    return rows;
};

exports.getStoreById = async (id) => {

    const [rows] = await db.execute(
        "SELECT * FROM stores WHERE id=?",
        [id]
    );

    return rows[0];
};

exports.searchStores = async (keyword, userId) => {

    const [rows] = await db.execute(
        `
        SELECT
            s.id,
            s.name,
            s.email,
            s.address,
            ROUND(AVG(r.rating),1) AS average_rating,
            (
                SELECT rating
                FROM ratings
                WHERE user_id = ?
                AND store_id = s.id
            ) AS user_rating
        FROM stores s
        LEFT JOIN ratings r
        ON s.id = r.store_id
        WHERE
            s.name LIKE ?
            OR s.email LIKE ?
            OR s.address LIKE ?
        GROUP BY s.id
        `,
        [
            userId,
            `%${keyword}%`,
            `%${keyword}%`,
            `%${keyword}%`
        ]
    );

    return rows;
};

exports.getOwnerDashboard = async (ownerId) => {

    const [rows] = await db.execute(
        `
        SELECT
            s.id,
            s.name AS store_name,
            ROUND(AVG(r.rating),1) AS average_rating,
            u.name AS user_name,
            u.email,
            r.rating
        FROM stores s
        LEFT JOIN ratings r
            ON s.id = r.store_id
        LEFT JOIN users u
            ON r.user_id = u.id
        WHERE s.owner_id = ?
        GROUP BY
            s.id,
            s.name,
            u.id,
            u.name,
            u.email,
            r.rating
        ORDER BY u.name ASC
        `,
        [ownerId]
    );

    return rows;
};