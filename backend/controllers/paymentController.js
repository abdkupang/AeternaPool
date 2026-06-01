const db = require('../config/database');

exports.uploadProof = async (req, res) => {
  try {
    const { booking_id, notes } = req.body;
    if (!req.file) return res.status(400).json({ success: false, message: 'Bukti pembayaran diperlukan' });

    const [bookings] = await db.execute('SELECT * FROM bookings WHERE id = ? AND user_id = ?', [booking_id, req.user.id]);
    if (!bookings.length) return res.status(404).json({ success: false, message: 'Booking tidak ditemukan' });

    const booking = bookings[0];
    if (booking.status === 'cancelled') return res.status(400).json({ success: false, message: 'Booking sudah dibatalkan' });

    const [existing] = await db.execute('SELECT id FROM payments WHERE booking_id = ?', [booking_id]);
    const proof_path = `/uploads/payments/${req.file.filename}`;

    if (existing.length) {
      await db.execute(
        'UPDATE payments SET payment_proof = ?, status = ?, notes = ?, updated_at = NOW() WHERE booking_id = ?',
        [proof_path, 'pending', notes || null, booking_id]
      );
    } else {
      await db.execute(
        'INSERT INTO payments (booking_id, user_id, amount, payment_method, payment_proof, status, notes) VALUES (?,?,?,?,?,?,?)',
        [booking_id, req.user.id, booking.total_price, 'transfer', proof_path, 'pending', notes || null]
      );
    }

    res.json({ success: true, message: 'Bukti pembayaran berhasil diupload' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getAll = async (req, res) => {
  try {
    const { status } = req.query;
    let query = `SELECT p.*, b.booking_code, b.booking_date, b.total_price,
      u.name as user_name, u.email as user_email,
      t.name as table_name, t.table_number
      FROM payments p
      JOIN bookings b ON p.booking_id = b.id
      JOIN users u ON p.user_id = u.id
      JOIN billiard_tables t ON b.table_id = t.id WHERE 1=1`;
    const params = [];
    if (status) { query += ' AND p.status = ?'; params.push(status); }
    query += ' ORDER BY p.created_at DESC';
    const [rows] = await db.execute(query, params);
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.verify = async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM payments WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Pembayaran tidak ditemukan' });
    await db.execute(
      'UPDATE payments SET status = ?, verified_by = ?, verified_at = NOW() WHERE id = ?',
      ['verified', req.user.id, req.params.id]
    );
    await db.execute('UPDATE bookings SET status = ? WHERE id = ?', ['confirmed', rows[0].booking_id]);
    res.json({ success: true, message: 'Pembayaran berhasil diverifikasi' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.reject = async (req, res) => {
  try {
    const { reason } = req.body;
    const [rows] = await db.execute('SELECT * FROM payments WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Pembayaran tidak ditemukan' });
    await db.execute(
      'UPDATE payments SET status = ?, reject_reason = ? WHERE id = ?',
      ['rejected', reason || 'Pembayaran ditolak oleh admin', req.params.id]
    );
    res.json({ success: true, message: 'Pembayaran berhasil ditolak' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
