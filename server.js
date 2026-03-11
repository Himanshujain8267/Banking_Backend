
require("dotenv").config() 

const app = require("./src/app") ;
// here we are import our database
const connectToDB = require("./src/config/db")

// call database to connect
connectToDB() ;


const PORT = 3000 ;
app.listen(3000,()=>{
    console.log(`server is running on port ${PORT}`)
})






