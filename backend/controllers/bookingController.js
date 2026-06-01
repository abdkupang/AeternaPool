const db = require('../config/database');

const generateCode = () => {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.floor(Math.random() * 9000) + 1000;
  return `AET-${date}-${rand}`;
};

const checkConflict = async (table_id, booking_date, start_time, end_time, exclude_id = null) => {
  let query = `SELECT id FROM bookings
    WHERE table_id = ? AND booking_date = ? AND status IN ('pending','confirmed')
    AND NOT (end_time <= ? OR start_time >= ?)`;
  const params = [table_id, booking_date, start_time, end_time];
  if (exclude_id) { query += ' AND id != ?'; params.push(exclude_id); }
  const [rows] = await db.execute(query, params);
  return rows.length > 0;
};

exports.create = async (req, res) => {
  try {
    const { table_id, booking_date, start_time, duration_hours, notes } = req.body;
    const user_id = req.user.id;

    const [tableRows] = await db.execute('SELECT * FROM billiard_tables WHERE id = ? AND is_active = 1', [table_id]);
    if (!tableRows.length) return res.status(404).json({ success: false, message: 'Meja tidak ditemukan' });

    const table = tableRows[0];
    if (table.status === 'maintenance') return res.status(400).json({ success: false, message: 'Meja sedang maintenance' });

    // Calculate end_time
    const [sh, sm] = start_time.split(':').map(Number);
    const totalMinutes = sh * 60 + sm + Math.round(parseFloat(duration_hours) * 60);
    const eh = Math.floor(totalMinutes / 60) % 24;
    const em = totalMinutes % 60;
    const end_time = `${String(eh).padStart(2, '0')}:${String(em).padStart(2, '0')}:00`;
    const start_time_full = `${start_time}:00`.replace(/:\d\d$/, ':00');

    const conflict = await checkConflict(table_id, booking_date, start_time_full, end_time);
    if (conflict) return res.status(409).json({ success: false, message: 'Jadwal sudah terisi. Pilih jam lain.' });

    const booking_code = generateCode();
    const total_price = parseFloat(table.price_per_hour) * parseFloat(duration_hours);

    const [result] = await db.execute(
      `INSERT INTO bookings (booking_code, user_id, table_id, booking_date, start_time, end_time, duration_hours, total_price, notes, status)
       VALUES (?,?,?,?,?,?,?,?,'pending',?)`,
      [booking_code, user_id, table_id, booking_date, start_time_full, end_time, duration_hours, total_price, notes || null]
    );

    await db.execute(
      'INSERT INTO booking_details (booking_id, description, unit_price, quantity, subtotal) VALUES (?,?,?,?,?)',
      [result.insertId, `${table.name} - ${duration_hours} jam`, table.price_per_hour, duration_hours, total_price]
    );

    const [booking] = await db.execute(
      `SELECT b.*, t.name as table_name, t.type, t.table_number, u.name as user_name
       FROM bookings b JOIN billiard_tables t ON b.table_id = t.id JOIN users u ON b.user_id = u.id
       WHERE b.id = ?`,
      [result.insertId]
    );

    res.status(201).json({ success: true, message: 'Booking berhasil dibuat', data: booking[0] });
  } catch (err) {
    console.error('Create booking error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const { status } = req.query;
    let query = `SELECT b.*, t.name as table_name, t.type, t.table_number, t.image as table_image,
      p.status as payment_status, p.id as payment_id
      FROM bookings b
      JOIN billiard_tables t ON b.table_id = t.id
      LEFT JOIN payments p ON b.id = p.booking_id
      WHERE b.user_id = ?`;
    const params = [req.user.id];
    if (status) { query += ' AND b.status = ?'; params.push(status); }
    query += ' ORDER BY b.created_at DESC';
    const [rows] = await db.execute(query, params);
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const [rows] = await db.execute(
      `SELECT b.*, t.name as table_name, t.type, t.table_number, t.price_per_hour, t.image as table_image,
        u.name as user_name, u.email as user_email, u.phone as user_phone,
        p.id as payment_id, p.status as payment_status, p.payment_proof, p.amount as payment_amount, p.reject_reason
       FROM bookings b
       JOIN billiard_tables t ON b.table_id = t.id
       JOIN users u ON b.user_id = u.id
       LEFT JOIN payments p ON b.id = p.booking_id
       WHERE b.id = ?`,
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ success: false, message: 'Booking tidak ditemukan' });

    const booking = rows[0];
    if (req.user.role !== 'admin' && booking.user_id !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Akses ditolak' });
    }

    const [details] = await db.execute('SELECT * FROM booking_details WHERE booking_id = ?', [req.params.id]);
    booking.details = details;
    res.json({ success: true, data: booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.cancel = async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM bookings WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Booking tidak ditemukan' });
    const booking = rows[0];
    if (req.user.role !== 'admin' && booking.user_id !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Akses ditolak' });
    }
    if (!['pending', 'confirmed'].includes(booking.status)) {
      return res.status(400).json({ success: false, message: 'Booking tidak dapat dibatalkan' });
    }
    await db.execute(
      'UPDATE bookings SET status = ?, cancelled_at = NOW(), cancel_reason = ? WHERE id = ?',
      ['cancelled', req.body.reason || null, req.params.id]
    );
    res.json({ success: true, message: 'Booking berhasil dibatalkan' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Admin
exports.getAll = async (req, res) => {
  try {
    const { status, date, page = 1, limit = 20 } = req.query;
    let query = `SELECT b.*, t.name as table_name, t.table_number, u.name as user_name, u.email as user_email,
      p.status as payment_status
      FROM bookings b JOIN billiard_tables t ON b.table_id = t.id
      JOIN users u ON b.user_id = u.id
      LEFT JOIN payments p ON b.id = p.booking_id WHERE 1=1`;
    const params = [];
    if (status) { query += ' AND b.status = ?'; params.push(status); }
    if (date) { query += ' AND b.booking_date = ?'; params.push(date); }
    query += ' ORDER BY b.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), (parseInt(page) - 1) * parseInt(limit));
    const [rows] = await db.execute(query, params);
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.confirm = async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM bookings WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Booking tidak ditemukan' });
    if (rows[0].status !== 'pending') return res.status(400).json({ success: false, message: 'Status tidak valid untuk konfirmasi' });
    await db.execute('UPDATE bookings SET status = ? WHERE id = ?', ['confirmed', req.params.id]);
    res.json({ success: true, message: 'Booking berhasil dikonfirmasi' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
