
import jwt from 'jsonwebtoken'


// ================= VERIFY TOKEN =================

export const verifyToken = (req, res, next) => {

    try {

        // Get token from request headers
        const authHeader = req.headers.authorization

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                msg: "Access denied! Please login."
            })
        }

        // Extract token
        const token = authHeader.split(' ')[1]

        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET_KEY
        )

        // Store decoded information in request
        req.user = decoded

        // Continue to next middleware or controller
        next()

    } catch (error) {

        return res.status(401).json({
            msg: "Invalid or expired token!"
        })

    }
}



// ================= ADMIN ONLY =================

export const adminOnly = (req, res, next) => {

    // Check user role
    if (req.user.role !== 'admin') {

        return res.status(403).json({
            msg: "Access denied! Admin only."
        })

    }

    next()
}
