import mongoose, { model } from "mongoose";

const productSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  title: {
    type: String,
    required: [true, "Название объявления не может быть пустой"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Описание объявления не может быть пустым"],
    trim: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  category: {
    type: String,
    required: [true, "Название категории не может быть пустым"],
    trim: true,
  },
  city: {
    type: String,
    required: [true, "Название города не может быть пустым"],
    trim: true,
  },
  userId: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },


});


export default mongoose.model("Product" , productSchema)
