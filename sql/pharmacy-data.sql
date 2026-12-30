-- Dữ liệu giả lập cho SQLite; chạy sau khi tạo các bảng theo thiết kế.
PRAGMA foreign_keys = ON;
BEGIN TRANSACTION;
INSERT INTO BENHNHAN (MaBN, TenBN, DiaChi) VALUES
('BN01','Nguyễn An','Hà Nội'),
('BN02','Trần Bình','Hà Nội'),
('BN03','Lê Chi','Huế'),
('BN04','Phạm Dũng','Đà Nẵng'),
('BN05','Hoàng Hà','Huế');
INSERT INTO HOADON (MaHD, MaBN, NgayBan) VALUES
('HD01','BN01','2026-01-10'),
('HD02','BN02','2026-01-11'),
('HD03','BN01','2026-01-11'),
('HD04','BN03','2026-01-12'),
('HD05','BN04','2026-01-12');
INSERT INTO THUOC (MaThuoc, TenThuoc, DonGia) VALUES
('T01','Paracetamol',2000),
('T02','Vitamin C',1000),
('T03','Oresol',5000);
INSERT INTO THUOCBAN (MaHD, MaThuoc, SoLuong, DonGia, ThanhTien) VALUES
('HD01','T01',10,2000,20000),
('HD01','T02',20,1000,20000),
('HD02','T01',5,2000,10000),
('HD02','T03',3,5000,15000),
('HD03','T02',10,1000,10000),
('HD04','T03',4,5000,20000),
('HD05','T01',10,2000,20000),
('HD05','T02',15,1000,15000);
COMMIT;
