const {Schema, model} = require('mongoose');
const Position = new Schema({
    name: {type: String, required: true},
    price: {type: Number, required: true},
    category: {type: String, required: true}
})

module.exports = model('Position', Position);