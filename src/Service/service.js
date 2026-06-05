require('dotenv').config();
const imagekit = require('@imagekit/nodejs');

const uploadImage = new imagekit({
    privateKey: process.env.IMAGE__PRIVATE_KEY
});

async function ImageUpload(buffer)
{
    const result = await uploadImage.files.upload({
        file: buffer.toString('base64'),
        fileName: 'image.jpg'
    })

    return result;
}

module.exports = ImageUpload;