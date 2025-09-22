const mongoose = require('mongoose')
const { Schema } = mongoose

const userSchema = new Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    gender: { type: String, enum: ['male', 'female', 'other'], default: 'other' },
    age: { type: Number },
    role: { type: String, enum: ['user', 'admin'], default: 'user' }
}, {
    timestamps: true
})

module.exports = mongoose.model('user', userSchema)