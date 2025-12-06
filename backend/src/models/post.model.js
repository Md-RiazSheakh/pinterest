const mongoose = require("mongoose")

const postSchema = new mongoose.Schema(
  {
    postText: {
      type: String,
      required: true,
      trim: true,
    },

    image:{
      type:String,
      required:true
    },

    like: {
      type: Array,
      default: [],
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true, // auto adds createdAt & updatedAt
  }
);

const Post = mongoose.model("Post", postSchema);

module.exports = Post;
