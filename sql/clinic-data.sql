-- Dữ liệu giả lập cho SQLite; chạy sau clinic-schema.sql.
PRAGMA foreign_keys = ON;
BEGIN TRANSACTION;
INSERT INTO BENHNHAN (MaBN, TenBN, NgSinh, GioiTinh, DiaChi, DienThoai) VALUES
('BN01', 'Nguyễn An', '2008-03-12', 'Nam', 'Hà Nội', '0901000001'),
('BN02', 'Trần Bình', '2007-07-20', 'Nam', 'Hà Nội', '0901000002'),
('BN03', 'Lê Chi', '2008-11-05', 'Nữ', 'Hải Phòng', '0901000003'),
('BN04', 'Phạm Dũng', '2006-01-18', 'Nam', 'Đà Nẵng', '0901000004'),
('BN05', 'Hoàng Hà', '2009-09-09', 'Nữ', 'Hà Nội', '0901000005');
INSERT INTO BACSI (MaBS, TenBS, NgSinh, GioiTinh, ChuyenKhoa) VALUES
('BS01', 'Nguyễn Minh', '1980-05-10', 'Nam', 'Nội tổng quát'),
('BS02', 'Trần Lan', '1985-08-22', 'Nữ', 'Nhi'),
('BS03', 'Lê Hùng', '1978-02-14', 'Nam', 'Tai Mũi Họng'),
('BS04', 'Phạm Mai', '1990-12-01', 'Nữ', 'Da liễu');
INSERT INTO KHAMBENH (MaKB, MaBN, MaBS, NgayKham, YeuCauKham, KetLuan, VienPhi) VALUES
('KB01', 'BN01', 'BS01', '2026-01-10', 'Đau đầu', 'Theo dõi', 200000),
('KB02', 'BN02', 'BS01', '2026-01-11', 'Sốt', 'Cảm cúm', 250000),
('KB03', 'BN03', 'BS02', '2026-01-11', 'Ho', 'Khỏe mạnh', 180000),
('KB04', 'BN01', 'BS03', '2026-01-12', 'Đau họng', 'Viêm họng', 300000),
('KB05', 'BN04', 'BS01', '2026-01-13', 'Mệt mỏi', 'Theo dõi', 350000),
('KB06', 'BN03', 'BS02', '2026-01-15', 'Khám định kỳ', 'Khỏe mạnh', 150000);
COMMIT;
