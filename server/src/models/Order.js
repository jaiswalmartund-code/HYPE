import mongoose from 'mongoose'

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, default: 1 },
  image: { type: String, required: true },
  selectedColor: { type: String }
})

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    orderNumber: {
      type: String,
      required: true,
      unique: true
    },
    items: [orderItemSchema],
    totalAmount: {
      type: Number,
      required: true
    },
    shippingAddress: {
      fullName: { type: String, required: true },
      address: { type: String, required: true },
      city: { type: String, required: true },
      postalCode: { type: String, required: true },
      phone: { type: String, required: true }
    },
    paymentMethod: {
      type: String,
      required: true,
      default: 'UPI / GPay'
    },
    paymentStatus: {
      type: String,
      default: 'Paid'
    },
    orderStatus: {
      type: String,
      enum: ['Ordered', 'Processing', 'In Transit', 'Delivered'],
      default: 'Ordered'
    },
    estimatedDelivery: {
      type: String
    }
  },
  { timestamps: true }
)

export const Order = mongoose.model('Order', orderSchema)
