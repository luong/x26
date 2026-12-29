-- Dữ liệu giả lập cho SQLite; chạy sau library-schema.sql.
PRAGMA foreign_keys = ON;
BEGIN TRANSACTION;
INSERT INTO SACH (MaSach, TenSach, TacGia, NamXB) VALUES
('S01', 'Dế Mèn phiêu lưu ký', 'Tô Hoài', 1941),
('S02', 'Lão Hạc', 'Nam Cao', 1943),
('S03', 'Cho tôi xin một vé đi tuổi thơ', 'Nguyễn Nhật Ánh', 2008),
('S04', 'Toán 11', 'Nhóm tác giả', 2023),
('S05', 'Tin học 11', 'Nhóm tác giả', 2023);
INSERT INTO DOCGIA (MaDG, HoTen, NgaySinh) VALUES
('DG01', 'Nguyễn An', '2009-03-12'),
('DG02', 'Trần Bình', '2009-07-20'),
('DG03', 'Lê Chi', '2009-11-05'),
('DG04', 'Phạm Dũng', '2009-01-18'),
('DG05', 'Hoàng Hà', '2009-09-09');
INSERT INTO MUON (MaSach, MaDG, NgayMuon, NgayTra) VALUES
('S01', 'DG01', '2026-01-10', '2026-01-15'),
('S02', 'DG02', '2026-01-11', '2026-01-18'),
('S03', 'DG01', '2026-01-12', NULL),
('S04', 'DG03', '2026-01-15', '2026-01-20'),
('S01', 'DG04', '2026-01-20', '2026-01-25'),
('S01', 'DG01', '2026-02-01', NULL);
COMMIT;
