const db = require("../config/db");

exports.getDashboardStats = async () => {
    const [[users]] = await db.execute(
        "SELECT COUNT(*) AS totalUsers FROM users"
    );

    const [[stores]] = await db.execute(
        "SELECT COUNT(*) AS totalStores FROM stores"
    );

    const [[ratings]] = await db.execute(
        "SELECT COUNT(*) AS totalRatings FROM ratings"
    );

    return {
        totalUsers: users.totalUsers,
        totalStores: stores.totalStores,
        totalRatings: ratings.totalRatings,
    };
};

exports.getAllUsers = async (filters) => {

    let query = `
        SELECT
            id,
            name,
            email,
            address,
            role
        FROM users
        WHERE 1=1
    `;

    const values = [];

    if (filters.name) {
        query += " AND name LIKE ?";
        values.push(`%${filters.name}%`);
    }

    if (filters.email) {
        query += " AND email LIKE ?";
        values.push(`%${filters.email}%`);
    }

    if (filters.address) {
        query += " AND address LIKE ?";
        values.push(`%${filters.address}%`);
    }

    if (filters.role) {
        query += " AND role = ?";
        values.push(filters.role);
    }

    const allowedSort = [
        "name",
        "email",
        "address",
        "role"
    ];

    const sort =
        allowedSort.includes(filters.sort)
            ? filters.sort
            : "id";

    const order =
        filters.order === "desc"
            ? "DESC"
            : "ASC";

    query += ` ORDER BY ${sort} ${order}`;

    const [users] = await db.execute(
        query,
        values
    );

    return users;
};

exports.getAllStores = async (filters) => {

    let query = `
        SELECT
            s.id,
            s.name,
            s.email,
            s.address,
            u.name AS owner_name,
            ROUND(AVG(r.rating),1) AS average_rating
        FROM stores s
        LEFT JOIN users u
            ON s.owner_id = u.id
        LEFT JOIN ratings r
            ON s.id = r.store_id
        WHERE 1=1
    `;

    const values = [];

    if (filters.name) {
        query += " AND s.name LIKE ?";
        values.push(`%${filters.name}%`);
    }

    if (filters.email) {
        query += " AND s.email LIKE ?";
        values.push(`%${filters.email}%`);
    }

    if (filters.address) {
        query += " AND s.address LIKE ?";
        values.push(`%${filters.address}%`);
    }

    query += `
        GROUP BY
            s.id,
            s.name,
            s.email,
            s.address,
            u.name
    `;

    const allowedSort = [
        "id",
        "name",
        "email",
        "address",
        "role"
    ];

    const sort = allowedSort.includes(filters.sort)
        ? `s.${filters.sort}`
        : "s.id";

    const order = filters.order === "desc"
        ? "DESC"
        : "ASC";

    query += ` ORDER BY ${sort} ${order}`;

    const [stores] = await db.execute(query, values);

    return stores;
};

const bcrypt = require("bcryptjs");

exports.createUser = async ({
    name,
    email,
    password,
    address,
    role,
}) => {

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.execute(
        `
        INSERT INTO users
        (name, email, password, address, role)
        VALUES (?, ?, ?, ?, ?)
        `,
        [
            name,
            email,
            hashedPassword,
            address,
            role,
        ]
    );

    return result;
};

exports.createStore = async ({
    name,
    email,
    address,
    owner_id,
}) => {

    const [result] = await db.execute(
        `
        INSERT INTO stores
        (name, email, address, owner_id)
        VALUES (?, ?, ?, ?)
        `,
        [
            name,
            email,
            address,
            owner_id,
        ]
    );

    return result;
};

exports.getUserById = async (id) => {

    const [users] = await db.execute(
        `
        SELECT
            u.id,
            u.name,
            u.email,
            u.address,
            u.role,
            ROUND(AVG(r.rating),1) AS average_rating
        FROM users u
        LEFT JOIN stores s
            ON u.id = s.owner_id
        LEFT JOIN ratings r
            ON s.id = r.store_id
        WHERE u.id = ?
        GROUP BY
            u.id,
            u.name,
            u.email,
            u.address,
            u.role
        `,
        [id]
    );

    return users[0];
};