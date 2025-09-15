const userModel = require("../../models/userModel");

class UserController {
  async addUser(req, res) {
    try {
      const { username } = req.body;
      if (!username) {
        return res.status(400).json({
          success: false,
          message: "all field are required",
        });
      }
      const data = new userModel({ username });
      const savedata = await data.save();
      return res.status(200).json({
        success: true,
        message: "created",
        data: savedata,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async getAllUser(req, res) {
    try {
      const savedata = await userModel.find({});
      return res.status(200).json({
        success: true,
        message: "fetched",
        data: savedata,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new UserController();
