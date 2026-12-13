const jwt = require('jsonwebtoken')
const Session = require('../models/Session')

const authenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Access token required',
            })
        }

        const token = authHeader.split(' ')[1]

        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, {
            algorithms: ['HS256'],
        })

        if (decoded.type !== 'access') {
            return res.status(401).json({
                message: 'Invalid token type',
            })
        }

        // Check session validity
        const session = await Session.findOne({
            _id: decoded.sid,
            userId: decoded.sub,
            revokedAt: null,
            expiresAt: { $gt: new Date() },
        })

        if (!session) {
            return res.status(401).json({
                message: 'Session revoked or expired',
            })
        }

        req.user = {
            id: decoded.sub,
            sessionId: decoded.sid,
        }

        next()
    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired access token',
        })
    }
}

module.exports = authenticate
