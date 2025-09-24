import express from 'express';
import db from '../db.js';

// creating customers
export const createCustomers = (req, res) => {
    const {
      customer_name,
      phone_number,
      email,
      style_items,
      price,
      preferred_fabric,
      color_preferrence,
      bust,
      waist,
      hips,
      shoulder_width,
      arm_length,
      dress_length,
      neck,
      measurement_date,
      delivery_date,
      additional_note,
      progress_status
    } = req.body;

const sql = `INSERT INTO dashboard
  (customer_name, phone_number, email, style_items, price, preferred_fabric, color_preferrence,
   bust, waist, hips, shoulder_width, arm_length, dress_length, neck,
   measurement_date, delivery_date, additional_note, progress_status)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

db.query(sql, [
  customer_name, phone_number, email, style_items, price, preferred_fabric, color_preferrence,
  bust, waist, hips, shoulder_width, arm_length, dress_length, neck,
  measurement_date, delivery_date, additional_note, progress_status
], (err, result) => {
  if (err) return res.status(500).json({ error: err.message });
  res.status(201).json({ message: "Customer created", id: result.insertId });
});
}

// Updating progress status
export const updateProgress = (req, res) => {
  const { id } = req.params;
  const { progress_status } = req.body;

  if (!progress_status) {
    return res.status(400).json({ error: "progress_status is required" });
  }

  const sql = "UPDATE dashboard SET progress_status = ? WHERE id = ?";
  db.query(sql, [progress_status, id], (err, result) => {
    if (err) {
      console.error("Error updating progress_status:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ message: "Progress status updated successfully" });
  });
};

// Getting all customers

export const getAllCustomers = (req, res) => {
  db.query("SELECT * FROM dashboard", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};