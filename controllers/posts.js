const AppError = require('../utilts/AppError')
const Post = require("../models/post");
const User = require("../models/user");


const createPost = async (req, res) => {
  const body = req.body;
  const user = req.user;
  const post = await Post.create({
    title: body.title,
    content: body.content,
    autherId: user._id,
    images: req.file ? [req.file.filename] : [],
  });
  
  res.status(200).json({ message: "post created", post: post });
};


const getPosts = async (req, res) => {
  const posts = await Post.find().populate("autherId", "name email");
  res.status(200).json(posts);
};


const getPostById = async (req, res) => {
  const id = req.params.id;
  const post = await Post.findById(id);
  if (!post) {
    throw new AppError("Post not found", 404);
  }
  res.status(200).json(post);
};

const updatePostId = async (req, res, next) => {
  try {
    const id = req.params.id;
    const body = req.body;

    const post = await Post.findByIdAndUpdate(id, body, { new: true });

    if (!post) {
      throw new AppError("Post not found", 404);
    }

    res.status(200).json({ message: "Post updated", post });
  } catch (error) {
    next(error);
  }
};

const deletePostId = async (req, res, next) => {
  try {
    const id = req.params.id;

    const deletedPost = await Post.findByIdAndDelete(id);

    if (!deletedPost) {
      throw new AppError("Post not found", 404);
    }

    res.status(200).json({ message: "Post deleted" });
  } catch (error) {
    next(error);
  }
};
module.exports = {
  createPost,
  getPosts,
  getPostById,
  updatePostId,
  deletePostId,
};
