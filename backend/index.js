const PORT = 9001;

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');   
const Position = require('./models/Position');



const app = express();

app.use(cors());
app.use(express.json());


app.get('/positions/:category', async (req, res) => {
    if (req.params.category == 'All') {
         const positions = await Position.find();
         res.json(positions);
    }
    const category = req.params.category;
    const positions = await Position.find({ category });
    res.json(positions);
});
const start = async () => {
    try{
            await mongoose.connect('mongodb://localhost:27017');
    app.listen(PORT, () => console.log(` ${PORT}`))

    } 
    catch(e){ 
        console.log(e);
    }   
};

start(); 