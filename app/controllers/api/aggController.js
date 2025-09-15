const productModel = require("../../models/productModel");

class AggController {
  async p_table(req, res) {
    try {
      const data = await productModel.aggregate([
        {
          $lookup: {
            from: "user-cls-tests",
            localField: "user_id",
            foreignField: "_id",
            as: "user_details",
          },
        },
        { $unwind: "$user_details" },
        {
          $project: {
            p_name: 1,
            size: 1,
            color: 1,
            user_name: "$user_details.username",
          },
        },
      ]);
      return res.status(201).json({
        success: true,
        message: " product table",
        data,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}
module.exports = new AggController();
