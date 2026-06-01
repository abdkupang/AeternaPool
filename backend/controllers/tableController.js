const db = require('../config/database');
const path = require('path');
const fs = require('fs');

exports.getAll = async (req, res) => {
  try {
    const { status, type } = req.query;
    let query = 'SELECT * FROM billiard_tables WHERE is_active = 1';
    const params = [];
    if (status) { query += ' AND status = ?'; params.push(status); }
    if (type) { query += ' AND type = ?'; params.push(type); }
    query += ' ORDER BY table_number ASC';
    const [rows] = await db.execute(query, params);
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM billiard_tables WHERE id = ? AND is_active = 1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Meja tidak ditemukan' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getAvailability = async (req, res) => {
  try {
    const { date, table_id } = req.query;
    if (!date || !table_id) return res.status(400).json({ success: false, message: 'date dan table_id diperlukan' });

    const [bookings] = await db.execute(
      `SELECT start_time, end_time FROM bookings
       WHERE table_id = ? AND booking_date = ? AND status IN ('pending','confirmed')
       ORDER BY start_time`,
      [table_id, date]
    );
    res.json({ success: true, data: { booked_slots: bookings } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  try {
    const { table_number, name, type, price_per_hour, description, features } = req.body;
    const image = req.file ? `/uploads/tables/${req.file.filename}` : null;
    const featuresJson = features ? JSON.stringify(Array.isArray(features) ? features : JSON.parse(features)) : null;

    const [existing] = await db.execute('SELECT id FROM billiard_tables WHERE table_number = ?', [table_number]);
    if (existing.length) return res.status(409).json({ success: false, message: 'Nomor meja sudah ada' });

    const [result] = await db.execute(
      'INSERT INTO billiard_tables (table_number, name, type, price_per_hour, description, image, features) VALUES (?,?,?,?,?,?,?)',
      [table_number, name, type, price_per_hour, description || null, image, featuresJson]
    );
    const [row] = await db.execute('SELECT * FROM billiard_tables WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, message: 'Meja berhasil ditambahkan', data: row[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  try {
    const { name, type, price_per_hour, status, description, features } = req.body;
    const [existing] = await db.execute('SELECT * FROM billiard_tables WHERE id = ?', [req.params.id]);
    if (!existing.length) return res.status(404).json({ success: false, message: 'Meja tidak ditemukan' });

    let image = existing[0].image;
    if (req.file) {
      if (image) {
        const oldPath = path.join('.', image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      image = `/uploads/tables/${req.file.filename}`;
    }

    const featuresJson = features ? JSON.stringify(Array.isArray(features) ? features : JSON.parse(features)) : existing[0].features;

    await db.execute(
      'UPDATE billiard_tables SET name=?, type=?, price_per_hour=?, status=?, description=?, image=?, features=? WHERE id=?',
      [name, type, price_per_hour, status, description, image, featuresJson, req.params.id]
    );
    const [row] = await db.execute('SELECT * FROM billiard_tables WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Meja berhasil diperbarui', data: row[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    await db.execute('UPDATE billiard_tables SET is_active = 0 WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Meja berhasil dihapus' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
