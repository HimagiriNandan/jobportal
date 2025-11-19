const mongoose = require("mongoose");

const questionsSchema = new mongoose.Schema(
  {
    userId:{
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    questions:{
      type: Array,
      required: true,
    },
  },
  { timestamps: true }
); 

module.exports = mongoose.model("Questions", questionsSchema);