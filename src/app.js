const express = require('express');
const cookieParser = require("cookie-parser")

// here we initialize our server 
const app = express();
app.use(cookieParser())
app.use(express.json())
/**
 * - Routes required
 */
const authRouter = require("./routes/auth.routes")
const accountRouter = require("./routes/account.routes")
const transactionRouter = require("./routes/transaction.routes")
/**
 * - Routes used
 */

app.get("/",(req,res)=>{
    res.send("Welcome to the Banking API") ;
})
app.use("/api/auth",authRouter)
app.use("/api/accounts",accountRouter)
app.use("/api/transactions", transactionRouter)








module.exports =  app ;