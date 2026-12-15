const {Cashfree} = require('cashfree-pg');
const {User, Orders} = require('../models');

const cashfree = new Cashfree(
    Cashfree.SANDBOX,
    process.env.CASHFREE_CLIENT_ID,
    process.env.CASHFREE_CLIENT_SECRET
)

const createOrder = async(req, res)=>{
    try{
        const user = await User.findByPk(req.userId);
        const orderId = `ORDER_${Date.now()}`;
        const orderAmount = 499;
        const request = {
            order_amount: orderAmount,
            order_currency: 'INR',
            order_id: orderId,
            customer_details: {
                customer_id: String(user.id),
                customer_name: user.name,
                customer_email: user.email,
                customer_phone: '9999999999'
            },
            order_meta: {
                return_url: 'http://localhost:3000/expenses.html?order_id={order_id}'
            }
        };
        const response = await cashfree.PGCreateOrder(request);
        const paymentSessionId = response.data.payment_session_id;

        await Orders.create({
            orderId,
            paymentSessionId,
            orderAmount,
            status: 'PENDING',
            userId: req.userId
        });

        return res.status(201).json({
            paymentSessionId,
            orderId
        });
    } catch (error) {
        return res.status(500).json({
            message: error.response?.data?.message || error.message
        });
    }
};

const verifyPayment = async (req, res) => {
    try {
        const { orderId } = req.params;
        const response = await cashfree.PGFetchOrder(orderId);
        const orderStatus = response.data.order_status;

        if (orderStatus === 'PAID') {
            await Orders.update(
                { status: 'SUCCESSFUL' },
                { where: { orderId, userId: req.userId } }
            );
            await User.update(
                { isPremiumUser: true },
                { where: { id: req.userId } }
            );

            return res.status(200).json({
                status: 'SUCCESSFUL',
                message: 'Transaction Successful! You are a Premium User now.'
            });
        }

        await Orders.update(
            { status: 'FAILED' },
            { where: { orderId, userId: req.userId } }
        );

        return res.status(200).json({
            status: 'FAILED',
            message: 'TRANSACTION FAILED'
        });
    } catch (error) {
        return res.status(500).json({
            message: error.response?.data?.message || error.message
        });
    }
};

module.exports = { createOrder, verifyPayment };