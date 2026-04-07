const mongoose = require('mongoose')

const Schema = mongoose.Schema

const userSchema = new Schema({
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
  status:{
      type: String
  }
},{
    timestamps:true
})

module.exports = mongoose.model('Users', userSchema)
