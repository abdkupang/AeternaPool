-- =============================================
-- AETERNA POOL - Billiard Booking System
-- Database Schema with Dummy Data
-- =============================================

CREATE DATABASE IF NOT EXISTS aeterna_pool CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE aeterna_pool;

-- =============================================
-- TABLE: users
-- =============================================
CREATE TABLE users (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NULL,
    role ENUM('admin','user') NOT NULL DEFAULT 'user',
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    avatar VARCHAR(255) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- TABLE: billiard_tables
-- =============================================
CREATE TABLE billiard_tables (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    table_number VARCHAR(10) NOT NULL,
    name VARCHAR(100) NOT NULL,
    type ENUM('standard','vip','tournament') NOT NULL DEFAULT 'standard',
    price_per_hour DECIMAL(10,2) NOT NULL,
    status ENUM('available','in_use','maintenance') NOT NULL DEFAULT 'available',
    description TEXT NULL,
    image VARCHAR(255) NULL,
    features JSON NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_table_number (table_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- TABLE: bookings
-- =============================================
CREATE TABLE bookings (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    booking_code VARCHAR(20) NOT NULL,
    user_id INT UNSIGNED NOT NULL,
    table_id INT UNSIGNED NOT NULL,
    booking_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    duration_hours DECIMAL(4,2) NOT NULL,
    total_price DECIMAL(12,2) NOT NULL,
    status ENUM('pending','confirmed','cancelled','completed') NOT NULL DEFAULT 'pending',
    notes TEXT NULL,
    cancelled_at TIMESTAMP NULL,
    cancel_reason TEXT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_booking_code (booking_code),
    CONSTRAINT fk_bookings_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_bookings_table FOREIGN KEY (table_id) REFERENCES billiard_tables (id) ON DELETE CASCADE ON UPDATE CASCADE,
    INDEX idx_bookings_date (booking_date),
    INDEX idx_bookings_status (status),
    INDEX idx_bookings_user (user_id),
    INDEX idx_bookings_table (table_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- TABLE: booking_details
-- =============================================
CREATE TABLE booking_details (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    booking_id INT UNSIGNED NOT NULL,
    description VARCHAR(255) NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    quantity DECIMAL(4,2) NOT NULL DEFAULT 1,
    subtotal DECIMAL(12,2) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_bdetails_booking FOREIGN KEY (booking_id) REFERENCES bookings (id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- TABLE: payments
-- =============================================
CREATE TABLE payments (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    booking_id INT UNSIGNED NOT NULL,
    user_id INT UNSIGNED NOT NULL,
    amount DECIMAL(12,2) NOT NULL,
    payment_method VARCHAR(50) NOT NULL DEFAULT 'transfer',
    payment_proof VARCHAR(255) NULL,
    status ENUM('pending','verified','rejected') NOT NULL DEFAULT 'pending',
    verified_by INT UNSIGNED NULL,
    verified_at TIMESTAMP NULL,
    reject_reason TEXT NULL,
    notes TEXT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_payments_booking FOREIGN KEY (booking_id) REFERENCES bookings (id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_payments_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_payments_verifier FOREIGN KEY (verified_by) REFERENCES users (id) ON DELETE SET NULL ON UPDATE CASCADE,
    INDEX idx_payments_status (status),
    INDEX idx_payments_booking (booking_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- TABLE: schedules (operating hours & closures)
-- =============================================
CREATE TABLE schedules (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    day_of_week TINYINT UNSIGNED NULL COMMENT '0=Sunday,1=Monday,...,6=Saturday. NULL=specific date',
    specific_date DATE NULL,
    open_time TIME NOT NULL DEFAULT '09:00:00',
    close_time TIME NOT NULL DEFAULT '02:00:00',
    is_closed TINYINT(1) NOT NULL DEFAULT 0,
    notes VARCHAR(255) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- DUMMY DATA
-- =============================================

-- bcrypt hash of "password" (10 rounds)
-- $2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi

INSERT INTO users (name, email, password, phone, role, is_active) VALUES
('Admin Aeterna', 'admin@aeterna.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '081234567890', 'admin', 1),
('Budi Santoso', 'budi@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '081234567891', 'user', 1),
('Siti Rahma', 'siti@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '081234567892', 'user', 1),
('Andi Wijaya', 'andi@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '081234567893', 'user', 1),
('Dewi Kusuma', 'dewi@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '081234567894', 'user', 1);

INSERT INTO billiard_tables (table_number, name, type, price_per_hour, status, description, features) VALUES
('T01', 'Meja Standar 1', 'standard', 30000, 'available', 'Meja bilyard standar dengan kualitas terjamin, cocok untuk permainan kasual.', '["Stik 2 buah","Papan skor","AC","Pencahayaan LED"]'),
('T02', 'Meja Standar 2', 'standard', 30000, 'available', 'Meja bilyard standar dengan kualitas terjamin, cocok untuk permainan kasual.', '["Stik 2 buah","Papan skor","AC","Pencahayaan LED"]'),
('T03', 'Meja Standar 3', 'standard', 30000, 'in_use', 'Meja bilyard standar dengan kualitas terjamin, cocok untuk permainan kasual.', '["Stik 2 buah","Papan skor","AC","Pencahayaan LED"]'),
('T04', 'Meja VIP 1', 'vip', 75000, 'available', 'Meja VIP premium dengan fasilitas lengkap, ruangan privat eksklusif.', '["Stik premium 4 buah","Sofa","Mini bar","AC individual","Pencahayaan dimmer","Papan skor digital"]'),
('T05', 'Meja VIP 2', 'vip', 75000, 'available', 'Meja VIP premium dengan fasilitas lengkap, ruangan privat eksklusif.', '["Stik premium 4 buah","Sofa","Mini bar","AC individual","Pencahayaan dimmer","Papan skor digital"]'),
('T06', 'Meja Tournament 1', 'tournament', 120000, 'available', 'Meja turnamen kelas internasional, standar kompetisi profesional.', '["Stik tournament 4 buah","Kain meja premium","Papan skor digital","Kamera pengawas","Pencahayaan profesional","AC industrial"]'),
('T07', 'Meja Standar 4', 'standard', 30000, 'maintenance', 'Meja bilyard standar sedang dalam perawatan rutin.', '["Stik 2 buah","Papan skor","AC","Pencahayaan LED"]'),
('T08', 'Meja VIP 3', 'vip', 75000, 'available', 'Meja VIP premium dengan fasilitas lengkap, ruangan privat eksklusif.', '["Stik premium 4 buah","Sofa","Mini bar","AC individual","Pencahayaan dimmer","Papan skor digital"]');

INSERT INTO bookings (booking_code, user_id, table_id, booking_date, start_time, end_time, duration_hours, total_price, status) VALUES
('AET-20240115-001', 2, 1, '2024-01-15', '10:00:00', '12:00:00', 2, 60000, 'completed'),
('AET-20240115-002', 3, 4, '2024-01-15', '14:00:00', '17:00:00', 3, 225000, 'completed'),
('AET-20240116-001', 4, 2, '2024-01-16', '13:00:00', '15:00:00', 2, 60000, 'confirmed'),
('AET-20240117-001', 5, 6, '2024-01-17', '19:00:00', '22:00:00', 3, 360000, 'pending'),
('AET-20240118-001', 2, 4, '2024-01-18', '10:00:00', '13:00:00', 3, 225000, 'cancelled');

INSERT INTO booking_details (booking_id, description, unit_price, quantity, subtotal) VALUES
(1, 'Meja Standar 1 - 2 jam', 30000, 2, 60000),
(2, 'Meja VIP 1 - 3 jam', 75000, 3, 225000),
(3, 'Meja Standar 2 - 2 jam', 30000, 2, 60000),
(4, 'Meja Tournament 1 - 3 jam', 120000, 3, 360000),
(5, 'Meja VIP 1 - 3 jam', 75000, 3, 225000);

INSERT INTO payments (booking_id, user_id, amount, payment_method, status, verified_by, verified_at) VALUES
(1, 2, 60000, 'transfer', 'verified', 1, '2024-01-14 10:00:00'),
(2, 3, 225000, 'transfer', 'verified', 1, '2024-01-14 15:00:00'),
(3, 4, 60000, 'transfer', 'pending', NULL, NULL),
(4, 5, 360000, 'transfer', 'pending', NULL, NULL);

INSERT INTO schedules (day_of_week, open_time, close_time, is_closed, notes) VALUES
(0, '10:00:00', '01:00:00', 0, 'Minggu'),
(1, '09:00:00', '02:00:00', 0, 'Senin'),
(2, '09:00:00', '02:00:00', 0, 'Selasa'),
(3, '09:00:00', '02:00:00', 0, 'Rabu'),
(4, '09:00:00', '02:00:00', 0, 'Kamis'),
(5, '09:00:00', '03:00:00', 0, 'Jumat'),
(6, '09:00:00', '03:00:00', 0, 'Sabtu');
