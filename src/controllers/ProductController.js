import Product from "../models/Product.js";

class ProductController {

    async GetAll (req , res){
        try{
            
            const products = await Product.find()
            res.status(200).json(products)
            
        }catch(err){
            res.status(404).json("Ошибка при получении обьявлений: " + err)
        }
    }
  async Create(req, res) {
    try {
      const {
        id,
        title,
        description,
        price,
        category,
        city,
        userId} = req.body;
      const product = await Product.create({
        id,
        title,
        description,
        price,
        category,
        city,
        userId
      })

      res.status(200).json(product)
    } catch (err) {
        res.status(400).json("Ошибка при создании обьявления: ", + err)
    }
  }

  async GetById(req, res) {
    try {
      const { id } = req.params;
      const product = await Product.findById(id);
      if (!product) {
        res.status(404).json("Таких обьявлений не существует!");
      }
      res.status(200).json(product);
    } catch (err) {
      res.status(500).json("Ошибка при выполнении запроса: " + err);
    }
  }
  
  async Update(req, res) {
    try {
      const { id } = req.params;
      const {
        title,
        description,
        price,
        category,
        city,
        userId  } = req.body;
      const updateProduct = await Product.findByIdAndUpdate(
        id,
        {
          id,
          title,
          description,
          price,
          category,
          city,
          userId
        },
        { new: true },
      );
      if (!updateProduct) {
        res.status(404).json("Таких обьявлений не существует!");
      }
      res.status(200).json(updateProduct);
    } catch (err) {
      res.status(500).json("Ошибка при обновлении: " + err);
    }
  }
  async Delete(req, res) {
    try {
      const { id } = req.params;
      const product = await Product.findByIdAndDelete(id);
      if (!product) {
        res.status(404).json("Таких обьявлений не существует!");
      }
      res.status(200).json("Обьявление успешно удален!");
    } catch (err) {
      res.status(500).json("Ошибка при выполнении запроса: " + err);
    }
  }

}

export default new ProductController();
