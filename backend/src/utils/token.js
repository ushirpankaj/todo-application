const jwt = require('jsonwebtoken')
const crypto = require('crypto')

const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET
const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET

const generateAccessToken = (userId, sessionId) => {
    return jwt.sign(
        {
            sub: userId.toString(),
            sid: sessionId.toString(),
            type: 'access',
        },
        ACCESS_SECRET,
        {
            expiresIn: '15m',
            algorithm: 'HS256',
        },
    )
}

const generateRefreshToken = (userId, sessionId) => {
    return jwt.sign(
        {
            sub: userId.toString(),
            sid: sessionId.toString(),
            type: 'refresh',
        },
        REFRESH_SECRET,
        {
            expiresIn: '7d',
            algorithm: 'HS256',
        },
    )
}

const hashToken = (token) => {
    return crypto.createHash('sha256').update(token).digest('hex')
}

module.exports = {
    generateAccessToken,
    generateRefreshToken,
    hashToken,
}
