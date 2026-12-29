-- SQLite: tạo bảng trên cơ sở dữ liệu trống trước admission-data.sql.
PRAGMA foreign_keys = ON;
CREATE TABLE TRUONG (maTruong VARCHAR(10) PRIMARY KEY NOT NULL, tenTruong VARCHAR(100) NOT NULL, chiTieu INTEGER NOT NULL CHECK(typeof(chiTieu)='integer' AND chiTieu>=0));
CREATE TABLE HOCSINH (maHS VARCHAR(10) PRIMARY KEY NOT NULL, hoTen VARCHAR(100) NOT NULL, ngaySinh DATE NOT NULL);
CREATE TABLE DANGKY (maHS VARCHAR(10) NOT NULL REFERENCES HOCSINH(maHS), maTruong VARCHAR(10) NOT NULL REFERENCES TRUONG(maTruong), thuTuNV INTEGER NOT NULL CHECK(typeof(thuTuNV)='integer' AND thuTuNV>0), PRIMARY KEY(maHS, maTruong), UNIQUE(maHS, thuTuNV));
