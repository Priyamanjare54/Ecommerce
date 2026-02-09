const { ImageKit } = require('@imagekit/nodejs');

const imageKit = new ImageKit({
  privateKey: "private_GIFQJevqoKUybtd35TEhNH8o0SQ="
})

async function uploadImage(buffer) {
    try {
        const response = await imageKit.files.upload({
            file: buffer.toString('base64'),
            fileName: `product_${Date.now()}.jpg`,
        });
        return response.url;
    } catch (error) {
        throw new Error('Image upload failed: ' + error.message);
    }
}

module.exports = uploadImage;