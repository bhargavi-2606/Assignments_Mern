
const jwt = require('jsonwebtoken')
require('dotenv').config()
const { success, error } = require('./util')

const authenticate = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader) {
            return res.status(401).json(error("Token not provided"))
        }

        const token = authHeader.split(" ")[1]

        if (!token) {
            return res.status(401).json(error("Invalid token"))
        }

        req.user = jwt.verify(token, process.env.JWT_SECRET)

        console.log("new.req:", req.url, "by user", req.user)

        next()

    } catch (err) {
        return res.status(401).json(error(err.message))
    }
}

const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json(error("Forbidden"))
        }

        next()
    }
}

module.exports = { authenticate, authorize }
