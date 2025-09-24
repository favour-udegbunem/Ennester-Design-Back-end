import express from 'express';
import db from '../db.js';

// Creating an item

export const createItems = (req, res) => {
  const { title, description, price, category, image_url } = req.body;

  db.query(
    "INSERT INTO catalog (title, description, price, category, image_url) VALUES (?, ?, ?, ?, ?)",
    [title, description, price, category, image_url],
    (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({
        id: results.insertId,
        title,
        description,
        price,
        category,
        image_url,
      });
    }
  );
};

// Get all Items

export const getAllItems = (req, res) => {
  db.query("SELECT * FROM catalog", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};