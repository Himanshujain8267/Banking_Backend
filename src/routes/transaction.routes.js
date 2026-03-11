const {Router} = require("express") ; 

const authMiddleware = require("../middleware/auth.middleware")
const transactionRoutes = Router() ;
const transactionController = require("../controllers/transaction.controllers")

/**
 * - post /api/transactions/
 * - create a new transaction
 */

transactionRoutes.post("/", authMiddleware.authMiddleware, transactionController.createTransaction);

/**
 * - post /api/transactions/syatem
 * - create a new system transaction
 */
transactionRoutes.post("/system/initial-funds", authMiddleware.authSystemUserMiddleware, transactionController.createInitialFundsTransaction);




module.exports = transactionRoutes ;