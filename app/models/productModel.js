const mongoose = require("mongoose");
const schema = mongoose.Schema;

const productSchema = new schema(
  {
    p_name: {
      type: String,
      required: true,
    },
    size: {
      type: String,
      required: true,
    },
    color: {
      type: String,
      required: true,
    },
    user_id: {
      type: schema.Types.ObjectId,
      ref: "user-cls-test",
      required: true,
    },
  },
  { timestamps: true }
);
const productModel = mongoose.model("product-cls-test", productSchema);
module.exports = productModel;
