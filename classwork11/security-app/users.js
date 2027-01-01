const express = require('express')
const db = require('./db')
const router=express.Router()
const jwt = require('jsonwebtoken')
require ('dotenv').config()
const{success,error} = require('./util')
const {authenticate,authorize} = require('./auth')
const bcrypt = require('bcrypt')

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

router.post("/signin", async(req,res)=>{

    const{email, password} = req.body
    const sql="select * from users where email=?"
    const[rows] = await db.execute(sql,[email])
    if(rows.length == 0){
        res.json(error("invalid email or password"))
        return
    }

    const user = rows[0]
    const encPasswd = user.password
    const isMatched = await bcrypt.compare(password,encPasswd)
    if(isMatched){
        const token = jwt.sign({id:user.id, role:user.role},process.env.JWT_SECRET)
        res.json(success({token, id:user.id,name:user.name,email:user.email}))
    }else
        res.json(error('Invalid email or password'))
})

router.patch("/changepasswd/:newpasswd", authenticate, async(req,res)=>{
    const sql = "update users set password=? where id=?"
    const encPasswd = await bcrypt.hash(req.params.newpasswd,10)
    const [results] = await db.execute(sql,[encPasswd,req.user.id])
    res.json(success(`password changed: ${results.affectedRows}`))
})

router.get("/profile", authenticate , async(req,res) => {
    const sql = "select * from users where id=?"
    const [rows] = await db.execute(sql, [req.user.id])
    const user = {...rows[0],password:"*********"}

    res.json(user)
})

module.exports = router
