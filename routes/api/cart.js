const express= require('express');
const router= express.Router();
const cartController= require('../../controllers/cartController');
// shared upload middleware handles Cloudinary storage
const upload = require('../../middleware/upload');

// local disk storage no longer required; images will be sent directly to Cloudinary.
const ROLES_LIST= require('../../config/roles-list');
const verifyRoles= require('../../middleware/verifyRoles');
//const verifyJWT= require('../../middleware/verifyJWT');
router.route('/')
     .get(cartController.getAllEmployees)
     .post(upload.fields([{ name: 'image', maxCount: 1 }, { name: 'video', maxCount: 1 }]), cartController.createNewEmployee)
     .put(upload.fields([{ name: 'image', maxCount: 1 }, { name: 'video', maxCount: 1 }]), cartController.updateEmployee)
     .delete(cartController.deleteEmployee);
router.route('/:id')
     .get(cartController.getEmployee)
     .put(upload.fields([{ name: 'image', maxCount: 1 }, { name: 'video', maxCount: 1 }]), cartController.updateEmployee)
module.exports=router;