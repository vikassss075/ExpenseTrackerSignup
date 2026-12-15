const {User, Expenses} = require('../models');

const addExpense = async(req, res)=>{
    const{spent, description, category} = req.body;
    try{
        if(!spent || !description ||! category){
            return res.status(400).json({
                message: 'All fields are mandatory'
            });
        }
        const expense = await Expenses.create({
            spent,
            description,
            category,
            userId: req.userId
        })

        res.status(201).json({
            message: "expense Added",
            expense: {
                id: expense.id,
                spent: expense.spent,
                description: expense.description,
                category: expense.category
            }
        })
    }catch(error){
        return res.status(500).json({
            error: error.message
        })
    }
}

const getExpenses = async (req, res) => {
    try {
        const user = await User.findByPk(req.userId, { attributes: ['isPremiumUser'] });

        const allExpenses = await Expenses.findAll({where: {userId: req.userId}});
        return res.status(200).json({
            expenses: allExpenses,
            isPremiumUser: user.isPremiumUser,
            message: 'Expenses fetched'
        });
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
};

const deleteExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedCount = await Expenses.destroy({
            where: { id,userId: req.userId }
        });

        if (deletedCount === 0) {
            return res.status(404).json({
                message: 'Expense not found'
            });
        }

        return res.status(200).json({
            message: 'Expense deleted successfully'
        });
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
};

module.exports = { addExpense, getExpenses, deleteExpense };