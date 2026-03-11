const express = require("express") 
const authContoller = require("../controllers/auth.controllers")

const router = express.Router() 

/* Post  /api/auth/register */

router.post("/register",authContoller.userRegisterController)
/* Post  /api/auth/login */
router.post("/login",authContoller.userLoginController)


/* Post  /api/auth/logout */
router.post("/logout",authContoller.userLogoutController)




 





module.exports = router










