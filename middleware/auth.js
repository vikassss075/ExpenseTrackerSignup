const jwt = require('jsonwebtoken');

const authenticate = async (req, res, next)=>{
    try{
        const authHeader = req.header('Authorization');

        if(!authHeader){
            return res.status(401).json({ message: 'Authorization token missing' });
        }

        const token = authHeader.startsWith('Bearer ')? authHeader.slice(7): authHeader;

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.userId = decoded.userId;
        next();
    }catch(error){
        return res.status(401).json({message: 'invalid or expired token'});
    }
}

module.exports = authenticate;