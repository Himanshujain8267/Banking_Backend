const express = require('express')

const authMiddleware = require("../middleware/auth.middleware")


const accountController = require("../controllers/account.controllers")





const router = express.Router() 

/**
 * - POST /api/accounts
 * - Create a new account
 * -protected Route
 
 **/
router.post("/",authMiddleware.authMiddleware,accountController.createAccountController)

/**
 * GET /api/accounts/
 * get all the accounts of login 
 * protected Routes
 */
router.get("/",authMiddleware.authMiddleware,accountController.getUserAccountController)


/**
 * GET /api/accounts/balance/:accountId
 */
router.get("/balance/:accountId",authMiddleware.authMiddleware,accountController.getAccountBalanceController)






module.exports = router
