const mysql = require("mysql2/promise")
const dotenv = require("dotenv")

dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 10,
    waitForConnections: true
})

async function getAllUsers() {
    try {
        const sql = "SELECT * FROM users"
        const [rows] = await db.execute(sql)
        return rows
    } catch(err) {
        console.log(err)
    }
}

// 2. Get user by ID
async function getUserById(userId) {
    try {
        const sql = "SELECT * FROM users WHERE id = ?"
        const [rows] = await db.execute(sql, [userId])
        return rows
    } catch(err) {
        console.log(err)
    }
}

async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM users WHERE email = ?"
        const [rows] = await db.execute(sql, [email])
        return rows
    } catch(err) {
        console.log(err)
    }
}

async function createUsers(
    name,
    email,
    password,
    phone,
    designation,
    role
) {
    try {
        const sql = `INSERT INTO users
        (name, email, password, phone, designation, role)
        VALUES (?, ?, ?, ?, ?, ?)`

        const [result] = await db.execute(sql, [
            name,
            email,
            password,
            phone,
            designation,
            role
        ])

        return result.affectedRows

    } catch(err) {
        console.log(err)
    }
}

async function updateUsers(
    userId,
    name,
    phone,
    designation
) {
    try {
        const sql = `UPDATE users
        SET name = ?, phone = ?, designation = ?
        WHERE id = ?`

        const [result] = await db.execute(sql, [
            name,
            phone,
            designation,
            userId
        ])

        return result.affectedRows

    } catch(err) {
        console.log(err)
    }
}

async function updateUserStatus(userId, status) {
    try {
        const sql = `UPDATE users
        SET status = ?
        WHERE id = ?`

        const [result] = await db.execute(sql, [
            status,
            userId
        ])

        return result.affectedRows

    } catch(err) {
        console.log(err)
    }
}

async function deleteUsers(userId) {
    try {
        const sql = "DELETE FROM users WHERE id = ?"

        const [result] = await db.execute(sql, [userId])

        return result.affectedRows

    } catch(err) {
        console.log(err)
    }
}

async function main() {
    try {

        // Get all users
        const rows = await getAllUsers()
        console.log("All Users:")
        console.log(rows)

        console.log("-----------------------------------")

        // Get user by ID
        const rows1 = await getUserById(101)
        console.log("User By ID:")
        console.log(rows1)

        console.log("-----------------------------------")

        // Get user by email
        const rows2 = await getUserByEmail(
            "nilesh@gmail.com"
        )

        console.log("User By Email:")
        console.log(rows2)

        console.log("-----------------------------------")

        const res = await updateUsers(
            103,
            "Bhargavi",
            "5689231245",
            "Customer"
        )

        console.log("No. of rows affected after updateUser():", res)

        console.log("-----------------------------------")

        // Update user status
        const res1 = await updateUserStatus(104, "active")

        console.log("No. of rows affected after updateUserStatus():", res1)

        console.log("-----------------------------------")


    } catch(err) {
        console.log("ERROR:", err)
    } finally {
        await db.end()
    }
}

main()