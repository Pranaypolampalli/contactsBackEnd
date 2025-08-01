const express=require("express");
const router=express.Router();
const {getcontacts,createcontact,deletecontact,updatecontact,getcontact} =require("../controllers/contactControllers");
const validateToken = require("../middleware/validateToken");

router.use(validateToken);
router.route("/").get(getcontacts).post(createcontact);


router.route("/:id").put(updatecontact).delete(deletecontact).get(getcontact);




module.exports = router;