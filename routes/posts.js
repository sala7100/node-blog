const express = require("express");
const router = express.Router();


const {
  createPost,
  getPosts,
  getPostById,
  updatePostId,
  deletePostId,
} = require("../controllers/posts");

const {
  createPostSchema,
  updatePostSchema,
} = require("../utilts/validarion/post");

const validate = require("../middlewares/vaidate");
const { uploadCDN,uploadLocal } = require("../middlewares/multer-upload");
const uploadImageKit = require("../middlewares/uplaodImageKit");
const auth = require("../middlewares/auth");
const res = require("../middlewares/res");

router.post(
  "/",
  uploadLocal.single("image"),              
  validate(createPostSchema), 
  auth,   
  createPost   
                  
);

router.get("/",auth,res("admin"), getPosts);
router.get("/:id",auth,res("admin"), getPostById);

router.put("/:id",auth,res("admin"), validate(updatePostSchema), updatePostId);
router.delete("/:id",auth,res("admin"), deletePostId);

module.exports = router;
