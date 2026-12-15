const sequelize = require('../utils/connection-db');
const {User, Expenses} = require('../models');

const getLeaderboard = async(req, res)=>{
    try{
        const currentUser = await User.findByPk(req.userId);
        if(!currentUser || !currentUser.isPremiumUser){
            return res.status(403).json({message: 'Premium member required'});
        }
        const leaderboard = await User.findAll({
            attributes: [
                'id',
                'name',
                [sequelize.fn('COALESCE', sequelize.fn('SUM', sequelize.col('Expenses.spent')), 0), 'totalCost']
            ],
            include: [
                {
                    model: Expenses,
                    attributes: []
                }
            ],
            group: ['User.id'],
            order: [[sequelize.literal('totalCost'), 'DESC']]
        });
        return res.status(200).json({ leaderboard });
    }catch(error){
        return res.status(500).json({message: error.message});
    }
}

module.exports = {getLeaderboard};