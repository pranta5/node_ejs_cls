const productModel = require("../../models/productModel");

class ProductController {
  async addProduct(req, res) {
    try {
      const { p_name, size, color, user_id } = req.body;
      if (!p_name || !size || !color || !user_id) {
        return res.status(400).json({
          success: false,
          message: "all field are required",
        });
      }
      const data = new productModel({ p_name, size, color, user_id });
      const saveData = await data.save();
      return res.status(200).json({
        success: true,
        message: "created",
        data: saveData,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async getAllProduct(req, res) {
    try {
      const data = await productModel.find({});
      return res.status(200).json({
        success: true,
        message: "fetched",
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

module.exports = new ProductController();
