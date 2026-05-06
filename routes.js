const express = require('express');
const router = express.Router();

// Dummy user
const USER = { username: 'admin', password: '1234' };

//Auth Middleware
function authMiddleware(req,res,next){
    if(req.session.user){
        next();
    }else{
        res.status(401).send("Unauthorized: Please login first")
    }
}

//login
router.post('/login',(req,res)=>{
    const {username,password}=req.body;
    
    if(username === USER.username && password === USER.password){
        req.session.user=username;
        res.send("Login SuccessFul");
    }else{
        res.status(401).send("Invalid Credential")
    }
   
})


//dashboard
router.get('/dashboard',authMiddleware,(req,res)=>{
    res.send(`Welcome to the Dashboard,${req.session.user}`);
})

//logout
router.get('/logout',(req,res)=>{
    req.session.destroy(err=>{
        if(err){
            return res.status(500).send("Error in logout");
        }
        res.clearCookie('connect.sid');
        res.send('Logout Successfully');
    });
});

module.exports = router;
