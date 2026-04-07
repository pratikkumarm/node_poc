const mongoose = require('mongoose')
const { isColString } = require('sequelize/types/lib/utils')

const Schema = mongoose.Schema

const productSchema = new Schema({
  name: {
    type: String,
    required:true
  },
  description: {
    type: String,
  },
  variants: {
    type: Array
  },
  tags: {
    type: Array
  },
  company:{
    type: String
  },
  quantity:{
    type: Number
  },
  price:{
    type: Number
  },
  ratings:{
    type: Array
  },
  offers:{
      type: Array
  },
  feedback:{
    type: Array
  },
  status:{
      type: String
  }
},{
    timestamps:true
})

module.exports = mongoose.model('products', productSchema)
