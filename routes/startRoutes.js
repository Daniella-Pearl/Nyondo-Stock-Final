const express = require('express');
const router = express.Router();

//Index Page
router.get('/',(req,res)=>{
    res.sender('index')
});

module.exports = router;