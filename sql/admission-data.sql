-- Dữ liệu giả lập cho SQLite; chạy sau admission-schema.sql.
PRAGMA foreign_keys = ON;
BEGIN TRANSACTION;
INSERT INTO TRUONG (maTruong, tenTruong, chiTieu) VALUES
('TH01', 'THPT Nguyễn Trãi', 400),
('TH02', 'THPT Lê Quý Đôn', 300),
('TH03', 'THPT Trần Phú', 350),
('TH04', 'THPT Chu Văn An', 250);
INSERT INTO HOCSINH (maHS, hoTen, ngaySinh) VALUES
('TS01', 'Nguyễn An', '2011-03-12'),
('TS02', 'Trần Bình', '2011-07-20'),
('TS03', 'Lê Chi', '2011-11-05'),
('TS04', 'Phạm Dũng', '2011-01-18'),
('TS05', 'Hoàng Hà', '2011-09-09');
INSERT INTO DANGKY (maHS, maTruong, thuTuNV) VALUES
('TS01', 'TH01', 1),
('TS01', 'TH02', 2),
('TS02', 'TH02', 1),
('TS02', 'TH03', 2),
('TS03', 'TH01', 1),
('TS04', 'TH03', 1),
('TS04', 'TH01', 2);
COMMIT;
