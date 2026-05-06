
const express =require('express');
const session =require('express-session');
const routes=require('./routes');

const app = express();
app.use(express.json());

//session 
app.use(session({
    secret:'myScretKey',
    resave:false,
    saveUninitialized:false,
    cookie:{secure:false}
}))

//routes
app.use('/', routes);


app.listen(3000, () => {
    console.log("Server running on port 3000");
});

