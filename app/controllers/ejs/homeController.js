const productModel = require("../../models/productModel");
const userModel = require("../../models/userModel");

class EjsController {
  async home(req, res) {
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
      res.render("home", { title: "home", data: data });
    } catch (error) {
      console.log(error);
    }
  }

  async add_user_page(req, res) {
    res.render("add-user", { title: "add-user" });
  }

  async add_user(req, res) {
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
      if (savedata) {
        res.redirect("/");
      } else {
        res.redirect("/add-user");
      }
    } catch (error) {
      console.log(error);
    }
  }
  async add_product_page(req, res) {
    const data = await userModel.find({});
    res.render("add-product", { title: "add-product", data: data });
  }
  async add_product(req, res) {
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
      if (saveData) {
        res.redirect("/");
      } else {
        res.redirect("/add-product");
      }
    } catch (error) {
      console.log(error);
    }
  }

  async edit_product_page(req, res) {
    try {
      const id = req.params.id;
      const data = await productModel.findById(id);
      const users = await userModel.find();
      res.render("edit-product", { data: data, users });
    } catch (error) {
      console.log(error);
    }
  }
  async edit_product(req, res) {
    try {
      const id = req.params.id;
      const { p_name, size, color, user_id } = req.body;
      if (!p_name || !size || !color || !user_id) {
        return res.status(400).json({
          success: false,
          message: "all field are required",
        });
      }
      const data = await productModel.findByIdAndUpdate(id, {
        p_name,
        size,
        color,
        user_id,
      });

      if (data) {
        res.redirect("/");
      } else {
        res.redirect("/edit-product");
      }
    } catch (error) {
      console.log(error);
    }
  }
  async deleteProduct(req, res) {
    try {
      const id = req.params.id;
      await productModel.findByIdAndDelete(id);
      res.redirect("/");
    } catch (error) {
      console.log(error);
    }
  }
}
module.exports = new EjsController();
