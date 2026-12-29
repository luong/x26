-- Dữ liệu giả lập cho SQLite; chạy sau elective-schema.sql.
PRAGMA foreign_keys = ON;
BEGIN TRANSACTION;
INSERT INTO HOCSINH (maHS, hoTen, lop, ngaySinh) VALUES
('HS01', 'Nguyễn An', '11A1', '2009-03-12'),
('HS02', 'Trần Bình', '11A1', '2009-07-20'),
('HS03', 'Lê Chi', '11A2', '2009-11-05'),
('HS04', 'Phạm Dũng', '11A2', '2009-01-18'),
('HS05', 'Hoàng Hà', '11A3', '2009-09-09');
INSERT INTO MONHOC (maMon, tenMon, giaoVien) VALUES
('MH01', 'Tin học', 'Trần Minh'),
('MH02', 'Tiếng Anh', 'Lê Lan'),
('MH03', 'Mĩ thuật', 'Phạm Hoa'),
('MH04', 'Âm nhạc', 'Nguyễn Hùng');
INSERT INTO DANGKY (maDK, maHS, maMon, ngayDangKy) VALUES
('DK01', 'HS01', 'MH01', '2026-03-01'),
('DK02', 'HS01', 'MH02', '2026-03-02'),
('DK03', 'HS02', 'MH01', '2026-03-01'),
('DK04', 'HS03', 'MH03', '2026-03-03'),
('DK05', 'HS04', 'MH02', '2026-03-04'),
('DK06', 'HS03', 'MH01', '2026-03-05');
COMMIT;
