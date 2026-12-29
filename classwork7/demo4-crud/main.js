const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_APPDB,
            connectionLimit: 10,
            waitForConnections: true
        })

async function getAllUsers() {
    try {
        const [rows] = await db.execute("SELECT * FROM users")
        return rows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM users WHERE email = ?"
        const [rows] = await db.execute(sql, [email])
        return rows[0] || null
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function updatePassword(userId, newPasswd) {
    try {
        const sql = "UPDATE users SET passwd=? WHERE id=?"
        const [result] = await db.execute(sql, [newPasswd, userId])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function main() {
    try {

        const count = await updatePassword(2,'admin#123')
        console.log("Passwords changed:", count)
        //const uname = await getUserByEmail('nilesh@gmail.com')
        //console.log("Username by email:", uname)
    } catch(err) {
        console.log("ERROR: ", err)
    } finally {
        await db.end()
    }
}

main()















