const db = require('../config/database');

exports.getStats = async (req, res) => {
  try {
    const [[totalUsers]] = await db.execute('SELECT COUNT(*) as count FROM users WHERE role = ?', ['user']);
    const [[totalTables]] = await db.execute('SELECT COUNT(*) as count FROM billiard_tables WHERE is_active = 1');
    const [[totalBookings]] = await db.execute('SELECT COUNT(*) as count FROM bookings');
    const [[pendingBookings]] = await db.execute("SELECT COUNT(*) as count FROM bookings WHERE status = 'pending'");
    const [[confirmedBookings]] = await db.execute("SELECT COUNT(*) as count FROM bookings WHERE status = 'confirmed'");
    const [[revenue]] = await db.execute(
      "SELECT COALESCE(SUM(b.total_price), 0) as total FROM bookings b JOIN payments p ON b.id = p.booking_id WHERE p.status = 'verified'"
    );
    const [[pendingPayments]] = await db.execute("SELECT COUNT(*) as count FROM payments WHERE status = 'pending'");

    const [recentBookings] = await db.execute(
      `SELECT b.booking_code, b.booking_date, b.total_price, b.status,
        u.name as user_name, t.name as table_name
       FROM bookings b JOIN users u ON b.user_id = u.id JOIN billiard_tables t ON b.table_id = t.id
       ORDER BY b.created_at DESC LIMIT 5`
    );

    const [monthlyRevenue] = await db.execute(
      `SELECT DATE_FORMAT(b.booking_date,'%Y-%m') as month,
        SUM(b.total_price) as revenue, COUNT(b.id) as bookings
       FROM bookings b JOIN payments p ON b.id = p.booking_id
       WHERE p.status = 'verified'
       GROUP BY month ORDER BY month DESC LIMIT 6`
    );

    res.json({
      success: true,
      data: {
        total_users: totalUsers.count,
        total_tables: totalTables.count,
        total_bookings: totalBookings.count,
        pending_bookings: pendingBookings.count,
        confirmed_bookings: confirmedBookings.count,
        total_revenue: revenue.total,
        pending_payments: pendingPayments.count,
        recent_bookings: recentBookings,
        monthly_revenue: monthlyRevenue
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
