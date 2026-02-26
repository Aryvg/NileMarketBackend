const express= require('express');
const router= express.Router();
const productsController= require('../../controllers/productController');
// use shared upload middleware which already configures Cloudinary storage
const upload = require('../../middleware/upload');

// we no longer need to manually configure multer here; the middleware handles
// Cloudinary uploads (images will be stored in the 'products' folder).
// video uploads (if still handled) would need a separate strategy.

const ROLES_LIST= require('../../config/roles-list');
const verifyRoles= require('../../middleware/verifyRoles');
//const verifyJWT= require('../../middleware/verifyJWT');
router.route('/')
     .get(productsController.getAllEmployees)
     .post(upload.fields([{ name: 'image', maxCount: 1 }, { name: 'video', maxCount: 1 }]), productsController.createNewEmployee)
     .put(upload.fields([{ name: 'image', maxCount: 1 }, { name: 'video', maxCount: 1 }]), productsController.updateEmployee)
     .delete(productsController.deleteEmployee);

/**
 const express= require('express');
const router= express.Router();
const employeesController= require('../../controllers/employeesController');
const ROLES_LIST= require('../../config/roles-list');
const verifyRoles= require('../../middleware/verifyRoles');
//const verifyJWT= require('../../middleware/verifyJWT');
router.route('/')
     .get(employeesController.getAllEmployees)
     .post(verifyRoles(ROLES_LIST.Admin, ROLES_LIST.Editor),employeesController.createNewEmployee)
     .put(verifyRoles(ROLES_LIST.Admin, ROLES_LIST.Editor),employeesController.updateEmployee)
     .delete(verifyRoles(ROLES_LIST.Admin, ROLES_LIST.Editor),employeesController.deleteEmployee)
router.route('/:id')
     .get(employeesController.getEmployee)
module.exports=router;
 */
router.get('/search', productsController.searchProductsByName);
router.route('/:id')
     .get(productsController.getEmployee)
     .put(upload.fields([{ name: 'image', maxCount: 1 }, { name: 'video', maxCount: 1 }]), productsController.updateEmployee)
module.exports=router;