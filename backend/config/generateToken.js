const jwt = require('jsonwebtoken');

const SecretKey = 'secret';

const generateToken= (id)=>{
    return jwt.sign({id},SecretKey,{
        expiresIn: '1d',
    })
};

module.exports={generateToken};