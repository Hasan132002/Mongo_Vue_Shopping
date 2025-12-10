const Cart = require('../models/Cart');
const Order = require('../models/Order');

exports.checkout = async (req, res) => {
  try {
    const user = req.user; // middleware se user mil raha hai
    const { shipping } = req.body;

    if(!shipping || !shipping.name || !shipping.address) {
      return res.status(400).json({ message: "Shipping info is required" });
    }

    // Get user cart
    const cart = await Cart.findOne({ user: user._id }).populate('products.product');
    if(!cart || cart.products.length === 0)
      return res.status(400).json({ message: 'Cart is empty' });

    // Calculate total
    const totalPrice = cart.products.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

    // Create order
    const order = await Order.create({
      user: user._id,
      products: cart.products,
      shipping,
      total: totalPrice,
      status: 'Pending'
    });

    // Empty cart
    cart.products = [];
    await cart.save();

    res.status(201).json(order);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

exports.getOrders = async (req, res) => {
  try {
    let orders;
    if(req.user.role === 'admin') {
      orders = await Order.find().populate('user', 'name email').populate('products.product');
    } else {
      orders = await Order.find({ user: req.user._id }).populate('products.product');
    }
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
