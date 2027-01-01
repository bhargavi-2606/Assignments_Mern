const bcrypt = require('bcrypt')
const express = require('express')
const db = require('./db')
const router = express.Router()
const jwt = require('jsonwebtoken')
require('dotenv').config()
const {success, error} = require('./util')

router.post("/signup", async (req, res) => {
    try {
        const { name, email, password, role } = req.body

        // Check whether user already exists
        const sql1 = "SELECT * FROM users WHERE email=?"
        const [rows] = await db.execute(sql1, [email])

        if (rows.length > 0) {
            return res.json(error("Email already registered"))
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Insert user into database
        const sql2 = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)"

        await db.execute(sql2, [
            name,
            email,
            hashedPassword,
            role
        ])

        res.json(success("User registered successfully"))

    } catch (err) {
        console.log(err)
        res.status(500).json(error("Something went wrong"))
    }
})
router.post("/signin", async (req, res) => {
    // get email & passwd from req body validate it in database
    const {email, password} = req.body
    const sql = "SELECT * FROM users WHERE email=?"
    const [rows] = await db.execute(sql, [email])
    // if no user found in db for given email, return error
    if (rows.length == 0) {
        res.json(error("Invalid email or password"))
        return
    }

    const user = rows[0]
    const isMatch = await bcrypt.compare(password,user.password)
    if(isMatch) {
        // if password match, create jwt token and return it to client
        const token = jwt.sign(
            {id: user.id, role: user.role},
             process.env.JWT_SECRET
        )

        res.json(success({token, id: user.id, name: user.name, email: user.email}))
    } else
        // if password doesn't match, return error
        res.json(error("Invalid email or password"))
})

module.exports = router
