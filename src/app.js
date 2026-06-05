const express = require('express');
const dns = require('dns');
dns.setServers(['8.8.8.8','8.8.4.4']);
dns.setDefaultResultOrder('ipv4first');

const UserModel = require('./Models/user.model');
const multer = require('multer');
const ImageUpload = require('./Service/service');


const app = express();

app.use(express.json());

const upload = multer({storage: multer.memoryStorage()});


app.post('/create-post',upload.single('image'),async (req,res)=> {
    const data = await ImageUpload(req.file.buffer);

   const post = await UserModel.create({
        image: data.url,
        title: req.body.title,
        description: req.body.description
    })

    return res.status(201).json({
        message: "data is fetched Successfully",
        post
    });
});

app.get('/fetch-data',async (req,res)=> {
    const data = await UserModel.find();

    return res.status(200).json({
        message: data,
    })
});

app.delete('/delete-data/:id',async (req,res)=> {
    const data = req.body.id;
    const dec = await  UserModel.findOneAndDelete({
        _id : data.id,
    })
    return res.status(200).json({
        message: "data is successfully deleted"
    })
})

module.exports = app;