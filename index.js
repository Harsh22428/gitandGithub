const express = require('express');

const app = express();
app.get('/',(req,res)=>{
    res.json("hello from cloud developer")
})
app.listen(3000,()=>{
    console.log("app is listenning at 3000 port")
})
