const express = require("express");
const pool = require("../config/db");


const router = express.Router();

router.get("/orders", async (req, res) => {

  try {

    const [rows] = await pool.query(`
      SELECT * FROM orders
      ORDER BY id ASC
    `);

    res.json(rows);

  } catch (error) {

    console.log(error);

    res.status(500).json(error);
  }
});

router.post("/orders", async (req, res) => {
  try {
    const {
      customer_name,
      product_name,
      status,
    } = req.body;

    const [result] = await pool.query(
      `
      INSERT INTO orders
      (customer_name, product_name, status)
      VALUES (?, ?, ?)
      `,
      [customer_name, product_name, status]
    );

    res.json({
      message: "Order created",
      orderId: result.insertId,
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

router.put("/orders/:id", async (req, res) => {

  try {

    const { status } = req.body;

    const [result] = await pool.query(
      `
      UPDATE orders
      SET status = ?
      WHERE id = ?
      `,
      [status, req.params.id]
    );

    console.log("Update Result:", result);

    res.json({
      message: "Order updated",
      affectedRows: result.affectedRows
    });

  } catch (error) {

    console.log(error);

    res.status(500).json(error);
  }
});

router.delete("/orders/:id", async (req, res) => {

  try {

    const [result] = await pool.query(
      `
      DELETE FROM orders
      WHERE id = ?
      `,
      [req.params.id]
    );

    console.log("Delete Result:", result);

    res.json({
      message: "Order deleted",
      affectedRows: result.affectedRows
    });

  } catch (error) {

    console.log(error);

    res.status(500).json(error);
  }
});

module.exports = router;