# SQL Quiz — Câu hỏi và đáp án đang lưu

Tổng cộng **102 câu**, chia thành THPT-1 đến THPT-6; năm bộ đầu có 20 câu, bộ cuối có 2 câu.

Đây là bản xuất để tự rà soát: giữ nguyên nội dung và đáp án hiện có, đã cập nhật các sửa đổi định dạng được yêu cầu; đáp án giữ nguyên để tiếp tục kiểm tra.

Số thứ tự bên dưới là thứ tự trong bản xuất của từng bộ; không phải vị trí hiển thị khi làm bài. Khi đối chiếu, dùng ID cố định. Các phương án trắc nghiệm giữ thứ tự dữ liệu gốc, chưa đảo.

## THPT-1

Số câu: **20**.

### Câu 1 — Trắc nghiệm

**ID:** `2026-cum-chuyen-mon-so-8-ca-mau-ma-0801-I-15`

2026: Cụm chuyên môn số 8 · Mã đề 0801

Thành phần nào trong một bảng dữ liệu quan hệ được chọn để định danh duy nhất cho mỗi hàng (bản ghi) trong bảng đó và đảm bảo không được chứa giá trị trùng lặp hoặc giá trị rỗng (NULL)?

**A.** Thuộc tính mô tả (Attribute).

**B.** Trường chỉ số phụ (Index).

**C.** Khóa ngoại (Foreign Key).

**D.** Khóa chính (Primary Key).

**Đáp án đang lưu: D.** Khóa chính (Primary Key).

---

### Câu 2 — Trắc nghiệm

**ID:** `2026-so-gd-dt-ha-tinh-I-22`

2026: Hà Tĩnh · Đề tham khảo

Nội dung nào KHÔNG đúng trong việc tổ chức dữ liệu trong CSDL quan hệ?

**A.** Cơ sở dữ liệu tập hợp các bảng dữ liệu có liên quan với nhau.

**B.** Mỗi hàng trong bảng được gọi là một bản ghi.

**C.** Mỗi bảng gồm nhiều cột, mỗi cột của bảng được gọi là một trường.

**D.** Một số bảng không cần khóa chính.

**Đáp án đang lưu: D.** Một số bảng không cần khóa chính.

---

### Câu 3 — Trắc nghiệm

**ID:** `2026-so-gd-dt-ca-mau-lan-1-I-03`

2026: Cà Mau · Lần 1

Hoạt động nào sau đây thuộc nhóm các thao tác cập nhật dữ liệu thường xuyên trong một hệ cơ sở dữ liệu?

**A.** Sắp xếp danh sách theo tên.

**B.** Thêm bản ghi mới vào bảng.

**C.** Tìm kiếm thông tin khách hàng.

**D.** Lập các báo cáo định kì tháng.

**Đáp án đang lưu: B.** Thêm bản ghi mới vào bảng.

---

### Câu 4 — Trắc nghiệm

**ID:** `2026-so-gd-dt-ca-mau-ma-0804-I-05`

2026: Cà Mau · Mã đề 0804

Câu lệnh SQL nào sau đây dùng để thêm một bản ghi mới vào bảng Hoc_Sinh?

**A.** ```sql
INSERT INTO Hoc_Sinh VALUES (...);
```

**B.** ```sql
INSERT INTO VALUES Hoc_Sinh (...);
```

**C.** ```sql
UPDATE Hoc_Sinh INSERT VALUES (...);
```

**D.** ADD INTO Hoc_Sinh VALUES (...);

**Đáp án đang lưu: A.** ```sql
INSERT INTO Hoc_Sinh VALUES (...);
```

---

### Câu 5 — Đúng/Sai

**ID:** `2026-so-gd-dt-nghe-an-ma-0901-2-II-06`

2026: Nghệ An · Mã đề 0901

Dữ liệu về kết quả học tập các môn đánh giá bằng điểm số của học sinh trong 3 năm: năm 2024 (năm học 2023 – 2024), năm 2025 (năm học 2024 – 2025), năm 2026 (năm học 2025 – 2026) được nhà trường thu thập nhằm phục vụ công tác quản lí và đánh giá chất lượng giáo dục. Để lưu trữ và khai thác dữ liệu, cần tạo cơ sở dữ liệu với các bảng sau:

● HOCSINH (MaHS, HoTen, Lop): Lưu thông tin Mã học sinh, Họ tên, lớp.

● MONHOC (MaMH, TenMH): Lưu thông tin Mã môn học, Tên môn học.

● KETQUA (MaHS, MaMH, Nam, DiemTB): Lưu thông tin Mã học sinh, Mã môn học, Năm, Điểm trung bình. Sau khi tìm hiểu các phần mềm để quản trị cơ sở dữ liệu trên, một số bạn học sinh đưa ra các ý kiến sau:

**Ý a.**

Khi lưu trữ vào một bảng tính trong Excel gồm các cột: MaHS, HoTen, Lop, MaMH, TenMH, Nam, DiemTB dữ liệu vẫn đảm bảo không bị dư thừa.

**Đáp án đang lưu: Sai**

**Ý b.**

Trong phần mềm quản trị cơ sở dữ liệu, cần chọn nhóm 2 trường MaHS, MaMH làm khoá chính cho bảng KETQUA.

**Đáp án đang lưu: Sai**

**Ý c.**

Để đưa ra thông tin gồm Họ tên, Tên môn học, Năm và Điểm trung bình của những học sinh có Mã môn học là MH01 trong năm 2025 có thể thực hiện truy vấn sau:

```sql
SELECT HOCSINH.HoTen, MONHOC.TenMH, KETQUA.Nam, KETQUA.DiemTB
FROM HOCSINH
INNER JOIN KETQUA ON HOCSINH.MaHS = KETQUA.MaHS
INNER JOIN MONHOC ON KETQUA.MaMH = MONHOC.MaMH
WHERE KETQUA.MaMH = 'MH01' AND KETQUA.Nam = 2025;
```

**Đáp án đang lưu: Đúng**

**Ý d.**

Khi tạo bảng MONHOC trong phần mềm quản trị cơ sở dữ liệu, chọn trường MaMH rồi thiết lập trường này làm khóa chính của bảng.

**Đáp án đang lưu: Đúng**

---

### Câu 6 — Đúng/Sai

**ID:** `2026-so-gd-dt-ca-mau-ma-0804-II-05`

2026: Cà Mau · Mã đề 0804

Nhóm học sinh xây dựng cơ sở dữ liệu quản lí khách sạn gồm có hai bảng với cấu trúc như sau:

- PHONG (MaPhong, LoaiPhong, TrangThai, GiaTien) lưu thông tin: mã phòng, loại phòng, trạng thái (phòng trống hoặc đã đặt) và giá tiền.

- KHACH_HANG (MaKH, TenKH, DiaChi) lưu thông tin: mã khách hàng, tên khách hàng và địa chỉ. Sau khi thảo luận, nhóm đã đưa ra một số nhận xét về các thao tác truy vấn dữ liệu như sau:

**Ý a.**

Câu lệnh

```sql
SELECT *
FROM PHONG
WHERE GiaTien < 1000000;
```

sẽ liệt kê tất cả thông tin của các phòng có giá dưới 1 triệu đồng.

**Đáp án đang lưu: Đúng**

**Ý b.**

Nếu muốn đổi tên khách hàng có mã 'KH05' thành 'Nguyen Van A', ta dùng câu lệnh:

```sql
UPDATE KhachHang SET MaKH = 'KH05' WHERE TenKH = 'Nguyen Van A';
```

**Đáp án đang lưu: Sai**

**Ý c.**

Câu lệnh

```sql
DELETE
FROM PHONG
WHERE MaPhong = 'P101';
```

thực hiện việc xóa thông tin của phòng 'P101'.

**Đáp án đang lưu: Đúng**

**Ý d.**

Câu lệnh

```sql
SELECT COUNT(MaPhong)
FROM PHONG
WHERE TrangThai = 'Trống';
```

được dùng để tính tổng số tiền thu được từ các phòng đang trống.

**Đáp án đang lưu: Sai**

---

### Câu 7 — Đúng/Sai

**ID:** `2026-so-gd-dt-ninh-binh-lan-3-ma-0501-II-06`

2026: Ninh Bình · Lần 3 · Mã đề 0501

Để hỗ trợ việc quản lý hàng hoá tại một siêu thị, người ta xây dựng một phần mềm với cơ sở dữ liệu quan hệ gồm 3 bảng có cấu trúc như sau:

• KHACHHANG (MaKH, Ten, SDT): Lưu thông tin khách hàng.

• MATHANG (MaMH, TenMH, Gianhap, Giaban, Soluong): Lưu thông tin mặt hàng.

• HOADON (MaHD, MaKH, MaMH, Ngaylaphoadon): Lưu thông tin hóa đơn. Hãy cho biết mỗi nhận định sau là Đúng hay Sai:

**Ý a.**

Có thể cập nhật MaKH trong HOADON thành NULL (nếu được phép) trước khi xoá khách hàng để đảm bảo toàn vẹn dữ liệu.

**Đáp án đang lưu: Đúng**

**Ý b.**

Để tìm kiếm mặt hàng theo tên, có thể sử dụng câu lệnh SQL sau:

```sql
SELECT MaMH, TenMH, GiaNhap, GiaBan, SoLuong
FROM MATHANG
WHERE TenMH LIKE '%ten_can_tim%';
```

**Đáp án đang lưu: Đúng**

**Ý c.**

Để tìm 10 mặt hàng bán chậm nhất, có thể dùng JOIN và sắp xếp tăng dần mà không cần xét các mặt hàng chưa bán.

**Đáp án đang lưu: Sai**

**Ý d.**

Giả sử HOADON.MaKH là khóa ngoại tham chiếu KHACHHANG.MaKH và được đặt chế độ chặn xóa bản ghi đang được tham chiếu. Người dùng vẫn có thể xóa trực tiếp khách hàng đang có hóa đơn mà không cần xử lý các hóa đơn liên quan.

**Đáp án đang lưu: Sai**

---

### Câu 8 — Đúng/Sai

**ID:** `2026-so-gd-dt-nghe-an-ma-0901-II-02`

2026: Nghệ An · Mã đề 0901

Trong giờ thực hành về chủ đề Cơ sở dữ liệu. Giáo viên giao cho nhóm của An thiết kế CSDL để quản lí thông tin nhân sự cho một công ty xây dựng, An đã thiết kế cơ sở dữ liệu với 3 bảng như sau:

NHANVIEN (MaNV, TenNV, NgaySinh, GioiTinh, PhongBan, DiaChi): lưu thông tin Mã nhân viên, Tên nhân viên, Ngày sinh, Giới tính, Phòng ban, Địa chỉ.

DUAN (MaDA, TenDA): lưu thông tin Mã dự án, Tên dự án.

PHANCONG (MaNV, MaDA, SoGioLam): lưu thông tin Mã nhân viên, Mã dự án, Số giờ làm việc của nhân viên trong dự án. Một số học sinh trong nhóm có ý kiến về việc sử dụng phần mềm khai thác cơ sở dữ liệu trên như sau:

**Ý a.**

Trong bảng DUAN trường MaDA là khóa chính.

**Đáp án đang lưu: Đúng**

**Ý b.**

Trong bảng PHANCONG, trường MaNV là đủ để xác định duy nhất mỗi bản ghi.

**Đáp án đang lưu: Sai**

**Ý c.**

Để đưa ra được thông tin gồm: Tên nhân viên, Tên dự án, Số giờ làm việc của nhân viên có tên là: Hồ Văn Bình, có thể thực hiện các câu truy vấn với các thành phần sau:

-  Các  bảng  và  các  trường  được  chọn:  NHANVIEN.TenNV,  DUAN.TenDA, PHANCONG.SoGioLam.

- Các bảng được liên kết qua khoá: NHANVIEN liên kết PHANCONG qua khoá MaNV, DUAN liên kết PHANCONG qua khoá MaDA.

- Điều kiện kết xuất dữ liệu: NHANVIEN.TenNV = 'Hồ Văn Bình'.

**Đáp án đang lưu: Đúng**

**Ý d.**

Phần mềm quản trị cơ sở dữ liệu có thể xử lí và kết xuất thông tin gồm: Tên nhân viên, Phòng ban, tổng số giờ làm việc chỉ thông qua bảng PHANCONG.

**Đáp án đang lưu: Sai**

---

### Câu 9 — Đúng/Sai

**ID:** `2026-cum-chuyen-mon-so-10-dak-lak-ma-0501-II-02`

2026: Đắk Lắk – Cụm chuyên môn số 10 · Mã đề 0501

Để hỗ trợ việc quản lý thông tin khóa học tại một trường Đại học, cơ sở dữ liệu quan hệ được xây dựng với 3 bảng có cấu trúc như sau:

• SINHVIEN (MaSV, HoTen, GioiTinh) lưu thông tin: mã sinh viên, họ tên sinh viên, giới tính.

• KHOAHOC (MaKH, TenKH, NgayBD, NgayKT) lưu thông tin: mã khóa học, tên khóa học, ngày bắt đầu, ngày kết thúc.

• DANGKY (MaKH, MaSV, Diem) lưu thông tin: mã khóa học, mã sinh viên, điểm số của sinh viên. Sau khi tìm hiểu cơ sở dữ liệu trên, một số học sinh đưa ra các ý kiến sau:

**Ý a.**

MaKH là một trường tương ứng với một cột của bảng KHOAHOC.

**Đáp án đang lưu: Đúng**

**Ý b.**

Bộ hai thuộc tính MaSV và MaKH là khóa chính của bảng DANGKY.

**Đáp án đang lưu: Đúng**

**Ý c.**

Chỉ cần liên kết hai bảng SINHVIEN và DANGKY theo khóa MaSV là ta có thể kết xuất được thông tin gồm: mã sinh viên, họ tên sinh viên, tên khóa học và điểm số của sinh viên trong khóa học.

**Đáp án đang lưu: Sai**

**Ý d.**

Để đưa ra được thông tin gồm họ tên sinh viên, giới tính, điểm số của sinh viên có mã khóa học là “K2005”, có thể thực hiện câu truy vấn với các thành phần như sau:

•  Các  bảng  và  trường  được  chọn:  SINHVIEN.HoTen,  SINHVIEN.GioiTinh, DANGKY.Diem.

• Các bảng được liên kết qua khóa: SINHVIEN liên kết DANGKY qua khóa MaSV.

• Điều kiện kết xuất dữ liệu: DANGKY.MaKH = "K2005".

**Đáp án đang lưu: Đúng**

---

### Câu 10 — Đúng/Sai

**ID:** `2026-chinh-thuc-II-5`

**Nguồn:** 2026: Chính thức · Câu II.5

Một chủ nông trại dùng phần mềm để quản lí dữ liệu về các vườn cây với cơ sở dữ liệu gồm các bảng sau:
• VUON_CAY(maVC, tenVC, diaDiem, dienTich): lưu mã vườn cây, tên vườn cây, địa điểm và diện tích của từng vườn; Mỗi mã vườn cây xác định duy nhất một vườn.
• LOAI_CAY(maLC, tenLC) lưu mã loại cây, tên loại cây; Mỗi mã loại cây xác định duy nhất một loại cây.
• THONG_KE(maVC, maLC, namTK, soLuong, sanLuong) lưu mã vườn cây, mã loại cây, năm thống kê, số lượng và sản lượng của từng loại cây (tính bằng kilôgam) trong từng vườn theo năm; Mỗi vườn trồng một hoặc nhiều loại cây; Mỗi loại cây được trồng ở một số vườn khác nhau.
Có một số nhận xét như sau về việc sử dụng phần mềm để tạo và khai thác cơ sở dữ liệu trên:

**Ý a.**

Để tạo cấu trúc bảng LOAI_CAY, có các thao tác sau cần thực hiện: Tạo bảng mới; Đặt tên bảng; Tạo và xác định kiểu dữ liệu cho các trường; Thiết lập khoá chính.

**Đáp án đang lưu: Đúng**

**Ý b.**

Trong bảng LOAI_CAY, không thể thiết lập trường maLC có kiểu số nguyên và tự động tăng.

**Đáp án đang lưu: Sai**

**Ý c.**

Để đảm bảo tính nhất quán của dữ liệu, khi nhập dữ liệu cho trường maVC của bảng THONG_KE, cần nhập giá trị là một trong các giá trị đã có của trường maVC của bảng VUON_CAY.

**Đáp án đang lưu: Đúng**

**Ý d.**

Để đưa ra thông tin gồm tên loại cây, tên vườn và sản lượng của các loại cây trong các vườn có sản lượng năm 2025 lớn hơn 3 000 kilôgam, cần thực hiện truy vấn với các thành phần sau:

• Các trường và bảng được chọn: LOAI_CAY.tenLC, VUON_CAY.tenVC, THONG_KE.sanLuong.
• Các cặp bảng được liên kết qua khoá tương ứng: VUON_CAY và THONG_KE qua maVC; VUON_CAY và LOAI_CAY qua maLC.
• Điều kiện truy vấn: THONG_KE.namTK = 2025 và THONG_KE.sanLuong > 3000.

**Đáp án đang lưu: Sai**

---

### Câu 11 — Đúng/Sai

**ID:** `2026-cum-cac-truong-thpt-gdtx-bac-ninh-lan-1-ma-0501-II-06`

2026: Cụm các trường THPT, GDTX · Lần 1 · Mã đề 0501

Một trường học sử dụng phần mềm quản lí học sinh với cơ sở dữ liệu quan hệ gồm 3 bảng có cấu trúc như sau:

HOCSINH (Mahs, Hoten, NgaySinh, GioiTinh, MaLop): Lưu thông tin học sinh bao gồm mã học sinh, họ tên, ngày sinh, giới tính, mã lớp của học sinh.

LOP (MaLop, TenLop): Lưu thông tin lớp học gồm mã lớp, tên lớp của học sinh.

KETQUA (Mahs, MonHoc, DiemThi): Lưu thông tin kết quả học tập của học sinh bao gồm mã học sinh, môn học và điểm thi của môn học đó. Một số bạn học sinh đưa ra nhận xét về khai thác CSDL trên như sau:

**Ý a.**

Mahs là trường khóa chính của bảng HOCSINH.

**Đáp án đang lưu: Đúng**

**Ý b.**

Trong mô hình quan hệ, mỗi hàng trong bảng HOCSINH thể hiện thông tin của một học sinh.

**Đáp án đang lưu: Đúng**

**Ý c.**

Để biết tên học sinh và tên lớp học sinh đang theo học, chỉ cần sử dụng bảng LOP và bảng KETQUA.

**Đáp án đang lưu: Sai**

**Ý d.**

Sử dụng câu lệnh SQL là:

```sql
SELECT *
FROM KETQUA
WHERE Mahs=10 để đưa ra thông tin học sinh và kết quả học tập của học sinh có Mahs=10.
```

**Đáp án đang lưu: Sai**

---

### Câu 12 — Đúng/Sai

**ID:** `2026-so-gd-dt-thai-nguyen-lan-2-ma-0501-II-02`

2026: Thái Nguyên · Lần 2 · Mã đề 0501

Quản lý hệ thống thư viện của trường THPT sử dụng CSDL quan hệ với 3 bảng: SACH(MaS, TenS, DonGia); DOCGIA(MaDG, TenDG); MUON_TRA(MaDG, MaS, NgayMuon, NgayTraThucTe). Nhà trường quy định mượn sách không mất phí, nhưng nếu làm mất sách phải đền bù 150% giá trị cuốn sách. Đánh giá về thiết kế và truy vấn trên CSDL này:

**Ý a.**

Câu lệnh sau trả về một số duy nhất là tổng số lượt mượn sách đã được lưu trong MUON_TRA:```sql
SELECT MaDG, MaS
FROM MUON_TRA;
```

**Đáp án đang lưu: Sai**


**Ý b.**

Để tính tiền phạt làm mất sách, biểu thức đền bù giá trị phải được đi kèm với điều kiện lọc tại trường NgayTraThucTe bằng giá trị 0.

**Đáp án đang lưu: Sai**

**Ý c.**

Để thiết lập khóa chính cho bảng MUON_TRA nhằm ngăn chặn trùng lặp, quản trị viên chỉ cần sử dụng khóa tổ hợp gồm hai trường MaDG, MaS.

**Đáp án đang lưu: Sai**

**Ý d.**

Giả sử MUON_TRA.MaDG là khóa ngoại tham chiếu DOCGIA.MaDG và được đặt chế độ chặn xóa bản ghi đang được tham chiếu. Khi một độc giả vẫn còn lượt mượn trong MUON_TRA, hệ quản trị sẽ từ chối thao tác xóa trực tiếp độc giả đó khỏi DOCGIA.

**Đáp án đang lưu: Đúng**

---

### Câu 13 — Đúng/Sai

**ID:** `2026-cum-cac-truong-phia-bac-lao-cai-ma-0501-II-06`

2026: Cụm các trường phía Bắc · Mã đề 0501

Trong dự án cuối kì, một nhóm học sinh xây dựng CSDL “Quản lí điểm thi” cho nhà trường. Hệ thống gồm ba bảng dữ liệu được thiết kế như sau:

HOCSINH (MaHS, HoTen, Lop) – Lưu thông tin mã học sinh, họ tên và lớp.

MONHOC (MaMon, TenMon) – Lưu thông tin mã môn học, tên môn học.

DIEMTHI (MaHS, MaMon, Diem) – Lưu thông tin mã học sinh, mã môn và điểm số đạt được. Kiểm tra và đánh giá thiết kế của nhóm, có các nhận định sau đây:

**Ý a.**

Bảng DIEMTHI bắt buộc phải thiết lập khóa chính (Primary Key) chỉ bằng duy nhất trường MaHS để đảm bảo mỗi học sinh chỉ có một điểm duy nhất trong hệ thống.

**Đáp án đang lưu: Sai**

**Ý b.**

Trong bảng HOCSINH, mỗi hàng dữ liệu chứa thông tin của một học sinh cụ thể được gọi là một bản ghi (record).

**Đáp án đang lưu: Đúng**

**Ý c.**

Để hiển thị danh sách gồm MaHS và Diem của môn học có mã là “TIN”, học sinh sử dụng câu lệnh SQL:

```sql
SELECT MaHS, Diem
FROM DIEMTHI
WHERE MaMon = "TIN";
```

**Đáp án đang lưu: Đúng**

**Ý d.**

Để hiển thị Họ tên học sinh và Điểm của những bạn học lớp “11A1”, học sinh sử dụng câu lệnh SQL:

```sql
SELECT HOCSINH.HoTen, DIEMTHI.Diem
FROM HOCSINH
INNER JOIN DIEMTHI ON HOCSINH.MaHS = DIEMTHI.MaMon
WHERE HOCSINH.Lop = "11A1";
```

**Đáp án đang lưu: Sai**

---

### Câu 14 — Đúng/Sai

**ID:** `2026-lien-truong-cum-chuyen-mon-so-10-hai-phong-lan-1-ma-9001-II-02`

2026: Liên trường, cụm chuyên môn số 10 · Lần 1 · Mã đề 9001

Để thuận tiện cho việc thu thuế của các hộ kinh doanh, Đội thuế đã xây dựng quản lí về doanh thu bán hàng của các cửa hàng từ năm 2024 đến năm 2026 được lưu trữ trong hệ thống quản lí các hộ kinh doanh của khu vực quản lí. Việc quản lí và khai thác dữ liệu này có ý nghĩa quan trọng trong việc theo dõi nộp thuế của từng xã. Để lưu trữ và khai thác dữ liệu doanh thu bán hàng hằng năm theo từng xã, có thể xây dựng cơ sở dữ liệu với các bảng sau: XA (maXa, tenXa): lưu thông tin mã xã và tên xã; mỗi xã có một mã xã duy nhất.

CUAHANG (maCH, maXa, tenCH): lưu thông tin mã cửa hàng, mã xã và tên cửa hàng; mỗi cửa hàng thuộc một xã, mỗi xã có thể có nhiều cửa hàng.

DOANHTHU (maCH, nam, doanhThuTB): lưu thông tin mã cửa hàng, năm và doanh thu trung bình của cửa hàng trong năm đó. Sau khi tìm hiểu cơ sở dữ liệu trên, một số học sinh đưa ra các ý kiến sau:

**Ý a.**

Trường maXa là khóa ngoài của bảng CUAHANG.

**Đáp án đang lưu: Đúng**

**Ý b.**

Nhóm hai trường maCH và nam là khóa chính của bảng DOANHTHU.

**Đáp án đang lưu: Đúng**

**Ý c.**

Chỉ cần liên kết bảng CUAHANG và bảng DOANHTHU theo khóa maCH là có thể kết xuất được đầy đủ thông tin gồm: tên cửa hàng, tên xã, năm và doanh thu trung bình của năm.

**Đáp án đang lưu: Sai**

**Ý d.**

Để đưa ra được thông tin gồm tên cửa hàng, năm và doanh thu trung bình của năm 2025, có thể thực hiện truy vấn với các thành phần sau: Các   bảng   và   trường   được   chọn:   CUAHANG.tenCH,  DOANHTHU.nam, DOANHTHU.doanhThuTB. Các bảng được  liên  kết qua khóa: CUAHANG  liên  kết DOANHTHU qua khóa maCH. Điều kiện kết xuất dữ liệu: DOANHTHU.nam = 2025.

**Đáp án đang lưu: Đúng**

---

### Câu 15 — Đúng/Sai

**ID:** `2026-so-gd-dt-ca-mau-lan-1-II-02`

2026: Cà Mau · Lần 1

Một cơ sở dữ liệu quan hệ quản lý việc mượn trả sách trong thư viện trường học được xây dựng với 2 bảng có cấu trúc như sau:

- SACH (MaSach, TenSach, TacGia, NamXB) lưu thông tin: mã sách, tên sách, tên tác giả và năm xuất bản.

- MUONTRA (MaMT, MaSach, MaHS, NgayMuon, NgayTra): lưu thông tin: mã mượn trả, mã sách, mã học sinh, ngày mượn và ngày trả. Khi tìm hiểu cơ sở dữ liệu trên, một số bạn học sinh đưa ra các nhận xét sau:

**Ý a.**

Trường MaSach trong bảng MUONTRA là khóa ngoài liên kết với bảng SACH.

**Đáp án đang lưu: Đúng**

**Ý b.**

Câu lệnh

```sql
SELECT TenSach
FROM SACH
WHERE TacGia = 'Nam Cao';
```

sẽ trả về kết quả bao gồm cả tên sách và tên tác giả của tất cả các cuốn sách do Nam Cao sáng tác.

**Đáp án đang lưu: Sai**

**Ý c.**

Trường NamXB là một thành phần thuộc khóa chính của bảng SACH.

**Đáp án đang lưu: Sai**

**Ý d.**

Việc thiết kế thêm một trường tên Sngaymuon để lưu thông tin số ngày mượn trực tiếp vào bảng. MUONTRA sẽ gây ra tình trạng dư thừa thông tin trong cơ sở dữ liệu.

**Đáp án đang lưu: Đúng**

---

### Câu 16 — Đúng/Sai

**ID:** `2026-so-gd-dt-ninh-binh-lan-4-ma-0501-II-01`

2026: Ninh Bình · Lần 4 · Mã đề 0501

Một trường học yêu cầu xây dựng CSDL quản lý HỌC SINH, LỚP HỌC, GIÁO VIÊN và PHÂN CÔNG GIẢNG DẠY với các bảng như sau: LopHoc (MaLop, TenLop, SiSo, NamHoc) GiaoVien (MaGV, TenGV, BoMon) HocSinh (MaHS, MaLop, HoTen, NgaySinh, GioiTinh) PhanCong (MaPC, MaLop, MaGV, HocKy, NamHoc) Sau khi thảo luận, nhóm học sinh đưa ra nhận xét sau. Hãy cho biết nhận xét đúng hay sai?

**Ý a.**

Một lớp học trong một năm học có thể có nhiều học sinh, nhưng một học sinh chỉ thuộc một lớp trong năm học đó.

**Đáp án đang lưu: Đúng**

**Ý b.**

Để đảm bảo không có học sinh nào bị gán vào một lớp không tồn tại, cần tạo khóa ngoại từ trường MaLop trong bảng HocSinh tham chiếu đến MaLop trong bảng LopHoc.

**Đáp án đang lưu: Đúng**

**Ý c.**

Nếu một giáo viên được phân công giảng dạy nhiều lớp trong cùng một học kỳ và năm học, thì bảng PhanCong cần có khóa chính là (MaLop, MaHS, HocKy, NamHoc) để tránh trùng lặp.

**Đáp án đang lưu: Sai**

**Ý d.**

Nếu sĩ số lớp (SiSo) có thể xác định bằng cách đếm số học sinh thuộc lớp trong bảng HocSinh, thì việc lưu thêm SiSo trong bảng LopHoc có thể làm dữ liệu bị dư thừa và dễ xảy ra sai lệch khi cập nhật.

**Đáp án đang lưu: Đúng**

---

### Câu 17 — Đúng/Sai

**ID:** `2026-so-gd-dt-dong-nai-lan-1-ma-0501-II-05`

2026: Đồng Nai · Lần 1 · Mã đề 0501

Một bệnh viện triển khai hệ thống quản lý bệnh nhân bằng cơ sở dữ liệu QuanLyBenhNhan gồm các bảng sau:

● BENHNHAN (MaBN, HoTen, NgaySinh, GioiTinh, DiaChi): lưu thông tin mã bệnh nhân, họ tên, ngày sinh, giới tính và địa chỉ; mỗi bệnh nhân có một mã duy nhất.

● BENH (MaBenh, TenBenh, MoTa): lưu thông tin mã bệnh, tên bệnh và mô tả chi tiết; mỗi bệnh có một mã duy nhất.

● DIEUTRI (MaBN, MaBenh, NgayNhapVien, NgayRaVien, KetQua): lưu thông tin mã bệnh nhân, mã bệnh, ngày nhập viện, ngày ra viện và kết quả điều trị. Sau khi tìm hiểu các phần mềm để quản trị cơ sở dữ liệu trên, một số bạn học sinh đưa ra các ý kiến sau:

**Ý a.**

Khi tạo bảng DIEUTRI, cần tạo khóa ngoại liên kết với bảng BENHNHAN và BENH.

**Đáp án đang lưu: Đúng**

**Ý b.**

Khi một bệnh nhân ra viện, MaBN của bệnh nhân đó trong bảng BENHNHAN sẽ tự động xóa.

**Đáp án đang lưu: Sai**

**Ý c.**

Để hiển thị tên bệnh nhân điều trị bệnh 'Cúm' có kết quả là 'Khỏi', sử dụng lệnh truy vấn:

```sql
SELECT HoTen
FROM BENHNHAN INNER JOIN DIEUTRI ON BENHNHAN.MaBN = DIEUTRI.MaBN
INNER JOIN BENH ON DIEUTRI.MaBenh = BENH.MaBenh
WHERE TenBenh = 'Cúm' AND KetQua = 'Khỏi';
```

**Đáp án đang lưu: Đúng**

**Ý d.**

Khi nhập dữ liệu trường MaBN trong bảng BENHNHAN, dữ liệu đó phải tồn tại trong bảng DIEUTRI.

**Đáp án đang lưu: Sai**

---

### Câu 18 — Đúng/Sai

**ID:** `2026-cum-chuyen-mon-so-8-ca-mau-ma-0801-II-05`

2026: Cụm chuyên môn số 8 · Mã đề 0801

Để quản lý thông tin điểm thi học kỳ của học sinh, hệ thống cơ sở dữ liệu của nhà trường sử dụng hệ quản trị CSDL quan hệ với hai bảng dữ liệu:

- Bảng HOC_SINH (MaHS, HoTen, NgaySinh, GioiTinh)

- Bảng DIEM_THI (MaPhieu, MaHS, MonHoc, DiemSo) Các học sinh tiến hành thảo luận về việc thực thi các câu lệnh SQL để khai thác dữ liệu:

**Ý a.**

Để lập danh sách hiển thị gồm “Họ tên học sinh” và “Điểm số” tương ứng, người lập trình có thể truy vấn đơn lẻ trên duy nhất bảng DIEM_THI mà không cần nối bảng.

**Đáp án đang lưu: Sai**

**Ý b.**

Trong cú pháp câu lệnh SQL, từ khóa ORDER BY HoTen DESC được sử dụng để sắp xếp danh sách học sinh theo thứ tự bảng chữ cái giảm dần (từ Z đến A).

**Đáp án đang lưu: Đúng**

**Ý c.**

Thay đổi điểm số môn Tin học của học sinh mã 'HS001' thành 9.5 bằng lệnh:

```sql
UPDATE DIEM_THI SET DiemSo = 9.5
WHERE MaHS = 'HS001' AND MonHoc = 'Tin học';
```

**Đáp án đang lưu: Đúng**

**Ý d.**

Để lấy ra danh sách hiển thị toàn bộ thông tin của tất cả học sinh trong hệ thống, ta dùng lệnh:

```sql
SELECT *
FROM HOC_SINH;
```

**Đáp án đang lưu: Đúng**

---

### Câu 19 — Đúng/Sai

**ID:** `2026-so-gd-dt-quang-ninh-ma-0501-II-05`

2026: Quảng Ninh · Mã đề 0501

Một trường học xây dựng hệ thống quản lý việc đăng ký học môn tự chọn. Cơ sở dữ liệu của hệ thống gồm ba bảng có cấu trúc như sau:

• HOCSINH (maHS, hoTen, lop, ngaySinh) lưu thông tin mã học sinh, họ và tên, lớp và ngày sinh.

• MONHOC (maMon, tenMon, giaoVien) lưu thông tin mã môn học, tên môn và giáo viên phụ trách.

• DANGKY (maDK, maHS, maMon, ngayDangKy) lưu thông tin mã đăng ký, mã học sinh, mã môn học và ngày đăng ký. Một số bạn học sinh đưa ra các ý kiến sau:

**Ý a.**

Một học sinh có thể đăng ký nhiều môn học khác nhau; do đó, mối quan hệ giữa HOCSINH và MONHOC là quan hệ nhiều - nhiều, được thể hiện thông qua bảng DANGKY.

**Đáp án đang lưu: Đúng**

**Ý b.**

Mỗi bảng trong cơ sở dữ liệu hoạt động hoàn toàn độc lập và không cần liên kết với các bảng khác.

**Đáp án đang lưu: Sai**

**Ý c.**

Để lấy thông tin gồm họ tên học sinh, tên môn học và ngày đăng ký, cần thực hiện truy vấn liên kết cả ba bảng HOCSINH, MONHOC và DANGKY.

**Đáp án đang lưu: Đúng**

**Ý d.**

Nếu bảng DANGKY được lưu trữ trên bảng tính Excel thì có thể sử dụng hàm COUNT để đếm số lượt đăng ký môn học.

**Đáp án đang lưu: Đúng**

---

### Câu 20 — Đúng/Sai

**ID:** `2026-so-gd-dt-hai-phong-lan-1-ma-0501-II-02`

2026: Hải Phòng · Lần 1 · Mã đề 0501

Trong thực tế, nhiều cửa hàng điện thoại di động lưu trữ thông tin khách hàng, sản phẩm và hóa đơn bán hàng bằng ghi chép thủ công, nên việc tìm lại thông tin bị mất nhiều thời gian. Một cửa hàng nhỏ quyết định chuyển sang sử dụng một hệ cơ sở dữ liệu để quản lý tập trung và dễ dàng hơn. Nhân viên phụ trách quản lý dữ liệu của cửa hàng đưa ra một số nhận định về cơ sở dữ liệu như sau:

**Ý a.**

Hệ thống lưu trữ và quản lý thông tin của cửa hàng trong tình huống trên là một cơ sở dữ liệu.

**Đáp án đang lưu: Đúng**

**Ý b.**

Trong hệ thống trên, thông tin khách hàng, sản phẩm và hóa đơn được lưu trữ tách rời nhau.

**Đáp án đang lưu: Sai**

**Ý c.**

Việc sử dụng cơ sở dữ liệu giúp giảm trùng lặp dữ liệu và hỗ trợ tìm kiếm thông tin nhanh hơn.

**Đáp án đang lưu: Đúng**

**Ý d.**

Khi muốn kiểm tra danh sách các mặt hàng còn bán được, nhân viên mở phần mềm quản lý → chọn mục “Sản phẩm” → nhập từ khóa tìm kiếm → xem danh sách hiển thị. Nhân viên kết luận rằng kết quả tìm kiếm chính xác là nhờ cơ sở dữ liệu có khả năng tự phân tích và tự sửa các dữ liệu sai trong hệ thống.

**Đáp án đang lưu: Sai**

---

## THPT-2

Số câu: **20**.

### Câu 1 — Trắc nghiệm

**ID:** `2026-cum-chuyen-mon-so-8-ca-mau-ma-0801-I-02`

2026: Cụm chuyên môn số 8 · Mã đề 0801

Trong ngôn ngữ SQL, câu lệnh nào dưới đây được sử dụng để trích xuất hoặc tìm kiếm dữ liệu từ một hoặc nhiều bảng trong hệ cơ sở dữ liệu?

**A.** DELETE

**B.** SELECT

**C.** UPDATE

**D.** INSERT

**Đáp án đang lưu: B.** SELECT

---

### Câu 2 — Trắc nghiệm

**ID:** `2026-so-gd-dt-ha-tinh-I-23`

2026: Hà Tĩnh · Đề tham khảo

Dữ liệu trong CSDL quan hệ phải thỏa mãn một số ràng buộc, gọi là ràng buộc toàn vẹn dữ liệu để đảm bảo tính đúng đắn của dữ liệu. Em hãy chọn ràng buộc SAI?

**A.** Trong một bảng, có thể có các bản ghi hoàn toàn giống nhau.

**B.** Mỗi ô của một bảng chỉ chứa một giá trị.

**C.** Mỗi bảng có một tên phân biệt với các bảng khác cùng CSDL.

**D.** Dữ liệu trên trường được chọn làm khóa chính không trùng nhau.

**Đáp án đang lưu: A.** Trong một bảng, có thể có các bản ghi hoàn toàn giống nhau.

---

### Câu 3 — Trắc nghiệm

**ID:** `2026-chinh-thuc-I-17`

**Nguồn:** 2026: Chính thức · Câu I.17

Thành phần nào sau đây thuộc hệ cơ sở dữ liệu?

**A.** Hệ quản trị cơ sở dữ liệu.

**B.** Tập hợp các trang tính.

**C.** Máy chủ dữ liệu của tổ chức.

**D.** Không gian lưu trữ đám mây.

**Đáp án đang lưu: A.** Hệ quản trị cơ sở dữ liệu.

---

### Câu 4 — Trắc nghiệm

**ID:** `2026-so-gd-dt-ha-tinh-I-24`

2026: Hà Tĩnh · Đề tham khảo

Để quản lí mượn trả sách, một thư viện đã lập CSDL gồm 3 bảng sau: Bảng NGƯỜI ĐỌC gồm có các trường: Số thẻ Thư viện, họ và tên, ngày sinh, lớp. Bảng SÁCH gồm các trường sau: Mã sách, tên sách, số trang, tác giả Bảng MƯỢN – TRẢ gồm các trường sau: Mã sách, Ngày mượn, Ngày trả. Theo em, CSDL trên cần bổ sung trường nào vào bảng để có CSDL đúng?

**A.** Trường Số thẻ Thư viện ở bảng SÁCH để biết người đọc nào đang mượn sách.

**B.** Trường Tác giả ở bảng MƯỢN – TRẢ để biết người đọc đang mượn sách của tác giả nào.

**C.** Trường Số thẻ Thư viện ở bảng MƯỢN – TRẢ để biết người đọc đang mượn những sách nào.

**D.** Trường Mã sách ở bảng NGƯỜI ĐỌC để biết người đọc mượn những sách nào.

**Đáp án đang lưu: C.** Trường Số thẻ Thư viện ở bảng MƯỢN – TRẢ để biết người đọc đang mượn những sách nào.

---

### Câu 5 — Đúng/Sai

**ID:** `2026-truong-thpt-chuyen-luong-van-chanh-dak-lak-ma-0501-II-02`

2026: Trường THPT chuyên Lương Văn Chánh · Mã đề 0501

Để hỗ trợ việc quản lý bán hàng, một Cửa hàng xây dựng cơ sở dữ liệu quan hệ gồm 4 bảng với cấu trúc như sau:

• Bảng SANPHAM (MaSP, TenSP, LoaiSP, GiaSP, SoLuongHangTonKho): lưu các thông tin về Sản phẩm bao gồm: Mã sản phẩm, Tên sản phẩm, Loại sản phẩm, Giá sản phẩm, Số lượng hàng tồn kho. Mỗi Sản phẩm có một Mã sản phẩm duy nhất.

• Bảng KHACHHANG (MaKH, HoTenKH, Email, SoDienThoai): lưu các thông tin về Khách hàng bao gồm: Mã khách hàng, Họ tên khách hàng, Email, Số điện thoại. Mỗi Khách hàng có một Mã khách hàng duy nhất.

• Bảng DONHANG (MaDH, MaKH, NgayDatHang, TongTien, TrangThai): lưu các thông tin về Đơn hàng bao gồm: Mã đơn hàng, Mã khách hàng, Ngày đặt hàng, Tổng tiền, Trạng thái đơn hàng (Đã hoàn thành, Đã hủy, Chờ xử lí). Mỗi Đơn hàng chỉ thuộc về một Khách hàng và một Khách hàng có thể có nhiều Đơn hàng.

• Bảng CHITIETDONHANG (MaChiTietDH, MaDH, MaSP, SoLuong): lưu các thông tin về Chi tiết đơn hàng bao gồm: Mã chi tiết đơn hàng, Mã đơn hàng, Mã sản phẩm, Số lượng mua. Mỗi Mã chi tiết đơn hàng chỉ thuộc về một Đơn hàng và một Đơn hàng có thể có nhiều Mã chi tiết đơn hàng. Sau khi tìm hiểu cơ sở dữ liệu trên, một số học sinh đưa ra các nhận xét sau:

**Ý a.**

Trong bảng CHITIETDONHANG, khóa chính được thiết lập bao gồm tổ hợp ba trường: MaChiTietDH, MaDH và MaSP.

**Đáp án đang lưu: Sai**

**Ý b.**

Trường MaKH trong bảng DONHANG là khóa ngoài để thiết lập mối liên kết với bảng KHACHHANG và trường MaSP trong bảng CHITIETDONHANG là khóa ngoài để thiết lập mối liên kết với bảng SANPHAM.

**Đáp án đang lưu: Đúng**

**Ý c.**

Bảng DONHANG có mối quan hệ Một – Một với bảng CHITIETDONHANG, nghĩa là một Mã đơn hàng chỉ có thể tương ứng với một Mã chi tiết đơn hàng.

**Đáp án đang lưu: Sai**

**Ý d.**

Để lập danh sách khách hàng có đơn hàng trị giá trên 500.000đ ở trạng thái ‘Chờ xử lí’, có thể thực hiện truy vấn sau:

```sql
SELECT
KHACHHANG.MaKH,
KHACHHANG.HoTenKH,
KHACHHANG.Email,
KHACHHANG.SoDienThoai,
DONHANG.TongTien,
DONHANG.TrangThai
FROM KHACHHANG INNER JOIN DONHANG ON KHACHHANG.MaKH = DONHANG.MaKH
WHERE DONHANG.TongTien > 500000 AND DONHANG.TrangThai = 'Chờ xử lí';
```

**Đáp án đang lưu: Đúng**

---

### Câu 6 — Đúng/Sai

**ID:** `2026-so-gd-dt-hai-phong-lan-2-ma-0501-II-02`

2026: Hải Phòng · Lần 2 · Mã đề 0501

Để phục vụ công tác tuyển sinh vào lớp 10, Sở Giáo dục và Đào tạo quản lý dữ liệu thông qua hệ thống đăng ký nguyện vọng trực tuyến. Cơ sở dữ liệu của hệ thống được tổ chức gồm 3 bảng như sau:

• TRUONG (maTruong, tenTruong, chiTieu): Lưu thông tin các trường THPT và chỉ tiêu tuyển sinh.

• HOC SINH (maHS, hoTen, ngaySinh): Lưu thông tin cơ bản của thí sinh dự thi.

• DANG KY (maHS, maTruong, thuTuNV): Lưu danh sách nguyện vọng (NV1, NV2...) của học sinh vào các trường. Sau khi tìm hiểu cấu trúc trên, một số học sinh đưa ra các nhận định sau:

**Ý a.**

Trường maTruong là khóa chính của bảng TRUONG, đồng thời đóng vai trò là khóa ngoài trong bảng DANG KY để tạo liên kết giữa hai bảng này.

**Đáp án đang lưu: Đúng**

**Ý b.**

Để đảm bảo mỗi học sinh có thể đăng ký nhiều nguyện vọng vào các trường khác nhau, bảng DANG KY chỉ cần thiết lập duy nhất trường maHS làm khóa chính.

**Đáp án đang lưu: Sai**

**Ý c.**

Để thống kê tổng số nguyện vọng đã đăng ký vào từng trường, người quản trị chỉ cần khai thác dữ liệu duy nhất từ bảng TRUONG là đủ thông tin.

**Đáp án đang lưu: Sai**

**Ý d.**

Để kết xuất báo cáo gồm tenTruong, chiTieu và số lượng nguyện vọng 1 của trường đó, cần thực hiện các bước sau:

• Các bảng và trường được chọn: TRUONG.tenTruong, TRUONG.chiTieu, DANG KY.thuTuNV.

• Liên kết dữ liệu: Liên kết bảng TRUONG với bảng DANG KY qua trường chung là maTruong.

• Điều kiện lọc: Chọn các bản ghi có trường DANG KY.thuTuNV = 1.

**Đáp án đang lưu: Sai**

---

### Câu 7 — Đúng/Sai

**ID:** `2026-lien-truong-thpt-nghe-an-lan-6-ma-0901-II-06`

2026: Liên trường THPT Nghệ An · Lần 6 · Mã đề 0901

Một công ty nông nghiệp số triển khai hệ thống quản lý việc thu mua nông sản từ các trang trại và phân phối đến các cửa hàng. Dữ liệu được tổ chức thành 3 bảng trong CSDL quan hệ như sau:

TRANGTRAI (maTT, tenTT, diaChi, maVung): Mỗi trang trại có một mã duy nhất, thuộc về một vùng sinh thái nhất định.

SANPHAM (maSP, tenSP, donViTinh): Danh mục các loại nông sản (ví dụ: Cam, Bưởi, Gạo...). PHIEUNHAP (soPhieu, maTT, maSP, ngayNhap, soLuong): Lưu nhật ký mỗi lần thu mua sản phẩm từ các trang trại. Một trang trại có thể cung cấp nhiều loại sản phẩm trong cùng một ngày hoặc nhiều ngày khác nhau. Sau khi nghiên cứu về việc thiết lập và khai thác CSDL này, các bạn học sinh đưa ra các ý kiến sau:

**Ý a.**

Trong bảng PHIEUNHAP, ta có thể chọn trường maTT làm khóa chính để đảm bảo không có hai phiếu nhập nào trùng nhau về trang trại.

**Đáp án đang lưu: Sai**

**Ý b.**

Để đảm bảo tính toàn vẹn dữ liệu, khi thiết lập mối quan hệ (Relationship), ta cần liên kết trường maTT của bảng TRANGTRAI với trường maTT của bảng PHIEUNHAP, và trường maSP của bảng SANPHAM với trường maSP của bảng PHIEUNHAP.

**Đáp án đang lưu: Đúng**

**Ý c.**

Việc chia dữ liệu thành 3 bảng như trên nhằm mục đích hạn chế dư thừa dữ liệu và đảm bảo tính nhất quán hơn so với việc lưu tất cả vào một bảng duy nhất.

**Đáp án đang lưu: Đúng**

---

### Câu 8 — Đúng/Sai

**ID:** `2026-so-gd-dt-lam-dong-ma-0501-II-02`

2026: Lâm Đồng · Mã đề 0501

Một thư viện xây dựng cơ sở dữ liệu gồm ba bảng:

SACH(MaSach, TenSach, TacGia): lưu trữ các thông tin mã sách, tên sách, tác giả.

MUONTRA(MaMuon, MaDG, MaSach, NgayMuon, NgayTra): lưu trữ các thông tin mã mượn, mã độc giả, mã sách, ngày mượn, ngày trả.

HOIVIEN(MaHV, TenHV, SoDienThoai): lưu trữ các thông tin mã hội viên, tên hội viên, số điện thoại. Một học sinh khi tìm hiểu về cơ sở dữ liệu trên đưa ra các nhận định sau:

**Ý a.**

Theo cấu trúc đã cho, bảng MUONTRA có 5 trường: MaMuon, MaDG, MaSach, NgayMuon và NgayTra.

**Đáp án đang lưu: Đúng**


**Ý b.**

Có thể chọn MaHV làm khóa chính cho bảng HOIVIEN.

**Đáp án đang lưu: Đúng**

**Ý c.**

Nên chọn kiểu số nguyên để lưu trữ dữ liệu của trường SoDienThoai.

**Đáp án đang lưu: Sai**

**Ý d.**

Khi thư viện chỉ có một cơ sở nên lựa chọn cơ sở dữ liệu tập trung.

**Đáp án đang lưu: Đúng**

---

### Câu 9 — Đúng/Sai

**ID:** `2026-cum-chuyen-mon-so-10-dak-lak-ma-0501-II-05`

2026: Đắk Lắk – Cụm chuyên môn số 10 · Mã đề 0501

Để thống kê hoạt động mua hàng hàng năm, một doanh nghiệp xây dựng cơ sở dữ liệu gồm các bảng sau:

• KHACHHANG (maKH, hotenKH, diachiKH): lưu thông tin mã khách hàng, họ tên khách hàng và địa chỉ khách hàng; mỗi khách hàng có một mã khách hàng duy nhất.

• SANPHAM (maSP, tenSP): lưu thông tin mã sản phẩm và tên sản phẩm; mỗi sản phẩm có một mã sản phẩm duy nhất.

• MUASAM (maKH, maSP, nam, soTien): lưu thông tin mã khách hàng, mã sản phẩm, năm và số tiền khách hàng chi tiêu cho sản phẩm đó trong năm. Sau khi tìm hiểu cơ sở dữ liệu trên, một số bạn học sinh đưa ra các ý kiến sau:

**Ý a.**

Trong bảng MUASAM, thông tin về tên sản phẩm không được lưu trực tiếp mà được xác định thông qua bảng SANPHAM.

**Đáp án đang lưu: Đúng**

**Ý b.**

Để xác định tên khách hàng đã mua một sản phẩm, chỉ cần kết nối bảng KHACHHANG với bảng SANPHAM là đủ.

**Đáp án đang lưu: Sai**

**Ý c.**

Khi thực hiện kết nối bảng KHACHHANG và MUASAM theo trường maKH, kết quả cho thấy một khách hàng có thể xuất hiện nhiều lần trong kết quả truy vấn.

**Đáp án đang lưu: Đúng**

---

### Câu 10 — Đúng/Sai

**ID:** `2026-so-gd-dt-bac-ninh-lan-1-ma-0501-II-05`

2026: Bắc Ninh · Lần 1 · Mã đề 0501

Một bệnh viện xây dựng cơ sở dữ liệu để quản lý bệnh nhân và lịch khám. CSDL gồm 3 bảng:

• BENH_NHAN: MaBN, HoTen, NgaySinh, GioiTinh

• BAC_SI: MaBS, HoTen, ChuyenKhoa

• LICH_KHAM: MaBN, MaBS, NgayKham, Khoa, KetQua Các nhận định về việc khai thác CSDL:

**Ý a.**

Trường MaBN trong bảng LICH_KHAM là khóa chính của bảng này.

**Đáp án đang lưu: Sai**

**Ý b.**

Nếu một bệnh nhân mới chưa có thông tin trong CSDL đến khám, phải nhập dữ liệu bệnh nhân vào bảng BENH_NHAN trước, sau đó mới nhập thông tin khám vào bảng LICH_KHAM.

**Đáp án đang lưu: Đúng**

**Ý c.**

Hai bảng LICH_KHAM và BAC_SI tham gia truy vấn thông tin bác sĩ được liên kết bằng biểu thức: LICH_KHAM.MaBS = BAC_SI.MaBS

**Đáp án đang lưu: Đúng**

**Ý d.**

Để trích xuất danh sách tên bác sĩ và ngày khám của bệnh nhân MaBN = "BN-05", cần truy xuất dữ liệu từ cả 3 bảng.

**Đáp án đang lưu: Sai**

---

### Câu 11 — Đúng/Sai

**ID:** `2026-cum-chuyen-mon-so-8-ca-mau-ma-0838-II-06`

2026: Cụm chuyên môn số 8 · Mã đề 0838

Một cơ sở kinh doanh cua và tôm khô ở Cà Mau thuê công ty tin học xây dựng phần mềm quản lí bán hàng. Dữ liệu được lưu trong cơ sở dữ liệu gồm các bảng:

- HANGHOA(MaHang, TenHang, DonGia, SoLuong)

- KHACHHANG(MaKH, TenKH, SoDienThoai)

- HOADON(MaHD, MaHang, MaKH, SoLuongMua, NgayMua) Một số nhận xét về cơ sở dữ liệu trên như sau:

**Ý a.**

Câu lệnh sau dùng để hiển thị toàn bộ dữ liệu của bảng HANGHOA:

```sql
SELECT TenHang
FROM HANGHOA;
```

**Đáp án đang lưu: Sai**

**Ý b.**

Trường SoLuong của bảng HANGHOA phù hợp với kiểu dữ liệu số.

**Đáp án đang lưu: Đúng**

**Ý c.**

Trường MaHang là khóa chính của cả bảng HANGHOA và bảng HOADON.

**Đáp án đang lưu: Sai**

**Ý d.**

Trường MaHang có thể xuất hiện nhiều lần trong bảng HOADON.

**Đáp án đang lưu: Đúng**

---

### Câu 12 — Đúng/Sai

**ID:** `2026-so-gd-dt-can-tho-ma-0801-II-06`

2026: Cần Thơ · Mã đề 0801

Cho một cơ sở dữ liệu Quản lí học sinh gồm các bảng như sau:

• HOCSINH (idHS, hotenHS, lopHS, gioitinhHS) lần lượt là id (mã) học sinh, họ tên, lớp, giới tính của học sinh.

• MONHOC (idMH, tenMH, tenGV) lưu các giá trị mã, tên môn học và tên giáo viên dạy.

• BANGDIEM (idHS, idMH, diemTX, diemKTGK, diemKTCK) lần lượt là mã học sinh, mã môn học, điểm kiểm tra thường xuyên, giữa kỳ, cuối kỳ. Sau khi tìm hiểu cơ sở dữ liệu trên, một số học sinh đưa ra các nhận định sau:

**Ý a.**

Cơ sở dữ liệu gồm có 3 bảng là HOCSINH, MONHOC và BANGDIEM.

**Đáp án đang lưu: Đúng**

**Ý b.**

Trường idMH ở bảng BANGDIEM là khóa ngoài khi tạo liên kết với MONHOC.

**Đáp án đang lưu: Đúng**

**Ý c.**

Trong phần mềm quản trị cơ sở dữ liệu, một bảng chỉ cho phép một trường duy nhất làm khóa chính.

**Đáp án đang lưu: Sai**

**Ý d.**

Để liệt kê các thông tin: idHS, hotenHS, tenMH, diemKTCK chỉ cần lấy dữ liệu chung giữa các bảng BANGDIEM và HOCSINH kết nối thông qua trường idHS.

**Đáp án đang lưu: Sai**

---

### Câu 13 — Đúng/Sai

**ID:** `2026-so-gd-dt-hung-yen-lan-2-ma-0501-II-06`

2026: Hưng Yên · Lần 2 · Mã đề 0501

Cho cơ sở dữ liệu của một siêu thị gồm các bảng sau:

MATHANG (maMH, tenMH, giaNhap, giaBan, soLuong) lưu thông tin: mã mặt hàng, tên mặt hàng, giá nhập vào, giá bán ra, số lượng còn lại.

KHACHHANG (maKH, hoTen, SDT, diaChi) lưu thông tin: mã khách hàng, họ tên, số điện thoại, địa chỉ.

GIAODICH (maGD, maKH, ngayGD, soTien) lưu giao dịch một lần mua hàng của khách hàng: mã giao dịch, mã khách hàng, ngày giao dịch, tổng số tiền giao dịch.

BANHANG (maMH, maGD, soLuong) lưu các mặt hàng đã được bán theo từng giao dịch: mã mặt hàng, mã giao dịch, số lượng. Sau khi tìm hiểu dữ liệu của phần mềm, một nhóm học sinh đã đưa ra các nhận xét sau đây:

**Ý a.**

Giả sử giá bán của mỗi mặt hàng không thay đổi theo thời gian, không có giảm giá hay phụ phí, và soTien luôn bằng tổng số lượng nhân giá bán của các mặt hàng trong giao dịch. Khi đó, soTien trong GIAODICH là dữ liệu có thể tính lại từ BANHANG và MATHANG, nên việc lưu thêm trường này tạo dữ liệu dư thừa.

**Đáp án đang lưu: Đúng**


**Ý b.**

Bảng BANHANG lưu trữ thông tin về số lượng hàng tồn kho sau mỗi giao dịch.

**Đáp án đang lưu: Sai**

**Ý c.**

Câu truy vấn để lấy danh sách tên mặt hàng “Bút bi”

```sql
SELECT tenMH = "Bút bi" FROM MATHANG
```

**Đáp án đang lưu: Sai**

**Ý d.**

Câu truy vấn lấy danh sách các mặt hàng đã bán trong một giao dịch có mã giao dịch là 20:

```sql
SELECT MATHANG.tenMH, BANHANG.soLuong
FROM BANHANG INNER JOIN MATHANG ON BANHANG.maMH = MATHANG.maMH
WHERE BANHANG.maGD = 20;
```

**Đáp án đang lưu: Đúng**

---

### Câu 14 — Đúng/Sai

**ID:** `2026-lien-truong-cum-chuyen-mon-so-10-hai-phong-lan-1-ma-9001-II-06`

2026: Liên trường, cụm chuyên môn số 10 · Lần 1 · Mã đề 9001

Một nhóm học sinh đang thiết kế cơ sở dữ liệu Quản lí học sinh nhằm phục vụ việc lưu trữ thông tin học sinh, lớp học và kết quả học tập. Hệ thống gồm các bảng sau:

HOC_SINH (Ma_HS, Ho_ten, Ma_lop): Lưu thông tin mã học sinh, họ tên và mã lớp học của học sinh.

LOP_HOC (Ma_Lop, Ten_lop): Lưu thông tin mã lớp và tên lớp.

DIEM (ID, Ma_HS, Ma_Lop, Diem): Lưu thông tin mã ID, mã học sinh, mã lớp và điểm học tập. Trong quá trình xây dựng cơ sở dữ liệu, một số bạn đưa ra các ý kiến sau:

**Ý a.**

Khóa chính của bảng DIEM là {ID, Ma_HS}.

**Đáp án đang lưu: Sai**

**Ý b.**

Bảng DIEM liên kết với bảng HOC_SINH qua trường Ma_HS và liên kết với bảng LOP_HOC qua trường Ma_Lop.

**Đáp án đang lưu: Đúng**

**Ý c.**

Câu lệnh UPDATE có thể được sử dụng để thay đổi giá trị của một thuộc tính không phải khóa chính mà không ảnh hưởng đến các bảng khác.

**Đáp án đang lưu: Đúng**

**Ý d.**

Nhà trường muốn in ra danh sách các học sinh đã tham gia thi có điểm số. Câu lệnh truy vấn được viết như sau:

```sql
SELECT HOC_SINH.Ho_ten, LOP_HOC.Ten_lop, Diem
FROM HOC_SINH, LOP_HOC, DIEM
WHERE HOC_SINH.Ma_HS =DIEM.Ma_HS AND LOP_HOC.Ma_Lop = DIEM.Ma_Lop;
```

**Đáp án đang lưu: Đúng**

---

### Câu 15 — Đúng/Sai

**ID:** `2026-an-giang-II-6`

**Nguồn:** 2026: An Giang · Câu II.6

Để quản lý hoạt động của các câu lạc bộ trong trường, Trường THPT X xây dựng một cơ sở dữ liệu gồm các bảng HOCSINH, CAULACBO và THAMGIA nhằm lưu trữ thông tin học sinh, câu lạc bộ và việc tham gia của học sinh vào các câu lạc bộ. Cơ sở dữ liệu gồm 3 bảng:
HOCSINH(idHocSinh, hoTen, lop): Lưu thông tin mã học sinh, họ tên, lớp học. Mỗi học sinh có một mã idHocSinh duy nhất.
CAULACBO(idCLB, tenCLB): Lưu thông tin mã câu lạc bộ, tên câu lạc bộ. Mỗi câu lạc bộ có một mã idCLB duy nhất.
THAMGIA(idHocSinh, idCLB, vaiTro): Lưu thông tin mã học sinh, mã câu lạc bộ và vai trò của học sinh trong câu lạc bộ (thành viên, trưởng nhóm, ...). Một câu lạc bộ có nhiều học sinh tham gia và một học sinh có thể tham gia nhiều câu lạc bộ khác nhau.
Sau khi tìm hiểu, một số học sinh đưa ra các nhận định sau:

**Ý a.**

Truy vấn sau đưa ra danh sách họ tên học sinh lớp 10A1 và câu lạc bộ mà các em tham gia:

```sql
SELECT HOCSINH.hoTen, CAULACBO.tenCLB
FROM HOCSINH
INNER JOIN CAULACBO ON THAMGIA.idCLB = CAULACBO.idCLB
WHERE HOCSINH.lop = '10A1';
```

**Đáp án đang lưu: Sai**

**Ý b.**

Để liệt kê họ tên học sinh và tên câu lạc bộ mà học sinh tham gia, chỉ cần dùng hai bảng HOCSINH và CAULACBO, không cần khai thác bảng THAMGIA.

**Đáp án đang lưu: Sai**


**Ý c.**

Truy vấn sau cho biết họ tên học sinh giữ vai trò trưởng nhóm trong câu lạc bộ Bóng rổ.

```sql
SELECT HOCSINH.hoTen
FROM HOCSINH
INNER JOIN THAMGIA ON HOCSINH.idHocSinh = THAMGIA.idHocSinh
INNER JOIN CAULACBO ON THAMGIA.idCLB = CAULACBO.idCLB
WHERE CAULACBO.tenCLB = 'Bóng rổ' AND THAMGIA.vaiTro = 'Trưởng nhóm';
```

**Đáp án đang lưu: Đúng**

**Ý d.**

Truy vấn SELECT COUNT(*) FROM HOCSINH; cho biết số học sinh tham gia câu lạc bộ.

**Đáp án đang lưu: Sai**

---

### Câu 16 — Đúng/Sai

**ID:** `2026-so-gd-dt-vinh-long-ma-0501-II-06`

2026: Vĩnh Long · Mã đề 0501

Để hỗ trợ việc quản lý thông tin nhân sự tại một công ty, một cơ sở dữ liệu quan hệ được xây dựng với 3 bảng có cấu trúc như sau:

- NHANVIEN (MaNV, HoTen, GioiTinh, NgaySinh): Lưu thông tin mã nhân viên, họ tên nhân viên, giới tính, ngày sinh. Mỗi nhân viên có một mã duy nhất.

- DUAN (MaDA, TenDA, BatDau, KetThuc): Lưu thông tin mã dự án, tên dự án, ngày bắt đầu, ngày kết thúc. Mỗi dự án có một mã duy nhất.

- THAMGIA (MaDA, MaNV, ViTri): Lưu thông tin mã dự án, mã nhân viên và vị trí nhân viên đó trong dự án. Một nhân viên của công ty có thể tham gia nhiều dự án và một dự án có thể có nhiều nhân viên tham gia. Khi tìm hiểu về cơ sở dữ liệu trên, một số học sinh đưa ra các nhận xét sau:

**Ý a.**

Truy vấn sau trả về danh sách nhân viên sinh trong tháng 5.

```sql
SELECT HoTen, NgaySinh
FROM NHANVIEN
WHERE MONTH(NgaySinh) = 5;
```

**Đáp án đang lưu: Đúng**

**Ý b.**

Bảng NHANVIEN và DUAN có mối quan hệ một – nhiều (1-N)

**Đáp án đang lưu: Sai**

**Ý c.**

Truy vấn sau trả về danh sách các nhân viên giữ vai trò trưởng nhóm dự án, gồm các thông tin: mã nhân viên, họ tên và tên dự án phụ trách.

```sql
SELECT NHANVIEN.MaNV, NHANVIEN.HoTen, DUAN.TenDA
FROM NHANVIEN
INNER JOIN THAMGIA ON NHANVIEN.MaNV = THAMGIA.MaNV
WHERE THAMGIA.ViTri = 'Trưởng nhóm';
```

**Đáp án đang lưu: Sai**

**Ý d.**

Truy vấn sau đưa ra danh sách gồm mã nhân viên, họ tên nhân viên tham gia dự án ‘01’

```sql
SELECT NHANVIEN.MaNV, NHANVIEN.HoTen
FROM NHANVIEN
INNER JOIN THAMGIA ON NHANVIEN.MaNV = THAMGIA.MaNV
WHERE THAMGIA.MaDA = '01';
```

**Đáp án đang lưu: Đúng**

---

### Câu 17 — Đúng/Sai

**ID:** `2025-tham-khao-II-6`

**Nguồn:** 2025: Tham khảo · Câu II.6

Cho cơ sở dữ liệu của một hiệu thuốc với 3 bảng có cấu trúc sau đây:
• BENHNHAN (MaBN, TenBN, DiaChi) lưu thông tin: mã bệnh nhân, tên bệnh nhân và địa chỉ của bệnh nhân.
• HOADON (MaHD, MaBN, NgayBan) lưu thông tin: mã hóa đơn, mã bệnh nhân và ngày bán.
• THUOCBAN (MaHD, TenThuoc, SoLuong, DonGia, ThanhTien) lưu thông tin: mã hóa đơn, tên thuốc, số lượng, đơn giá và thành tiền.
Một số bạn học sinh có ý kiến về việc sử dụng các phần mềm khai thác cơ sở dữ liệu trên như sau:

**Ý a.**

Phần mềm bảng tính Excel giúp biểu thị được số lượng từng tên thuốc đã bán ở dạng biểu đồ một cách thuận lợi.

**Đáp án đang lưu: Đúng**

**Ý b.**

Nếu bảng THUOCBAN được lưu trên một bảng tính Excel thì sử dụng hàm SUM để biết được tổng số tiền đã bán của tất cả các hóa đơn.

**Đáp án đang lưu: Đúng**

**Ý c.**

Phần mềm quản trị cơ sở dữ liệu có thể tính được tổng số tiền bán hàng theo từng ngày dựa trên chỉ một bảng THUOCBAN.

**Đáp án đang lưu: Sai**

**Ý d.**

Trong phần mềm quản trị cơ sở dữ liệu, để trích xuất được các tên thuốc mua bởi bệnh nhân có MaBN xác định thì phải thực hiện thao tác truy vấn có liên kết cả 3 bảng trên thông qua các trường khóa.

**Đáp án đang lưu: Sai**

---

### Câu 18 — Đúng/Sai

**ID:** `2026-cum-chuyen-mon-so-8-ca-mau-ma-0801-II-02`

2026: Cụm chuyên môn số 8 · Mã đề 0801

Để quản lý thư viện, hệ CSDL quan hệ gồm hai bảng:

- SACH (MaSach, TenSach, TacGia, TheLoai, NhaXuatBan) với MaSach là khóa chính.

- PHIEU_MUON (MaPhieu, MaDocGia, MaSach, NgayMuon, NgayTra) với MaPhieu là khóa chính, MaSach là khóa ngoại tham chiếu đến bảng SACH. Xét tính đúng/sai của các nhận định sau:

**Ý a.**

Việc bổ sung trường SoNgay_Qua_Han vào bảng PHIEU_MUON khi đã có NgayMuon và NgayTra là tối ưu, hoàn toàn không gây dư thừa dữ liệu.

**Đáp án đang lưu: Sai**

**Ý b.**

Giả sử khóa ngoại PHIEU_MUON.MaSach tham chiếu SACH.MaSach được đặt chế độ chặn xóa bản ghi đang được tham chiếu. Hệ quản trị sẽ từ chối xóa trực tiếp một sách nếu vẫn còn phiếu mượn tham chiếu đến mã sách đó.

**Đáp án đang lưu: Đúng**


**Ý c.**

Trường MaSach trong bảng PHIEU_MUON có thể nhận một giá trị bất kỳ mà không cần tồn tại trong bảng SACH.

**Đáp án đang lưu: Sai**

**Ý d.**

Một cuốn sách trong bảng SACH có thể thay đổi TenSach hoặc TacGia mà không ảnh hưởng đến tính toàn vẹn của các bản ghi đang mượn cuốn sách đó trong PHIEU_MUON.

**Đáp án đang lưu: Đúng**

---

### Câu 19 — Đúng/Sai

**ID:** `2026-cum-truong-thpt-chuyen-ha-tinh-ma-0501-II-02`

2026: Cụm trường THPT chuyên · Mã đề 0501

Để hỗ trợ việc quản lí thông tin giảng dạy tại một trường trung học phổ thông, người ta xây dựng một phần mềm với cơ sở dữ liệu quan hệ gồm 3 bảng có cấu trúc như sau:

```sql
GIAOVIEN(MaGV, HoTen, GioiTinh, NgaySinh, NgVL, HeSo)
MONHOC(MaMH, TenMH, SoTiet)
GIANGDAY(Lop, MaMH, MaGV, TuNgay, DenNgay)
```

. Trong đó, bảng GIAOVIEN lưu các thông tin về giáo viên (mã giáo viên, họ tên, giới tính, ngày vào làm, hệ số lương), bảng MONHOC lưu các thông tin về môn học (mã môn học, tên môn học, số tiết trong một tuần), bảng GIANGDAY lưu các thông tin về việc phân công giảng dạy cho mỗi lớp (lớp học, mã môn học, mã giáo viên, từ ngày nào đến ngày nào). Sau khi tìm hiểu dữ liệu của phần mềm, các bạn học sinh đã đưa ra các nhận xét sau đây:

**Ý a.**

Thuật ngữ “thuộc tính” dùng trong hệ CSDL quan hệ là để chỉ đối tượng hàng.

**Đáp án đang lưu: Sai**

**Ý b.**

MaGV là khoá ngoài của bảng GIANGDAY.

**Đáp án đang lưu: Đúng**

**Ý c.**

Nhà trường chỉ sử dụng một máy tính để quản lí thông tin giảng dạy, do vậy nên lựa chọn hệ cơ sở dữ liệu phân tán.

**Đáp án đang lưu: Sai**

**Ý d.**

Để liệt kê các giáo viên chưa được phân công giảng dạy chỉ cần sử dụng một bảng GIANGDAY.

**Đáp án đang lưu: Sai**

---

### Câu 20 — Đúng/Sai

**ID:** `2026-so-gd-dt-hai-phong-lan-1-ma-0501-II-06`

2026: Hải Phòng · Lần 1 · Mã đề 0501

Cho cơ sở dữ liệu gồm hai bảng sau:

```sql
Hoc_sinh(MaHS, Ho_ten, Lop)
Diem(MaHS, Mon, Diem_so)
```

Một bạn học sinh đang hoàn thiện CSDL và đưa ra các nhận định sau:

**Ý a.**

Trường MaHS trong bảng Hoc_sinh là khóa chính và được dùng làm khóa ngoại trong bảng Diem để liên kết hai bảng.

**Đáp án đang lưu: Đúng**

**Ý b.**

Trong bảng Diem, trường MaHS không thể lặp lại vì mọi khóa ngoại đều phải là duy nhất trong bảng chứa nó.

**Đáp án đang lưu: Sai**

**Ý c.**

Câu lệnh sau không đủ để tìm danh sách học sinh có điểm môn Toán từ 8 trở lên như sau:

```sql
SELECT *
FROM Diem
WHERE Diem_so >= 8;
```

**Đáp án đang lưu: Đúng**

**Ý d.**

Để cập nhật điểm môn Tin của HS01 lên 9, Một bạn học sinh nhập câu lệnh:

```sql
UPDATE Diem
SET Diem_so = 9
WHERE MaHS = 'HS01' AND Mon = 'Tin';
```

Bạn học sinh nói: “Lệnh này chắc chắn cập nhật hơn một bản ghi vì MaHS có thể lặp lại.”

**Đáp án đang lưu: Sai**

---

## THPT-3

Số câu: **20**.

### Câu 1 — Trắc nghiệm

**ID:** `2026-cum-chuyen-mon-so-8-ca-mau-ma-0801-I-14`

2026: Cụm chuyên môn số 8 · Mã đề 0801

Mệnh đề WHERE trong câu lệnh truy vấn SQL tiêu chuẩn có vai trò chính là gì?

**A.** Nhóm các dòng dữ liệu có cùng giá trị để tính toán thống kê.

**B.** Thiết lập điều kiện lọc để chỉ giữ lại các dòng dữ liệu thỏa mãn.

**C.** Sắp xếp thứ tự hiển thị của các dòng dữ liệu trả về.

**D.** Chỉ định các bảng dữ liệu nguồn cần lấy thông tin.

**Đáp án đang lưu: B.** Thiết lập điều kiện lọc để chỉ giữ lại các dòng dữ liệu thỏa mãn.

---

### Câu 2 — Trắc nghiệm

**ID:** `2026-so-gd-dt-quang-tri-ma-0501-I-13`

2026: Quảng Trị · Mã đề 0501

Việc cập nhật dữ liệu đảm bảo không xuất hiện hai bản ghi trùng giá trị khóa là nội dung của loại ràng buộc nào dưới đây?

**A.** Phân quyền

**B.** Khóa ngoài

**C.** Dư thừa dữ liệu.

**D.** Thực thể (Khóa)

**Đáp án đang lưu: D.** Thực thể (Khóa)

---

### Câu 3 — Trắc nghiệm

**ID:** `2026-cum-chuyen-mon-so-8-ca-mau-ma-0801-I-04`

2026: Cụm chuyên môn số 8 · Mã đề 0801

Tại sao việc thiết lập mối quan hệ và ràng buộc khóa ngoại giữa các bảng trong CSDL quan hệ lại quan trọng?

**A.** Để tăng tối đa dung lượng của cơ sở dữ liệu.

**B.** Để hệ thống tự động biên dịch mã nguồn của ngôn ngữ C++.

**C.** Giúp người dùng nhập dữ liệu nhanh hơn không cần gõ bàn phím.

**D.** Đảm bảo tính toàn vẹn dữ liệu, ngăn chặn nhập mâu thuẫn hoặc xóa nhầm bản ghi liên quan.

**Đáp án đang lưu: D.** Đảm bảo tính toàn vẹn dữ liệu, ngăn chặn nhập mâu thuẫn hoặc xóa nhầm bản ghi liên quan.

---

### Câu 4 — Trắc nghiệm

**ID:** `2026-bo-gd-dt-de-chinh-thuc-ma-0526-I-12`

2026: Bộ GD&ĐT · Đề chính thức · Mã đề 0526

Bảng dữ liệu lưu trữ thông tin nhập hàng của một cửa hàng có các cột sau: Mã hóa đơn, Mã hàng, Ngày nhập, Số lượng, Giá nhập. Cần cập nhật dữ liệu cho bảng này trong trường hợp nào sau đây?

**A.** Bổ sung các mặt hàng được nhập vào ngày 20/11/2025.

**B.** Thống kê số lượng mã hàng được nhập trước ngày 20/11/2025.

**C.** Tính và đưa ra giá nhập trung bình của các mặt hàng.

**D.** Tìm các mã hàng có giá nhập bằng một giá trị cho trước.

**Đáp án đang lưu: A.** Bổ sung các mặt hàng được nhập vào ngày 20/11/2025.

---

### Câu 5 — Đúng/Sai

**ID:** `2026-so-gd-dt-hung-yen-lan-1-ma-0501-II-05`

2026: Hưng Yên · Lần 1 · Mã đề 0501

Một bạn học sinh thiết kế cơ sở dữ liệu quản lý rạp chiếu phim gồm các bảng có cấu trúc như sau:

• PHIM (MaPhim, TenPhim, TheLoai)

• KHACHHANG (MaKH, TenKH, SDT)

• VE (MaVe, MaPhim, MaKH, NgayXem) Sau khi tìm hiểu về cơ sở dữ liệu trên, một số bạn học sinh có các ý kiến như sau:

**Ý a.**

MaPhim là khóa chính của bảng PHIM.

**Đáp án đang lưu: Đúng**

**Ý b.**

Trong SQL, trường TenPhim, TenKH có thể chọn kiểu dữ liệu là INT.

**Đáp án đang lưu: Sai**

**Ý c.**

Bảng VE không có khóa ngoài vì không cần tham chiếu tới các bảng khác.

**Đáp án đang lưu: Sai**

**Ý d.**

Câu lệnh SQL dùng để đưa ra danh sách Tên khách hàng và Số điện thoại của khách hàng xem bộ phim có tên “Doreamon” là:

```sql
SELECT TenKH, SDT FROM KHACHHANG
INNER JOIN VE ON VE.MaKH = KHACHHANG.MaKH
WHERE VE.MaPhim = "Doreamon"
```

**Đáp án đang lưu: Sai**

---

### Câu 6 — Đúng/Sai

**ID:** `2026-so-gd-dt-ninh-binh-lan-3-ma-0501-II-02`

2026: Ninh Bình · Lần 3 · Mã đề 0501

Một hệ thống cơ sở dữ liệu quản lý sinh viên gồm các bảng:

• SINHVIEN(ID_SV, Name_SV, BIRTH_SV): Lưu thông tin sinh viên.

• KHOAHOC(ID_KH, Name_KH): Lưu thông tin khóa học.

• DANGKY(ID_SV, ID_KH, Date_DK): Lưu thông tin sinh viên đăng ký các khóa học. Hãy cho biết mỗi nhận định sau là Đúng hay Sai:

**Ý a.**

Nếu không có ràng buộc duy nhất hoặc cơ chế kiểm tra thay thế đối với ID_SV, bảng SINHVIEN có thể chấp nhận nhiều bản ghi cùng ID_SV.

**Đáp án đang lưu: Đúng**


**Ý b.**

Bảng DANGKY thể hiện quan hệ nhiều–nhiều giữa SINHVIEN và KHOAHOC, với khóa chính là cặp (ID_SV, ID_KH).

**Đáp án đang lưu: Đúng**

**Ý c.**

Có thể tìm tên các khóa học của một sinh viên mà không cần sử dụng bảng DANGKY.

**Đáp án đang lưu: Sai**

**Ý d.**

Nếu tồn tại hai bản ghi trong bảng DANGKY có cùng (ID_SV, ID_KH) nhưng khác Date_DK thì vẫn đảm bảo tính toàn vẹn dữ liệu.

**Đáp án đang lưu: Sai**

---

### Câu 7 — Đúng/Sai

**ID:** `2026-lien-truong-thpt-nghe-an-lan-6-ma-0901-II-02`

2026: Liên trường THPT Nghệ An · Lần 6 · Mã đề 0901

Thành phố X vận hành hệ thống trạm sạc xe điện tự động. Cơ sở dữ liệu của hệ thống bao gồm ba bảng chính: Tram_Sac (Ma_tram, Dia_chi, Loai_tru), Khach_Hang (Ma_khach,  Ho_ten,  So_dien_thoai)  và  Giao_Dich (Ma_GD,  Ma_khach,  Ma_tram, So_dien_nang, Thanh_tien). Để quản lý vận hành, hệ thống quy định: Khách hàng chỉ được xem lịch sử sạc của mình, trong khi quản trị viên hệ thống có quyền điều chỉnh đơn giá và cấu hình kỹ thuật. Hãy xác định tính Đúng/Sai của các nhận định sau:

**Ý a.**

Việc thiết lập quyền “chỉ xem” cho khách hàng và quyền “điều chỉnh” cho quản trị viên là chức năng kiểm soát truy cập của hệ quản trị cơ sở dữ liệu nhằm bảo mật thông tin.

**Đáp án đang lưu: Đúng**

**Ý b.**

Khi một trạm sạc được nâng cấp từ “Sạc thường” lên “Sạc siêu nhanh”, nhân viên kỹ thuật cần thực thi câu lệnh SQL bắt đầu bằng từ khóa ALTER TABLE để cập nhật lại giá trị tại cột Loai_tru của trạm đó trong bảng Tram_Sac.

**Đáp án đang lưu: Sai**

**Ý c.**

Trong bảng Giao_Dich, trường Ma_khach được gọi là khóa ngoài vì nó vừa giúp liên kết dữ liệu với bảng Khach_Hang, vừa có vai trò định danh duy nhất cho mỗi bản ghi giao dịch sạc xe.

**Đáp án đang lưu: Sai**

**Ý d.**

Để tìm danh sách họ tên những khách hàng đã từng thực hiện giao dịch sạc xe tại hệ thống, ta có thể sử dụng câu lệnh SQL:

```sql
SELECT Ho_ten FROM Khach_Hang
WHERE Ma_khach IN (SELECT Ma_khach FROM Giao_Dich)
```

**Đáp án đang lưu: Đúng**

---

### Câu 8 — Đúng/Sai

**ID:** `2026-so-gd-dt-da-nang-ma-0501-II-06`

2026: Đà Nẵng · Mã đề 0501

Dữ liệu về quản lý cửa hàng trang sức được lưu trữ trong hệ thống cơ sở dữ liệu nhằm phục vụ việc theo dõi loại vàng, sản phẩm và các phiếu bán hàng. Để lưu trữ và khai thác dữ liệu, có thể tạo cơ sở dữ liệu quan hệ với các bảng sau:

• LOAI_VANG (MaLoai, TenLoai, GiaNiemYet): lưu thông tin mã loại vàng, tên loại vàng và giá niêm yết.

• SAN_PHAM (MaSP, TenSP, MaLoai, TrongLuong): lưu thông tin mã sản phẩm, tên sản phẩm, mã loại vàng và trọng lượng.

• PHIEU_BAN (SoPhieu, MaSP, NgayBan, GiaThucTe): lưu thông tin số phiếu bán, mã sản phẩm, ngày bán và giá bán thực tế. Sau khi tìm hiểu cơ sở dữ liệu quan hệ trên, một số học sinh đưa ra các ý kiến sau:

**Ý a.**

Mỗi giá  trị của trường MaLoai trong bảng SAN_PHAM phải tồn tại trong bảng LOAI_VANG.

**Đáp án đang lưu: Đúng**

**Ý b.**

Trong cơ sở dữ liệu quan hệ này, mỗi loại vàng có thể liên kết với nhiều sản phẩm, nhưng mỗi sản phẩm chỉ thuộc một loại vàng.

**Đáp án đang lưu: Đúng**

**Ý c.**

Giả sử GiaNiemYet trong LOAI_VANG chỉ lưu giá hiện tại và có thể thay đổi theo thời gian, không lưu lịch sử giá. Chỉ dùng hai bảng SAN_PHAM và LOAI_VANG vẫn có thể xác định chính xác giá niêm yết tại thời điểm bán của mọi sản phẩm đã bán trước đây.

**Đáp án đang lưu: Sai**

---

### Câu 9 — Đúng/Sai

**ID:** `2026-so-gd-dt-quang-tri-ma-0501-II-06`

2026: Quảng Trị · Mã đề 0501

Để chuẩn bị cho kỳ thi tốt nghiệp THPT năm 2026, Ban Giám hiệu nhà trường cần xây dựng một cơ sở dữ liệu quan hệ nhằm quản lý điểm thi thử và phân tích năng lực học sinh. Hệ thống cần lưu trữ thông tin về thí sinh, danh mục các môn thi và kết quả chi tiết của từng em. Cơ sở dữ liệu được thiết kế với các bảng sau:

- HOCSINH (maHS, hoTen, ngaySinh, lop): Lưu trữ thông tin định danh của mỗi học sinh; mỗi học sinh được cấp một mã duy nhất.

- MONTHI (maMon, tenMon): Danh mục các môn thi trong kỳ thi thử; mỗi môn học có một mã môn riêng biệt.

- DIEMTHI (maHS, maMon, diemSo): Lưu trữ kết quả thi của học sinh theo từng môn; mỗi học sinh có thể thi nhiều môn và mỗi môn có thể có nhiều học sinh dự thi. Sau khi thực hiện chuẩn hóa dữ liệu và vận hành hệ thống, một nhóm học sinh đã đưa ra các nhận định sau:

**Ý a.**

Để kết xuất danh sách hiển thị đầy đủ Họ tên, Lớp, Tên môn và Điểm số, ta có thể sử dụng câu lệnh truy vấn sau:

```sql
SELECT HOCSINH.hoTen, HOCSINH.lop, MONTHI.tenMon, DIEMTHI.diemSo
FROM (HOCSINH INNER JOIN DIEMTHI ON HOCSINH.maHS = DIEMTHI.maHS)
INNER JOIN MONTHI ON DIEMTHI.maMon = MONTHI.maMon;
```

**Đáp án đang lưu: Đúng**

**Ý b.**

Trong hệ quản trị cơ sở dữ liệu quan hệ, bảng DIEMTHI có thể thiết lập trường maHS làm khóa chính để đảm bảo các giá trị điểm không bị trùng lặp trong hệ thống.

**Đáp án đang lưu: Sai**

**Ý c.**

Bảng HOCSINH và bảng DIEMTHI được liên kết với nhau thông qua trường maHS, khi đó trường maHS ở bảng DIEMTHI đóng vai trò là khóa ngoài.

**Đáp án đang lưu: Đúng**

**Ý d.**

Nếu sử dụng phần mềm bảng tính để lưu trữ tập trung dữ liệu của 3 bảng này trên một trang tính duy nhất, ta sẽ loại bỏ hoàn toàn được hiện tượng dư thừa dữ liệu so với việc chia nhỏ thành các bảng quan hệ.

**Đáp án đang lưu: Sai**

---

### Câu 10 — Đúng/Sai

**ID:** `2026-so-gd-dt-bac-ninh-lan-1-ma-0501-II-01`

2026: Bắc Ninh · Lần 1 · Mã đề 0501

Một cửa hàng sử dụng hệ quản trị cơ sở dữ liệu (DBMS) để quản lý thông tin nhân viên và doanh thu bán hàng với các bảng sau:

• NHAN_VIEN (MaNV, HoTen, PhongBan)

• SAN_PHAM (MaSP, TenSP)

• DOANH_THU (MaNV, MaSP, SoLuong, NgayBan) Nhóm nhân viên muốn tìm các lần bán sản phẩm “Sữa tươi” có số lượng trên 50 trong tháng 11 năm 2025, hiển thị các thông tin: Mã NV, Họ tên, Phòng ban, Sản phẩm, Số lượng, Ngày bán. Các ý kiến được đưa ra:

**Ý a.**

Để bảo vệ dữ liệu nhân viên và bán hàng khỏi mất mát hoặc truy cập trái phép cần Sao lưu cơ sở dữ liệu định kỳ, lưu trên nhiều thiết bị hoặc đám mây, và phân quyền truy cập hợp lý cho các nhân viên.

**Đáp án đang lưu: Đúng**

**Ý b.**

Để truy vấn đầy đủ thông tin, chỉ cần thiết lập hai bảng NHAN_VIEN, SAN_PHAM tham gia truy vấn.

**Đáp án đang lưu: Sai**

**Ý c.**

Biểu thức dùng liên kết giữa 3 bảng là: NHAN_VIEN.MaNV = DOANH_THU.MaNV và SAN_PHAM.MaSP = DOANH_THU.MaSP

**Đáp án đang lưu: Đúng**

**Ý d.**

Giả sử NgayBan lưu ngày theo dạng YYYY-MM-DD. Khi truy vấn đã liên kết đủ ba bảng như ý c, điều kiện sau lọc đúng các lần bán sản phẩm “Sữa tươi” có số lượng trên 50 trong tháng 11 năm 2025:```sql
SAN_PHAM.TenSP = 'Sữa tươi'
AND DOANH_THU.SoLuong > 50
AND DOANH_THU.NgayBan >= '2025-11-01'
AND DOANH_THU.NgayBan < '2025-12-01'
```

**Đáp án đang lưu: Đúng**

---

### Câu 11 — Đúng/Sai

**ID:** `2026-cum-chuyen-mon-so-8-ca-mau-ma-0838-II-02`

2026: Cụm chuyên môn số 8 · Mã đề 0838

Một cửa hàng sách sử dụng cơ sở dữ liệu để quản lí việc bán hàng gồm hai bảng:

- SACH(MaSach, TenSach, DonGia) lưu mã sách, tên sách và đơn giá.

- HOADON(MaHD, MaSach, SoLuong, NgayBan) lưu mã hóa đơn, mã sách, số lượng bán và ngày bán. Một số nhận xét về cơ sở dữ liệu trên như sau:

**Ý a.**

Trường DonGia phù hợp với kiểu dữ liệu số.

**Đáp án đang lưu: Đúng**

**Ý b.**

Muốn biết tên sách đã bán cần sử dụng dữ liệu từ cả hai bảng.

**Đáp án đang lưu: Đúng**

**Ý c.**

Nếu thay đổi giá của một cuốn sách trong bảng SACH thì các hóa đơn cũ sẽ tự động thay đổi số lượng sách đã bán.

**Đáp án đang lưu: Sai**

**Ý d.**

Một cuốn sách có thể xuất hiện trong nhiều hóa đơn khác nhau.

**Đáp án đang lưu: Đúng**

---

### Câu 12 — Đúng/Sai

**ID:** `2026-so-gd-dt-thai-nguyen-lan-2-ma-0501-II-06`

2026: Thái Nguyên · Lần 2 · Mã đề 0501

Ứng dụng quản lý tác vụ “AloViec” phiên bản Web lưu trữ dữ liệu bằng hệ quản  trị CSDL quan hệ với các bảng: NHANVIEN(MaNV, TenNV, ChuyenMon);

DUAN(MaDA, TenDA, KinhPhi);

PHANCONG(MaDA, MaNV, TrangThai). Đánh giá các thiết kế kỹ thuật và câu lệnh truy vấn sau:

**Ý a.**

Để liệt kê tên nhân viên đã được phân công tham gia dự án có mã DA01, cần khai thác dữ liệu của hai bảng NHANVIEN và PHANCONG, liên hệ qua MaNV.

**Đáp án đang lưu: Đúng**


**Ý b.**

Để hệ thống phần mềm cho phép một nhân viên tham gia nhiều dự án, bảng PHANCONG bắt buộc phải dùng trường MaNV làm khóa chính duy nhất.

**Đáp án đang lưu: Sai**

**Ý c.**

Để tăng thêm mười phần trăm kinh phí cho dự án, lập trình viên dùng câu lệnh cập nhật với biểu thức toán học là KinhPhi * 0.10.

**Đáp án đang lưu: Sai**

**Ý d.**

Khi người quản trị xóa một dự án khỏi bảng DUAN, các bản ghi phân công tương ứng luôn bị hệ thống tự động xóa bỏ hoàn toàn.

**Đáp án đang lưu: Sai**

---

### Câu 13 — Đúng/Sai

**ID:** `2026-cum-cac-truong-thpt-chuyen-phu-tho-ma-0501-II-02`

2026: Cụm các trường THPT chuyên · Mã đề 0501

Một trường học quản lý thông tin về học sinh và các môn học bằng cơ sở dữ liệu quan hệ gồm 3 bảng có cấu trúc như sau:

- HOCSINH (MaHS, HoTen, Lop, NgaySinh) lưu thông tin: mã học sinh, họ tên, lớp và ngày sinh.

- MONHOC (MaMH, TenMH, SoTiet) lưu thông tin: mã môn học, tên môn học và số tiết của môn học.

- KETQUA (MaHS, MaMH, Diem) lưu thông tin: mã học sinh, mã môn học và điểm số của học sinh. Mỗi học sinh có thể học nhiều môn và mỗi môn học có thể được học bởi nhiều học sinh. Khi phân tích cơ sở dữ liệu trên, một số nhận xét được đưa ra:

**Ý a.**

Trường MaHS là khóa chính của bảng HOCSINH.

**Đáp án đang lưu: Đúng**

**Ý b.**

Để đưa ra được thông tin điểm môn Toán gồm mã học sinh, họ tên học sinh, điểm, cần thực hiện câu truy vấn với các thành phần sau:

- Các trường được chọn: HOCSINH.MaHS, HOCSINH.HoTen, KETQUA.Diem.

- Các bảng được liên kết qua khóa: HOCSINH liên kết KETQUA qua khóa MaHS.

- Điều kiện kết xuất dữ liệu: MONHOC.TenMH = 'Toán'.

**Đáp án đang lưu: Sai**

**Ý c.**

Chỉ cần liên kết hai bảng HOCSINH và KETQUA là có thể xuất được thông tin gồm: họ tên học sinh, lớp và điểm của từng môn học.

**Đáp án đang lưu: Đúng**

**Ý d.**

Bộ hai thuộc tính MaHS và MaMH là khóa chính của bảng KETQUA.

**Đáp án đang lưu: Đúng**

---

### Câu 14 — Đúng/Sai

**ID:** `2026-so-gd-dt-ha-tinh-lan-1-II-06`

2026: Hà Tĩnh · Lần 1

Một hệ thống quản lý thư viện cần lưu trữ dữ liệu về sách, tác giả và các lượt mượn sách. Cơ sở dữ liệu gồm các bảng sau:

TACGIA (maTG, tenTG): lưu thông tin tác giả.

SACH (maSach, tenSach, namXB, maTG): lưu thông tin sách.

MUONSACH (maSach, ngayMuon, maSV): lưu nhật ký mượn sách của sinh viên. Sau khi tìm hiểu cơ sở dữ liệu trên, một số học sinh đưa ra các ý kiến sau:

**Ý a.**

Việc lưu trữ tất cả thông tin từ 3 bảng này vào một trang tính duy nhất trong Excel sẽ giúp tiết kiệm không gian lưu trữ và tăng tốc độ xử lý dữ liệu.

**Đáp án đang lưu: Sai**

**Ý b.**

Trong bảng MUONSACH, nếu một sinh viên chỉ được phép mượn mỗi cuốn sách tối đa một lần trong một ngày, thì việc chọn tổ hợp (maSV, maSach, ngayMuon) làm khóa chính là hoàn toàn phù hợp để đảm bảo tính duy nhất.

**Đáp án đang lưu: Đúng**

**Ý c.**

Trường maTG trong bảng SACH không cần thiết phải là khóa ngoại tham chiếu đến bảng TACGIA vì người dùng có thể tự tra cứu tên tác giả dựa trên trí nhớ.

**Đáp án đang lưu: Sai**

**Ý d.**

Để lấy danh sách tên các cuốn sách và ngày mượn của tác giả có mã 'TG05', ta sử dụng câu truy vấn:

```sql
SELECT SACH.tenSach, MUONSACH.ngayMuon
FROM SACH INNER JOIN MUONSACH ON SACH.maSach = MUONSACH.maSach
WHERE SACH.maTG = 'TG05'
```

**Đáp án đang lưu: Đúng**

---

### Câu 15 — Đúng/Sai

**ID:** `2026-so-gd-dt-ninh-binh-lan-4-ma-0501-II-06`

2026: Ninh Bình · Lần 4 · Mã đề 0501

Cho cơ sở dữ liệu quan hệ quản lý nhân viên gồm các bảng có cấu trúc như sau:

```sql
NHANVIEN(MANV, HOTEN, NGAYSINH, GIOITINH, DIACHI, MAPB)
PHONGBAN(MAPB, TENPB, TRUONGPHONG)
DUAN(MADA, TENDA, KINHPHI, THOIGIAN)
PHANCONG(MANV, MADA, SOGIO)
```

Một số bạn học sinh đưa ra các ý kiến về việc khai thác cơ sở dữ liệu trên như sau:

**Ý a.**

Thuộc tính MANV trong bảng PHANCONG là một khóa ngoại, tham chiếu đến khóa chính của bảng NHANVIEN, và đồng thời cũng là khóa chính của bảng PHANCONG.

**Đáp án đang lưu: Sai**

**Ý b.**

Câu lệnh SQL để lấy ra Tên dự án mà nhân viên có mã 'NV01' tham gia là:

```sql
SELECT DUAN.TENDA
FROM DUAN INNER JOIN PHANCONG ON DUAN.MADA = PHANCONG.MADA
WHERE PHANCONG.MANV = 'NV01'
```

**Đáp án đang lưu: Đúng**

**Ý c.**

Nếu một nhân viên bị xóa khỏi bảng NHANVIEN, tất cả các thông tin của nhân viên đó trong bảng DUAN cũng sẽ tự động bị xóa nếu có ràng buộc “ON DELETE CASCADE” được thiết lập trên khóa ngoại MANV.

**Đáp án đang lưu: Sai**

**Ý d.**

Câu lệnh SQL để lấy ra bảng điểm chi tiết (Họ tên nhân viên, Tên phòng ban, Tên dự án, Số giờ làm) của nhân viên có mã 'NV01' là:

```sql
SELECT NHANVIEN.HOTEN, PHONGBAN.TENPB, DUAN.TENDA, PHANCONG.SOGIO
FROM NHANVIEN
INNER JOIN PHONGBAN ON NHANVIEN.MAPB = PHONGBAN.MAPB
INNER JOIN PHANCONG ON NHANVIEN.MANV = PHANCONG.MANV
INNER JOIN DUAN ON DUAN.MADA = DUAN.MADA
WHERE NHANVIEN.MANV = 'NV01'
```

**Đáp án đang lưu: Sai**

---

### Câu 16 — Đúng/Sai

**ID:** `2026-bo-gd-dt-de-chinh-thuc-ma-0526-II-05`

2026: Bộ GD&ĐT · Đề chính thức · Mã đề 0526

Công ty vận tải đường bộ quản lí dữ liệu vận chuyển hành khách với cơ sở dữ liệu gồm các bảng sau:

- HANH_KHACH(maHK, tenHK) lưu mã hành khách, tên hành khách; Mỗi mã hành khách xác định duy nhất một hành khách.

- XE(maXe, bienSo, soLuongGhe) lưu mã xe, biển số xe, số lượng ghế của xe; Mỗi mã xe xác định duy nhất một xe. Mỗi xe có một biển số duy nhất được cấp bởi cơ quan có thẩm quyền.

- VE_XE(maVe, maHK, maXe, soGhe, ngayDi, gioDi, diemDon, diemTra) lưu mã vé, mã hành khách, mã xe, số ghế, ngày đi, giờ đi, điểm đón, điểm trả khách; Mỗi hành khách đi xe cần mua một vé, mỗi vé có mã duy nhất. Với mỗi vé, hành khách được xếp một ghế ngồi trên xe. Có một số nhận xét như sau về việc sử dụng phần mềm để tạo và khai thác cơ sở dữ liệu trên:

**Ý a.**

Để tạo cấu trúc bảng HANH_KHACH, có các thao tác sau cần thực hiện: Tạo bảng mới; Đặt tên bảng; Tạo và xác định kiểu dữ liệu cho các trường; Thiết lập khóa chính.

**Đáp án đang lưu: Đúng**

**Ý b.**

Để đảm bảo tính nhất quán của dữ liệu, trước khi nhập dữ liệu cho bảng VE_XE, cần nhập dữ liệu cho bảng HANH_KHACH và XE.

**Đáp án đang lưu: Đúng**

**Ý c.**

Trong bảng XE, không thể thiết lập bienSo làm khóa chính và tự động tăng.

**Đáp án đang lưu: Đúng**

**Ý d.**

Để đưa ra thông tin gồm tên và số ghế của hành khách đi xe có biển số “10A-123.45” và có điểm trả là “Hà Nội”, cần thực hiện truy vấn với các thành phần sau:

- Các trường và bảng được chọn: HANH_KHACH.tenHK, VE_XE.soGhe.

- Các cặp bảng được liên kết qua khóa tương ứng: HANH_KHACH và VE_XE qua maHK; HANH_KHACH và XE qua maXe.

- Điều kiện truy vấn: XE.bienSo = "10A-123.45" và VE_XE.diemTra = "Hà Nội".

**Đáp án đang lưu: Sai**

---

### Câu 17 — Đúng/Sai

**ID:** `2025-tham-khao-II-2`

**Nguồn:** 2025: Tham khảo · Câu II.2

Để hỗ trợ việc quản lí thông tin nhân sự tại một công ty, một cơ sở dữ liệu quan hệ được xây dựng với 3 bảng có cấu trúc như sau:
• NHANVIEN (MaNV, HoTen, GioiTinh, NgaySinh) lưu thông tin: mã nhân viên, họ tên nhân viên, giới tính, ngày sinh.
• DUAN (MaDA, TenDA, BatDau, KetThuc) lưu thông tin: mã dự án, tên dự án, ngày bắt đầu, ngày kết thúc.
• THAMGIA (MaDA, MaNV, ViTri) lưu thông tin: mã dự án, mã nhân viên và vị trí nhân viên đó trong dự án.
Một nhân viên của công ty có thể tham gia nhiều dự án và một dự án có thể có nhiều nhân viên. Khi tìm hiểu về cơ sở dữ liệu trên, một số bạn học sinh đưa ra các nhận xét sau:

**Ý a.**

HoTen là một trường tương ứng với một cột của bảng NHANVIEN.

**Đáp án đang lưu: Đúng**

**Ý b.**

Bộ hai thuộc tính MaDA và MaNV là khoá chính của bảng THAMGIA.

**Đáp án đang lưu: Đúng**

**Ý c.**

Công ty sử dụng một máy chủ để lưu dữ liệu, do vậy phải chọn hệ cơ sở dữ liệu phân tán để quản lí cơ sở dữ liệu.

**Đáp án đang lưu: Sai**

**Ý d.**

Câu lệnh SQL sau đây liệt kê họ tên các nhân viên và vị trí của họ trong dự án có mã dự án là 1.

```sql
SELECT NHANVIEN.HoTen, THAMGIA.ViTri
FROM NHANVIEN INNER JOIN THAMGIA ON NHANVIEN.MaNV = THAMGIA.MaNV
WHERE MaDA = 1
```

**Đáp án đang lưu: Đúng**

---

### Câu 18 — Đúng/Sai

**ID:** `2026-so-gd-dt-quang-ninh-ma-0501-II-01`

2026: Quảng Ninh · Mã đề 0501

Trong một buổi thực hành cơ sở dữ liệu, giáo viên yêu cầu học sinh thiết kế và thực hiện một hệ thống quản lý bán hàng đơn giản. Hệ thống này sử dụng ba bảng dữ liệu như sau:

• SANPHAM (maSP, tenSP, donGia, soLuong) lưu thông tin mã sản phẩm, tên sản phẩm, đơn giá, số lượng tồn.

• KHACHHANG (maKH, hoTen, dienThoai) lưu thông tin mã khách hàng, họ tên, số điện thoại.

• HOADON (maKH, maSP, ngayMua, soLuongMua) lưu thông tin khách hàng mua sản phẩm nào, ngày mua và số lượng. Một nhóm học sinh được giao nhiệm vụ phân tích hệ thống và đưa ra các nhận định sau:

**Ý a.**

tenSP là một trường (cột) trong bảng HOADON.

**Đáp án đang lưu: Sai**

**Ý b.**

maSP là khóa chính của bảng SANPHAM, đồng thời là khóa ngoại của bảng HOADON.

**Đáp án đang lưu: Đúng**

**Ý c.**

Để hiển thị thông tin các sản phẩm gồm mã sản phẩm, tên sản phẩm, đơn giá có đơn giá lớn hơn 500000, thực hiện truy vấn sau:

```sql
SELECT maSP, tenSP, donGia FROM SANPHAM WHERE donGia >= 500000;
```

**Đáp án đang lưu: Sai**

**Ý d.**

Giả sử ngayMua lưu ngày theo dạng YYYY-MM-DD. Để hiển thị danh sách gồm họ tên khách hàng và số điện thoại của những khách hàng mua hàng vào ngày 15/03/2025, thực hiện truy vấn sau:```sql
SELECT KHACHHANG.hoTen, KHACHHANG.dienThoai
FROM KHACHHANG INNER JOIN HOADON ON KHACHHANG.maKH = HOADON.maKH
WHERE ngayMua = '2025-03-15';
```

**Đáp án đang lưu: Đúng**

---

### Câu 19 — Đúng/Sai

**ID:** `2026-cum-truong-thpt-theo-tieu-de-vndoc-thpt-chuyen-phan-boi-chau-nghe-an-ma-0501-II-06`

2026: Cụm trường THPT (theo tiêu đề vndoc- THPT chuyên Phan Bội Châu · Mã đề 0501

Một tổ chức thống kê có dữ liệu thống kê theo năm từ năm 2020 đến năm 2025 về sản lượng lúa (tấn) theo khu vực, được phân theo vùng. Cần tạo cơ sở dữ liệu với các bảng sau để lưu trữ và khai thác nguồn dữ liệu này.

• VUNG (maV, tenV): lưu thông tin mã vùng và tên vùng; mỗi vùng có một mã vùng duy nhất.

• KHUVUC (maKV, tenKV, maV): lưu thông tin mã khu vực, tên khu vực và mã vùng; mỗi khu vực chỉ thuộc một vùng và mỗi vùng có thể có nhiều khu vực.

• SANLUONG (maKV, nam, sanLuong): lưu thông tin mã khu vực, năm và sản lượng lúa của khu vực trong năm. Sau khi tìm hiểu các phần mềm để quản trị cơ sở dữ liệu trên, một số bạn học sinh đưa ra các ý kiến sau:

**Ý a.**

Phần mềm bảng tính có thể lưu trữ cơ sở dữ liệu đã nêu trong một trang tính duy nhất gồm các cột: maV, tenV, maKV, tenKV, nam, sanLuong.

**Đáp án đang lưu: Đúng**

**Ý b.**

Khi tạo bảng SANLUONG trong phần mềm quản trị cơ sở dữ liệu, chọn trường maKV rồi thiết lập trường này làm khóa chính của bảng.

**Đáp án đang lưu: Sai**

**Ý c.**

Trong phần mềm quản trị cơ sở dữ liệu, mối quan hệ của 3 bảng được thiết lập dựa trên việc liên kết từ bảng VUNG đến bảng KHUVUC và liên kết từ bảng KHUVUC đến bảng SANLUONG.

**Đáp án đang lưu: Đúng**

**Ý d.**

Để đưa ra thông tin gồm tên vùng, tên khu vực, năm và sản lượng lúa theo khu vực trong năm, có thể thực hiện truy vấn sau:

```sql
SELECT VUNG.tenV, KHUVUC.tenKV, SANLUONG.nam, SANLUONG.sanLuong
FROM VUNG
INNER JOIN KHUVUC ON VUNG.maV = KHUVUC.maV
INNER JOIN SANLUONG ON KHUVUC.maKV = SANLUONG.maKV;
```

**Đáp án đang lưu: Đúng**

---

### Câu 20 — Đúng/Sai

**ID:** `2026-ha-noi-II-5`

**Nguồn:** 2026: Hà Nội · Câu II.5

Để xây dựng phần mềm quản lí bán hàng của gia đình, một bạn học sinh đã thiết kế cơ sở dữ liệu gồm các bảng:
• SANPHAM (maSP, tenSP, giaNhap, giaBan): lưu thông tin mã sản phẩm, tên sản phẩm, giá nhập, giá bán của sản phẩm; mỗi sản phẩm có một mã duy nhất.
• KHACHHANG (maKH, tenKH, soDT, diaChi): lưu trữ thông tin mã khách hàng, tên khách hàng, số điện thoại và địa chỉ; mỗi khách hàng có một mã duy nhất.
• DONHANG (maDH, maKH, ngayBan): lưu thông tin đơn hàng gồm mã đơn hàng, mã khách hàng, ngày bán hàng; mỗi đơn hàng có một mã duy nhất.
• CHITIET (maDH, maSP, soLuong): lưu các mặt hàng trong từng đơn hàng bao gồm mã đơn hàng, mã sản phẩm, số lượng.
Sau khi tìm hiểu các phần mềm để quản trị cơ sở dữ liệu trên, bạn học sinh đó đưa ra các ý kiến sau:

**Ý a.**

Trường maSP là khóa chính của bảng SANPHAM.

**Đáp án đang lưu: Đúng**

**Ý b.**

Để truy xuất thông tin về giá bán (giaBan) của một mã sản phẩm có trong một đơn hàng cụ thể, người dùng cần truy xuất dữ liệu từ hai bảng SANPHAM và DONHANG.

**Đáp án đang lưu: Sai**

**Ý c.**

Trong bảng DONHANG, trường maKH là khóa ngoài liên kết với bảng KHACHHANG, do đó mỗi đơn hàng xác định được tên khách hàng đã mua.

**Đáp án đang lưu: Đúng**

**Ý d.**

Để liệt kê các mã đơn hàng có bán sản phẩm tên là “A” có thể thực hiện truy vấn sau:

```sql
SELECT DONHANG.maDH
FROM DONHANG INNER JOIN SANPHAM ON DONHANG.maSP = SANPHAM.maSP
WHERE SANPHAM.tenSP = 'A';
```

**Đáp án đang lưu: Sai**

---

## THPT-4

Số câu: **20**.

### Câu 1 — Trắc nghiệm

**ID:** `2026-cum-chuyen-mon-so-8-ca-mau-ma-0801-I-18`

2026: Cụm chuyên môn số 8 · Mã đề 0801

Một hệ quản trị cơ sở dữ liệu quan hệ quản lý và lưu trữ dữ liệu dựa trên mô hình cấu trúc nào dưới đây?

**A.** Kiến trúc hình cây phân cấp.

**B.** Các tệp văn bản thô không có cấu trúc.

**C.** Kiến trúc đồ thị tự do.

**D.** Các bảng dữ liệu gồm các hàng và các cột.

**Đáp án đang lưu: D.** Các bảng dữ liệu gồm các hàng và các cột.

---

### Câu 2 — Trắc nghiệm

**ID:** `2026-bo-gd-dt-de-chinh-thuc-ma-0526-I-20`

2026: Bộ GD&ĐT · Đề chính thức · Mã đề 0526

Phương án nào sau đây chỉ ra một thao tác khai thác cơ sở dữ liệu?

**A.** Thêm mới.

**B.** Chỉnh sửa.

**C.** Xóa bỏ.

**D.** Tìm kiếm.

**Đáp án đang lưu: D.** Tìm kiếm.

---

### Câu 3 — Trắc nghiệm

**ID:** `2026-ha-noi-I-16`

**Nguồn:** 2026: Hà Nội · Câu I.16

Cơ sở dữ liệu THUVIEN có hai bảng: DOCGIA (maDG, tenDG) lưu trữ mã và tên của độc giả, MUONTRA (maMT, maDG, ngayMuon) lưu trữ mã mượn trả, mã độc giả và ngày mượn. Hai bảng này liên kết với nhau qua trường maDG.
Phương án nào dưới đây nêu đúng ý nghĩa của trường maDG trong bảng MUONTRA?

**A.** Khóa chống trùng lặp.

**B.** Khóa ngoài.

**C.** Bản ghi.

**D.** Khóa chính.

**Đáp án đang lưu: B.** Khóa ngoài.

---

### Câu 4 — Trắc nghiệm

**ID:** `2026-chinh-thuc-I-10`

**Nguồn:** 2026: Chính thức · Câu I.10

Bảng dữ liệu các bộ phim được công chiếu tại một rạp chiếu phim có các cột sau: Mã phim, Tên phim, Loại phim, Thời lượng, Ngày khởi chiếu, Giá vé. Cần thực hiện khai thác dữ liệu từ bảng này trong trường hợp nào sau đây?

**A.** Điều chỉnh lại giá vé của các bộ phim khoa học viễn tưởng.

**B.** Đưa ra tên các bộ phim được chiếu từ ngày 20/11/2025.

**C.** Xoá khỏi bảng các bộ phim có thời lượng ít hơn 60 phút.

**D.** Bổ sung thêm các bộ phim được phát hành mới nhất.

**Đáp án đang lưu: B.** Đưa ra tên các bộ phim được chiếu từ ngày 20/11/2025.

---

### Câu 5 — Đúng/Sai

**ID:** `2026-truong-thpt-chuyen-luong-van-chanh-dak-lak-ma-0501-II-06`

2026: Trường THPT chuyên Lương Văn Chánh · Mã đề 0501

Một Phòng khám bệnh xây dựng CSDL quản lý hoạt động khám bệnh của phòng khám gồm 3 bảng sau:

• Bảng BENHNHAN (MaBN, TenBN, NgSinh, GioiTinh, DiaChi, DienThoai): lưu các thông tin về Bệnh nhân bao gồm: Mã bệnh nhân, Họ tên bệnh nhân, Ngày sinh, Giới tính, Địa chỉ, Số điện thoại. Mỗi Bệnh nhân có một Mã bệnh nhân duy nhất.

• Bảng BACSI (MaBS, TenBS, NgSinh, GioiTinh, ChuyenKhoa): lưu các thông tin về Bác sĩ bao gồm: Mã bác sĩ, Họ tên bác sĩ, Ngày sinh, Giới tính, Chuyên khoa. Mỗi Bác sĩ có một Mã bác sĩ duy nhất.

• Bảng KHAMBENH (MaKB, MaBN, MaBS, NgayKham, YeuCauKham, KetLuan, VienPhi): lưu các thông tin về Khám bệnh bao gồm: Mã khám bệnh, Mã bệnh nhân, Mã bác sĩ, Ngày khám, Yêu cầu khám của Bệnh nhân, Kết luận của Bác sĩ, Viện phí. Mỗi Mã khám bệnh chỉ thuộc về một Bệnh nhân, một Bác sĩ có thể có nhiều Mã khám bệnh và một Bệnh nhân cũng có thể có nhiều Mã khám bệnh. Sau khi tìm hiểu các phần mềm để quản trị cơ sở dữ liệu trên, một số học sinh đưa ra các ý kiến sau:

**Ý a.**

Phần mềm bảng tính có thể lưu trữ cơ sở dữ liệu đã nêu trong một trang tính duy nhất gồm các cột MaBN, TenBN, MaBS, TenBS, NgayKham, YeuCauKham, KetLuan, VienPhi.

**Đáp án đang lưu: Sai**

**Ý b.**

Khi tạo bảng KHAMBENH trong phần mềm quản trị cơ sở dữ liệu, chọn trường MaKB rồi thiết lập trường này làm khóa chính của bảng.

**Đáp án đang lưu: Đúng**

**Ý c.**

Trong phần mềm quản trị cơ sở dữ liệu, mối quan hệ của 3 bảng đã cho được thiết lập dựa trên việc liên kết từ bảng BENHNHAN đến bảng KHAMBENH theo khóa MaBN và liên kết từ bảng BACSI đến bảng KHAMBENH theo khóa MaBS.

**Đáp án đang lưu: Đúng**

---

### Câu 6 — Đúng/Sai

**ID:** `2026-so-gd-dt-ca-mau-ma-0804-II-02`

2026: Cà Mau · Mã đề 0804

Để quản lý điểm của học sinh, nhà trường xây dựng một cơ sở dữ liệu gồm hai bảng như sau:

- HOC_SINH (MaHS, Hoten, Gioitinh, Lop) lưu thông tin: mã học sinh, họ tên, giới tính và lớp.

- DIEM (MaHS, MonHoc, Diem) lưu thông tin: mã học sinh, tên môn học và điểm. Một số học sinh có các nhận xét về cơ sở dữ liệu trên như sau:

**Ý a.**

Để tìm điểm môn Toán của một học sinh khi chỉ biết thông tin họ tên, ta chỉ cần truy vấn dữ liệu duy nhất trên bảng DIEM.

**Đáp án đang lưu: Sai**

**Ý b.**

MaHS được chọn làm khóa chính của bảng HOC_SINH và là khóa ngoài của bảng DIEM.

**Đáp án đang lưu: Đúng**

**Ý c.**

Câu lệnh

```sql
SELECT Hoten
FROM HOC_SINH
WHERE MonHoc = 'Toán';
```

là hợp lệ để lấy danh sách họ tên học sinh có điểm môn Toán.

**Đáp án đang lưu: Sai**

**Ý d.**

Trong bảng DIEM, một mã học sinh có thể xuất hiện nhiều lần trên các bản ghi khác nhau.

**Đáp án đang lưu: Đúng**

---

### Câu 7 — Đúng/Sai

**ID:** `2026-so-gd-dt-nghe-an-ma-0901-II-06`

2026: Nghệ An · Mã đề 0901

Hưởng ứng phong trào “Tết trồng cây”, nhà trường đã tổ chức ngày hội “Vì một môi trường xanh” tại một địa điểm gần trường. CLB tin học của nhà trường đã xây dựng một cơ sở dữ liệu để lưu trữ dữ liệu và quản lí học sinh tham gia ngày hội, với các bảng sau:

HOCSINH (MaHS, HoTen, GioiTinh, Lop): lưu thông tin Mã học sinh, Họ tên, Giới tính, Lớp.

CAYTRONG (MaCay, TenCay, NgayTrong): lưu thông tin Mã cây, Tên cây, Ngày trồng.

THAMGIA (MaHS, MaCay, VaiTro): lưu thông tin Mã học sinh, Mã cây, Vai trò của học sinh khi tham gia trồng cây. Một học sinh có thể tham gia trồng nhiều cây và một cây có thể do nhiều học sinh cùng tham gia trồng. Sau khi tìm hiểu các phần mềm để quản trị cơ sở dữ liệu trên, một số học sinh trong nhóm có ý kiến nhận xét sau:

**Ý a.**

Phần mềm bảng tính có thể lưu trữ cơ sở dữ liệu trong một trang tính duy nhất gồm các cột: MaHS, HoTen, GioiTinh, Lop, MaCay, TenCay, NgayTrong, VaiTro.

**Đáp án đang lưu: Đúng**

**Ý b.**

Trong phần mềm quản trị cơ sở dữ liệu, để đưa ra thông tin gồm Họ tên và Tên cây chỉ cần liên kết bảng HOCSINH với bảng THAMGIA qua khoá MaHS.

**Đáp án đang lưu: Sai**

**Ý c.**

Trong bảng THAMGIA, bộ hai thuộc tính MaHS và MaCay được chọn làm khóa chính.

**Đáp án đang lưu: Đúng**

**Ý d.**

Để đưa ra Họ tên, Vai trò của học sinh trồng cây có Mã cây là C01, cần thực hiện truy vấn sau:

```sql
SELECT HOCSINH.HoTen, THAMGIA.VaiTro
FROM HOCSINH INNER JOIN THAMGIA ON HOCSINH.MaHS = THAMGIA.MaHS
WHERE THAMGIA.MaCay = 'C01';
```

**Đáp án đang lưu: Đúng**

---

### Câu 8 — Đúng/Sai

**ID:** `2026-so-gd-dt-lam-dong-ma-0501-II-05`

2026: Lâm Đồng · Mã đề 0501

Một cửa hàng thời trang xây dựng cơ sở dữ liệu để quản lí sản phẩm và bán hàng. Cơ sở dữ liệu gồm ba bảng:

SANPHAM (MaSP, TenSP, DonGia): lưu thông tin mã sản phẩm, tên sản phẩm, đơn giá.

NHANVIEN (MaNV, HoTen, BoPhan): lưu thông tin mã nhân viên, họ tên, bộ phận.

HOADON (MaHD, MaNV, MaSP, SoLuong, NgayBan): lưu thông tin mã hóa đơn, mã nhân viên bán hàng, mã sản phẩm, số lượng bán và ngày bán. Các bảng được khai báo khóa chính, khóa ngoài để tạo liên kết. Các bạn học sinh tìm hiểu cách sử dụng SQL để truy vấn dữ liệu và Excel để thực hiện các phép tính thống kê. Sau khi tìm hiểu, các bạn đưa ra một số nhận định sau:

**Ý a.**

Câu lệnh SQL SET SANPHAM UPDATE DonGia=50000 WHERE MaSP='SP001'; cập nhật lại đơn giá của sản phẩm có mã sản phẩm là SP001.

**Đáp án đang lưu: Sai**

**Ý b.**

Trong Excel, biểu đồ hình tròn phù hợp để thể hiện sự thay đổi doanh thu theo thời gian của cửa hàng.

**Đáp án đang lưu: Sai**

---

### Câu 9 — Đúng/Sai

**ID:** `2026-so-gd-dt-son-la-lan-3-ma-0501-II-06`

2026: Sơn La · Lần 3 · Mã đề 0501

Một trung tâm đào tạo xây dựng cơ sở dữ liệu để quản lí thông tin học viên, khóa học và kết quả học tập. Cơ sở dữ liệu gồm các bảng sau:

```sql
hocvien(idHocvien, hoten, namsinh, lop)
khoahoc(idKhoahoc, tenkhoa)
ketqua(idHocvien, idKhoahoc, lanthi, diem)
```

Trung tâm muốn khai thác dữ liệu để xem kết quả học tập và tính điểm trung bình của từng học viên. Trong quá trình thảo luận, một số bạn học sinh đưa ra các nhận định sau:

**Ý a.**

Để hiển thị họ tên học viên kèm điểm của từng lần thi, cần khai thác dữ liệu từ cả hocvien và ketqua, liên hệ qua idHocvien.

**Đáp án đang lưu: Đúng**


**Ý b.**

Chỉ cần sử dụng bảng khoahoc là có thể tính được điểm trung bình của học viên.

**Đáp án đang lưu: Sai**

---

### Câu 10 — Đúng/Sai

**ID:** `2026-so-gd-dt-gia-lai-ma-0501-II-02`

2026: Gia Lai · Mã đề 0501

Trong giờ thực hành, một nhóm học sinh được giao thiết kế cơ sở dữ liệu quản lý hoạt động mượn trả sách của thư viện trường. Nhóm học sinh đó đã thiết kế cơ sở dữ liệu với 3 bảng như sau:

• SACH (maSach, tenSach, tacGia, theLoai): lưu thông tin mã sách, tên sách, tác giả, thể loại; mỗi quyển sách có một mã sách là duy nhất.

• BANDOC (maBD, hoTen, lop, ngaySinh): lưu thông tin mã bạn đọc, họ tên, lớp, ngày sinh của bạn đọc; mỗi bạn đọc có một mã bạn đọc duy nhất.

• MUONTRA (maSach, maBD, ngayMuon, soLuong, ngayTra): lưu thông tin mã sách, mã bạn đọc, ngày mượn, số lượng, ngày trả. Các bạn trong nhóm đưa ra các nhận định về thiết kế này như sau:

**Ý a.**

Trong bảng MUONTRA, chỉ cần trường maBD làm khóa chính là đủ để xác định duy nhất mỗi lần mượn sách.

**Đáp án đang lưu: Sai**

**Ý b.**

Để đưa ra danh sách các cuốn sách mà học sinh có tên “Lê Văn A” đã mượn, truy vấn cần liên kết bảng SACH với MUONTRA qua maSach và bảng BANDOC với MUONTRA qua maBD.

**Đáp án đang lưu: Đúng**

**Ý c.**

Trong bảng SACH, trường maSach đóng vai trò là khóa chính để phân biệt các cuốn sách khác nhau.

**Đáp án đang lưu: Đúng**

**Ý d.**

Trong phần mềm quản trị cơ sở dữ liệu, để lọc danh sách gồm: Họ tên và số lượng sách đã mượn chỉ cần sử dụng duy nhất bảng BANDOC.

**Đáp án đang lưu: Sai**

---

### Câu 11 — Đúng/Sai

**ID:** `2026-so-gd-dt-ha-tinh-lan-2-ma-0901-II-06`

2026: Hà Tĩnh · Lần 2 · Mã đề 0901

Cho cơ sở dữ liệu Quản lý điểm gồm các bảng:

• HOCSINH (mahs, hoten, lop, nambd): lưu mã học sinh, họ tên, lớp và năm bắt đầu vào trường.

• MONHOC (mamh, tenmon): lưu mã môn học và tên môn học.

• LOAIDIEM (maloai, heso, ghichu): lưu mã loại điểm, hệ số tương ứng và ghi chú.

• DIEM (mahs, mamh, maloai, hocky, diem): lưu mã học sinh, mã môn học, mã loại điểm, học kỳ và giá trị điểm số. Sau khi tìm hiểu về cơ sở dữ liệu trên, một số bạn học sinh có nhận xét như sau:

**Ý a.**

Trong bảng HOCSINH, trường mahs là khóa chính, dùng để phân biệt các học sinh.

**Đáp án đang lưu: Đúng**

**Ý b.**

Có thể xóa một môn học trong bảng MONHOC mà không cần quan tâm đến dữ liệu liên quan trong bảng DIEM.

**Đáp án đang lưu: Sai**

**Ý c.**

Để thống kê điểm trung bình môn “Toán” cho học sinh trong một lớp, chỉ cần sử dụng hai bảng DIEM và LOAIDIEM.

**Đáp án đang lưu: Sai**

**Ý d.**

Lệnh SQL sau sẽ hiển thị đúng: Họ tên học sinh, Tên môn học, Số điểm các bài kiểm tra hệ số 2 trong học kỳ 1:

```sql
SELECT HOCSINH.hoten, MONHOC.tenmon, DIEM.diem
FROM LOAIDIEM INNER JOIN (MONHOC INNER JOIN (HOCSINH INNER JOIN DIEM
ON HOCSINH.mahs = DIEM.mahs)
ON MONHOC.mamh = DIEM.mamh)
ON LOAIDIEM.maloai = DIEM.maloai
WHERE LOAIDIEM.heso = 2 AND DIEM.hocky = 1
```

**Đáp án đang lưu: Đúng**

---

### Câu 12 — Đúng/Sai

**ID:** `2026-so-gd-dt-can-tho-ma-0801-II-02`

2026: Cần Thơ · Mã đề 0801

Cho một cơ sở dữ liệu Bán hàng, bao gồm các bảng sau:

• MATHANG (idMH, tenMH, giaMH) lần lượt lưu id (mã) mặt hàng là duy nhất, tên mặt hàng, giá trị mặt hàng.

• KHACHHANG (idKH, tenKH, diachiKH) lần lượt là mã khách hàng có giá trị duy nhất, tên khách hàng, địa chỉ khách hàng.

• HOADON (idHD, idMH, idKH, soluong) lần lượt là mã hóa đơn có giá trị duy nhất, mã mặt hàng, mã khách hàng và số lượng mua của mặt hàng đó. Sau khi tìm hiểu cơ sở dữ liệu trên, một số bạn học sinh đưa ra ý kiến sau:

**Ý a.**

Bảng MATHANG có idMH là khóa chính.

**Đáp án đang lưu: Đúng**

**Ý b.**

Bảng HOADON có idKH là khóa chính vì idKH đã là khóa chính ở bảng KHACHHANG.

**Đáp án đang lưu: Sai**

**Ý c.**

Ở bảng HOADON, để tính cột thành tiền bằng soluong ∗ giaMH thì phải kết nối với bảng MATHANG thông qua idHD.

**Đáp án đang lưu: Sai**

**Ý d.**

Để liệt kê chi tiết hóa đơn của khách hàng có mã là KH001 dùng câu lệnh truy vấn SQL:

```sql
SELECT HOADON.idHD, HOADON.tenMH, HOADON.soluong
FROM HOADON INNER JOIN KHACHHANG ON HOADON.idKH = KHACHHANG.idKH
WHERE KHACHHANG.idKH = "KH001";
```

**Đáp án đang lưu: Sai**

---

### Câu 13 — Đúng/Sai

**ID:** `2026-so-gd-dt-hung-yen-lan-2-ma-0501-II-01`

2026: Hưng Yên · Lần 2 · Mã đề 0501

Để quản lí bệnh nhân cho một bệnh viện, người ta xây dựng một phần mềm với cơ sở dữ liệu gồm 3 bảng có cấu trúc như sau:

BENHNHAN (maBN, tenBN, ngaySinh, ngayDK, maBS): lưu các thông tin về bệnh nhân (mã bệnh nhân, tên bệnh nhân, ngày sinh, ngày đăng kí khám và mã bác sĩ điều trị).

BACSI (maBS, tenBS, soPh): lưu các thông tin về bác sĩ trong bệnh viện (mã bác sĩ, họ tên bác sĩ, số phòng làm việc).

LICHHEN (maLH, maBN, maBS, ngayHen): lưu các thông tin về lịch hẹn của bác sĩ với các bệnh nhân trong viện (mã lịch hẹn, mã bệnh nhân, mã bác sĩ, ngày giờ hẹn). Sau khi tìm hiểu dữ liệu của phần mềm, một nhóm học sinh đã đưa ra các nhận xét sau đây:

**Ý a.**

Để biết thông tin về bệnh nhân có tên là “Nguyễn Thị Lan” đăng ký khám ngày 08/05/2026 và tên bác sĩ điều trị cho họ, bắt buộc cần sử dụng cả 3 bảng trên.

**Đáp án đang lưu: Sai**

**Ý b.**

Bệnh viện chỉ sử dụng một máy tính để quản lí thông tin bệnh nhân, do vậy nên lựa chọn hệ cơ sở dữ liệu phân tán.

**Đáp án đang lưu: Sai**

**Ý c.**

maBN, maBS là khóa ngoài của bảng LICHHEN.

**Đáp án đang lưu: Đúng**

**Ý d.**

maBN được chọn làm khóa chính của bảng BENHNHAN.

**Đáp án đang lưu: Đúng**

---

### Câu 14 — Đúng/Sai

**ID:** `2026-so-gd-dt-ha-tinh-lan-1-II-02`

2026: Hà Tĩnh · Lần 1

Để quản lý việc tiêm chủng Vắc-xin, một trung tâm y tế xây dựng cơ sở dữ liệu gồm các bảng sau:

VACXIN (maVX, tenVX, hangsx): lưu thông tin các loại vắc-xin.

NGUOITIEM (maNT, hoTen, ngaySinh, gioiTinh): lưu thông tin người tiêm chủng.

CHUNGNHAN (maCN, maNT, maVX, ngayTiem, muiThu): lưu nhật ký tiêm chủng. Sau khi tìm hiểu cơ sở dữ liệu trên, một số học sinh đưa ra các ý kiến sau:

**Ý a.**

Trường maVX là khóa chính của bảng VACXIN.

**Đáp án đang lưu: Đúng**

**Ý b.**

Trường maVX trong bảng CHUNGNHAN là khóa ngoại giúp liên kết và đảm bảo tính toàn vẹn dữ liệu với bảng VACXIN.

**Đáp án đang lưu: Đúng**

**Ý c.**

Để thống kê họ tên những người đã tiêm vắc-xin có tên “AstraZeneca”, chỉ cần sử dụng dữ liệu từ hai bảng NGUOITIEM và CHUNGNHAN để truy vấn.

**Đáp án đang lưu: Sai**

**Ý d.**

Để đưa ra thông tin gồm họ tên người tiêm, tên vắc-xin và ngày tiêm của những người đã tiêm mũi thứ 2, có thể thực hiện truy vấn với các thành phần sau: Các   bảng   và   trường   được    chọn:   NGUOITIEM.hoTen,   VACXIN.tenVX, CHUNGNHAN.ngayTiem. Các bảng được liên kết qua khóa: NGUOITIEM liên kết CHUNGNHAN qua khóa maNT, CHUNGNHAN liên kết VACXIN qua khóa maVX. Điều kiện kết xuất dữ liệu: CHUNGNHAN.muiThu = 2.

**Đáp án đang lưu: Đúng**

---

### Câu 15 — Đúng/Sai

**ID:** `2025-chinh-thuc-II-6`

**Nguồn:** 2025: Chính thức · Câu II.6

Trong niên giám số liệu thống kê có dữ liệu từ năm 2019 đến năm 2023 về tổng vốn đăng kí đầu tư trực tiếp nước ngoài, được cấp phép phân theo địa phương (có hiệu lực đến 31/12/2023). Cần tạo cơ sở dữ liệu với các bảng sau để lưu trữ và khai thác nguồn dữ liệu này.
• KHUVUC (maKV, tenKV): lưu thông tin mã khu vực và tên khu vực; mỗi khu vực có một mã khu vực duy nhất.
• DIAPHUONG (maDP, tenDP, maKV): lưu thông tin mã địa phương, tên địa phương và mã khu vực; mỗi địa phương chỉ thuộc một khu vực và mỗi khu vực có thể có một số địa phương.
• DAUTU (maDP, nam, tongVon): lưu thông tin mã địa phương, năm và tổng vốn đăng kí đầu tư theo địa phương trong năm.
Sau khi tìm hiểu các phần mềm để quản trị cơ sở dữ liệu trên, một số bạn học sinh đưa ra các ý kiến sau:

**Ý a.**

Phần mềm bảng tính có thể lưu trữ cơ sở dữ liệu đã nêu trong một trang tính duy nhất gồm các cột: maKV, tenKV, maDP, tenDP, nam, tongVon.

**Đáp án đang lưu: Đúng**

**Ý b.**

Khi tạo bảng DAUTU trong phần mềm quản trị cơ sở dữ liệu, chọn trường maDP rồi thiết lập trường này làm khóa chính của bảng.

**Đáp án đang lưu: Sai**

**Ý c.**

Trong phần mềm quản trị cơ sở dữ liệu, mối quan hệ của 3 bảng đã cho được thiết lập dựa trên việc liên kết từ bảng KHUVUC đến bảng DIAPHUONG và liên kết từ bảng KHUVUC đến bảng DAUTU.

**Đáp án đang lưu: Sai**

**Ý d.**

Để đưa ra thông tin gồm tên khu vực, tên địa phương, năm và tổng vốn đăng kí đầu tư theo địa phương trong năm, có thể thực hiện truy vấn sau:

```sql
SELECT KHUVUC.tenKV, DIAPHUONG.tenDP, DAUTU.nam, DAUTU.tongVon
FROM KHUVUC INNER JOIN (DIAPHUONG INNER JOIN DAUTU ON DIAPHUONG.maDP = DAUTU.maDP)
ON KHUVUC.maKV = DIAPHUONG.maKV
```

**Đáp án đang lưu: Đúng**

---

### Câu 16 — Đúng/Sai

**ID:** `2026-so-gd-dt-vinh-long-ma-0501-II-02`

2026: Vĩnh Long · Mã đề 0501

Dữ liệu về quản lý vé tại một rạp chiếu phim được lưu trữ trong hệ thống cơ sở dữ liệu nhằm phục vụ cho việc bán vé, quản lý khách hàng và theo dõi tình trạng ghế ngồi. Để lưu trữ và khai thác dữ liệu, có thể xây dựng cơ sở dữ liệu quan hệ với các bảng sau:

KHACH_HANG (MaKH, HoTen, SoDienThoai): lưu thông tin mã khách hàng, họ tên và số điện thoại. VE (MaVe, MaSuat, MaKH, SoGhe, GiaVe): lưu thông tin mã vé, mã suất chiếu, mã khách hàng, số ghế và giá vé.

LICH_CHIEU (MaSuat, MaPhim, MaPhong, NgayChieu, GioBatDau): lưu thông tin mã suất chiếu, mã phim, mã phòng, ngày chiếu và giờ bắt đầu. Sau khi tìm hiểu cơ sở dữ liệu trên, một số học sinh đưa ra các nhận định sau:

**Ý a.**

Để đảm bảo một ghế không bị bán trùng trong cùng một suất chiếu, cần khai báo ràng buộc UNIQUE cho cặp (MaSuat, SoGhe).

**Đáp án đang lưu: Đúng**

**Ý b.**

Một vé (MaVe) chỉ thuộc về một khách hàng (MaKH), vì vậy mỗi khách hàng (MaKH) chỉ có một vé trong bảng VE.

**Đáp án đang lưu: Sai**

**Ý c.**

MaVe là khóa chính của bảng VE, đảm bảo mỗi vé được phân biệt duy nhất.

**Đáp án đang lưu: Đúng**

**Ý d.**

Hai suất chiếu khác nhau có thể có cùng NgayChieu và GioBatDau.

**Đáp án đang lưu: Đúng**

---

### Câu 17 — Đúng/Sai

**ID:** `2026-so-gd-dt-bac-ninh-lan-2-ma-0501-II-05`

2026: Bắc Ninh · Lần 2 · Mã đề 0501

Để phục vụ dự án “Xanh hóa đô thị”, dữ liệu về lượng rác thải tái chế tại các phường của một thành phố từ năm 2022 đến năm 2026 được quản lý bằng Cơ sở dữ liệu sau:

• PHAN_LOAI (maLoai, tenLoai): lưu thông tin mã loại rác và tên loại rác thải tái chế (ví dụ: Nhựa, Giấy, Kim loại...); mỗi loại có một mã duy nhất.

• DON_VI (maDV, tenDV, maLoai): lưu thông tin mã đơn vị thu gom, tên đơn vị và mã loại rác chính mà đơn vị đó phụ trách xử lý.

• THONG_KE (maDV, nam, khoiLuong): lưu thông tin mã đơn vị thu gom, năm thống kê và tổng khối lượng rác (tấn) đã xử lý được trong năm đó. Sau khi tìm hiểu các phần mềm để quản trị cơ sở dữ liệu trên, một số bạn học sinh đưa ra các ý kiến sau:

**Ý a.**

Sử dụng phần mềm quản trị cơ sở dữ liệu sẽ giúp quản lý dữ liệu chặt chẽ hơn phần mềm bảng tính nhờ khả năng thiết lập ràng buộc giữa các bảng thông qua khóa.

**Đáp án đang lưu: Đúng**

**Ý b.**

Để liệt kê tên từng đơn vị phụ trách loại rác “Nhựa” và khối lượng đơn vị đó đã thu gom trong năm 2025, có thể thực hiện câu truy vấn SQL như sau:```sql
SELECT DON_VI.tenDV, THONG_KE.khoiLuong
FROM PHAN_LOAI INNER JOIN (DON_VI INNER JOIN THONG_KE
ON DON_VI.maDV = THONG_KE.maDV)
ON PHAN_LOAI.maLoai = DON_VI.maLoai
WHERE PHAN_LOAI.tenLoai = 'Nhựa' AND THONG_KE.nam = 2025
```

**Đáp án đang lưu: Đúng**


**Ý c.**

Để trích xuất thông tin gồm: Tên loại rác, Tên đơn vị thu gom và Khối lượng thực hiện trong năm 2025, ta cần thực hiện liên kết giữa 3 bảng: PHAN_LOAI liên kết với DON_VI (qua maLoai) và DON_VI liên kết với THONG_KE (qua maDV).

**Đáp án đang lưu: Đúng**

**Ý d.**

Trong bảng THONG_KE, trường maDV đóng vai trò là khóa chính vì nó dùng để xác định khối lượng rác của đơn vị thu gom.

**Đáp án đang lưu: Sai**

---

### Câu 18 — Đúng/Sai

**ID:** `2026-cum-truong-thpt-chuyen-ha-tinh-ma-0501-II-06`

2026: Cụm trường THPT chuyên · Mã đề 0501

Cho cơ sở dữ liệu Quản lí điểm gồm các bảng có cấu trúc như sau:

Bảng HOCSINH(idHocSinh, hoten, lop, namBD): lưu id học sinh, họ tên, lớp, năm vào trường.

Bảng MONHOC(idMonhoc, tenmon): lưu id môn học, tên môn học.

Bảng LOAIDIEM(maLoai, hesodiem, ghichu): lưu điểm đánh giá thường xuyên (hệ số 1), điểm giữa kì (hệ số 2) và điểm cuối kì (hệ số 3).

Bảng DIEM(idHocsinh, idMonhoc, hocki, maLoai, diem): lưu id học sinh, id môn, học kì, mã của loại điểm, điểm số. Một số bạn học sinh đưa ra các ý kiến về việc khai thác cơ sở dữ liệu trên như sau:

**Ý a.**

Câu lệnh SQL để lấy ra danh sách học sinh niên khoá 2022-2025 là:

```sql
SELECT * FROM HOCSINH WHERE namBD = 2025
```

**Đáp án đang lưu: Sai**

**Ý b.**

Câu lệnh SQL để lấy ra điểm số học kì 1 của học sinh có idHocsinh bằng 1 là:

```sql
SELECT DIEM.idHocsinh = 1
FROM DIEM INNER JOIN MONHOC ON DIEM.idMonhoc = MONHOC.idMonhoc
WHERE hocki = 1
```

**Đáp án đang lưu: Sai**

**Ý c.**

Để tính điểm trung bình môn học cho từng học sinh, chỉ cần dữ liệu của bảng DIEM.

**Đáp án đang lưu: Sai**

**Ý d.**

Câu lệnh SQL để lấy ra bảng điểm của học sinh có idHocsinh bằng 1 là:

```sql
SELECT MONHOC.tenmon, DIEM.hocki, DIEM.maLoai, DIEM.diem
FROM DIEM INNER JOIN MONHOC ON DIEM.idMonhoc = MONHOC.idMonhoc
WHERE idHocsinh = 1
```

**Đáp án đang lưu: Đúng**

---

### Câu 19 — Đúng/Sai

**ID:** `2026-so-gd-dt-thai-nguyen-lan-1-ma-0501-II-02`

2026: Thái Nguyên · Lần 1 · Mã đề 0501

Một trường học xây dựng CSDL quản lý thư viện gồm các bảng: SACH (maS, tenS), LOAI (maL, tenL), MUON (maS, maSV, ngayM).

**Ý a.**

Trong bảng MUON, trường maS đóng vai trò là khóa ngoài để liên kết với bảng SACH.

**Đáp án đang lưu: Đúng**

**Ý b.**

Trường maS là khóa chính của bảng SACH dùng để phân biệt các cuốn sách khác nhau.

**Đáp án đang lưu: Đúng**

**Ý c.**

Nhóm hai trường maS và maSV là khóa chính của bảng MUON để đảm bảo mỗi sinh viên chỉ mượn được một cuốn sách.

**Đáp án đang lưu: Sai**

**Ý d.**

Để xác định các sinh viên đang mượn sách quá hạn, cần kết hợp dữ liệu từ bảng MUON với bảng SACH.

**Đáp án đang lưu: Sai**

---

### Câu 20 — Đúng/Sai

**ID:** `2026-so-gd-dt-lao-cai-ma-0501-II-01`

2026: Lào Cai · Mã đề 0501

Trong một buổi thực hành cơ sở dữ liệu, giáo viên yêu cầu học sinh thiết kế và thực hiện một hệ thống quản lý thư viện đơn giản. Hệ thống này sử dụng ba bảng dữ liệu như sau:

- SACH (MaSach, TenSach, TacGia, NamXuatBan) - Lưu thông tin mã sách, tên sách, tác giả, năm xuất bản.

- DOCGIA (MaDG, HoTen, DiaChi) - Lưu thông tin mã độc giả, họ tên, địa chỉ.

- MUONSACH (MaDG, MaSach, NgayMuon, NgayTra) - Lưu thông tin mã độc giả, mã sách, ngày mượn, ngày trả sách. Một nhóm học sinh được giao nhiệm vụ phân tích hệ thống và đưa ra các nhận định sau:

**Ý a.**

TenSach là một trường (cột) trong bảng SACH.

**Đáp án đang lưu: Đúng**

**Ý b.**

MaSach là khóa ngoài của bảng SACH và bảng MUONSACH.

**Đáp án đang lưu: Sai**

**Ý c.**

Để hiển thị danh sách gồm Họ tên độc giả, Địa chỉ của các độc giả mượn sách vào ngày 09/4/2025, học sinh sử dụng câu lệnh SQL dưới đây:

```sql
SELECT DOCGIA.HoTen, DOCGIA.DiaChi FROM DOCGIA INNER JOIN MUONSACH ON
DOCGIA.MaDG = MUONSACH.MaDG WHERE MUONSACH.NgayMuon >= #09/4/2025#;
```

**Đáp án đang lưu: Sai**

**Ý d.**

Để hiển thị thông tin các cuốn sách gồm MaSach, TenSach, NamXuatBan của tác giả “Nguyễn Nhật Ánh”, học sinh sử dụng câu lệnh SQL dưới đây:

```sql
SELECT MaSach, TenSach, NamXuatBan
FROM SACH
WHERE TacGia = "Nguyễn Nhật Ánh";
```

**Đáp án đang lưu: Đúng**

---

## THPT-5

Số câu: **20**.

### Câu 1 — Trắc nghiệm

**ID:** `2026-an-giang-I-16`

**Nguồn:** 2026: An Giang · Câu I.16

Với hệ cơ sở dữ liệu phân tán, khẳng định nào sau đây là không đúng?

**A.** Dễ dàng mở rộng, tính sẵn sàng và độ tin cậy được nâng cao.

**B.** Cơ sở dữ liệu được lưu trữ phân tán trên nhiều máy tính, có thể ở rất xa nhau về vị trí địa lý nhưng được kết nối với nhau qua mạng máy tính.

**C.** Hệ cơ sở dữ liệu phân tán cho phép người dùng truy cập dữ liệu được lưu trữ ở nhiều máy tính khác nhau trên mạng máy tính.

**D.** Hệ cơ sở dữ liệu phân tán là hệ thống có nhiều ứng dụng được cài đặt phân tán trên các máy tính khác nhau cùng truy cập một cơ sở dữ liệu.

**Đáp án đang lưu: D.** Hệ cơ sở dữ liệu phân tán là hệ thống có nhiều ứng dụng được cài đặt phân tán trên các máy tính khác nhau cùng truy cập một cơ sở dữ liệu.

---

### Câu 2 — Trắc nghiệm

**ID:** `2026-bo-gd-dt-de-chinh-thuc-ma-0526-I-21`

2026: Bộ GD&ĐT · Đề chính thức · Mã đề 0526

Người quản trị cơ sở dữ liệu cần làm công việc nào sau đây để xác định quyền truy cập đối với từng nhóm người dùng khác nhau?

**A.** Điều chỉnh cấu trúc cơ sở dữ liệu.

**B.** Tìm kiếm dữ liệu theo yêu cầu.

**C.** Phân quyền truy cập dữ liệu.

**D.** Sao lưu dự phòng dữ liệu.

**Đáp án đang lưu: C.** Phân quyền truy cập dữ liệu.

---

### Câu 3 — Trắc nghiệm

**ID:** `2026-so-gd-dt-ninh-binh-lan-3-ma-0501-I-11`

2026: Ninh Bình · Lần 3 · Mã đề 0501

Một bảng lưu thông tin học sinh gồm các thuộc tính: MaHS, TenHS, Lop, TenMon, Diem. Để tránh dư thừa dữ liệu và đảm bảo tính nhất quán, phương án nào sau đây là phù hợp nhất?

**A.** Tạo thêm cột tổng điểm để giảm số lần truy vấn.

**B.** Tách thành bảng HOCSINH và bảng DIEM liên kết bằng MaHS.

**C.** Giữ nguyên bảng để thuận tiện trong việc nhập dữ liệu.

**D.** Chỉ giữ lại các thuộc tính MaHS, TenHS và Diem trong bảng.

**Đáp án đang lưu: B.** Tách thành bảng HOCSINH và bảng DIEM liên kết bằng MaHS.

---

### Câu 4 — Đúng/Sai

**ID:** `2026-so-gd-dt-nghe-an-ma-0901-2-II-02`

2026: Nghệ An · Mã đề 0901

Dữ liệu về học sinh tham gia các câu lạc bộ trong trường năm học 2025- 2026 được thu thập nhằm phục vụ công tác quản lý và khen thưởng của Đoàn trường. Để lưu trữ và khai thác dữ liệu, hệ thống cơ sở dữ liệu được thiết kế gồm các bảng sau:

- HOCSINH (MaHS, HoTen, GioiTinh, NgaySinh): Lưu thông tin Mã học sinh, Họ tên, Giới tính, Ngày sinh.

- CLB (MaCLB, TenCLB, NgayTL): Lưu thông tin Mã câu lạc bộ, Tên câu lạc bộ, Ngày thành lập.

- THAMGIA (MaCLB, MaHS, VaiTro, NgayTG): Lưu thông tin Mã câu lạc bộ, Mã học sinh, Vai trò, Ngày tham gia của học sinh trong câu lạc bộ. Sau khi tìm hiểu cơ sở dữ liệu trên, một số học sinh có ý kiến nhận xét sau:

**Ý a.**

Thuộc tính MaCLB là khoá chính của bảng THAMGIA.

**Đáp án đang lưu: Sai**

**Ý b.**

Trường MaHS đóng vai trò là khoá ngoài của bảng HOCSINH tham chiếu đến trường MaHS của bảng THAMGIA.

**Đáp án đang lưu: Sai**

**Ý c.**

Để kết xuất được thông tin gồm: Họ tên, Tên câu lạc bộ, Vai trò ta chỉ cần liên kết hai bảng HOCSINH và THAMGIA theo khoá MaHS.

**Đáp án đang lưu: Sai**

**Ý d.**

Để đưa ra được thông tin gồm: Họ tên, Vai trò, Ngày tham gia của học sinh có Vai trò là “chủ nhiệm”, có thể thực hiện truy vấn với các thành phần sau:

- Các bảng và các trường được chọn: HOCSINH.HoTen, THAMGIA.VaiTro, THAMGIA.NgayTG.

- Các bảng được liên kết qua khoá: HOCSINH liên kết THAMGIA qua khoá MaHS.

- Điều kiện kết xuất dữ liệu: THAMGIA.VaiTro = 'chủ nhiệm'.

**Đáp án đang lưu: Đúng**

---

### Câu 5 — Đúng/Sai

**ID:** `2026-so-gd-dt-hung-yen-lan-1-ma-0501-II-01`

2026: Hưng Yên · Lần 1 · Mã đề 0501

Một trung tâm ngoại ngữ cần quản lý thông tin về việc đăng ký học của học viên và muốn thiết kế một cơ sở dữ liệu gồm 3 bảng có cấu trúc như sau:

• LOPHOC (MaLop, TenLop, PhongHoc), lưu thông tin: Mã lớp, Tên lớp, Phòng học trong đó trường MaLop là khóa chính.

• HOCVIEN (MaHV, TenHV, NgaySinh, SDT), lưu thông tin: Mã học viên, Tên học viên, Ngày sinh, Số điện thoại trong đó trường MaHV là khóa chính.

• DANGKY (MaDK, MaHV, MaLop, NgayDK), lưu thông tin: Mã đăng ký, Mã học viên, Mã lớp, Ngày đăng ký trong đó MaDK là khóa chính, MaHV là khoá ngoài tham chiếu tới bảng HOCVIEN và MaLop là khoá ngoài tham chiếu tới bảng LOPHOC. Sau khi tìm hiểu về cơ sở dữ liệu trên, một số bạn học sinh có các ý kiến như sau:

**Ý a.**

Hai học viên có thể cùng TenHV nhưng phải khác MaHV.

**Đáp án đang lưu: Đúng**

**Ý b.**

Trường MaLop cũng chính là khoá chính của bảng DANGKY.

**Đáp án đang lưu: Sai**

**Ý c.**

Nếu một lớp bị xóa khỏi bảng LOPHOC thì các bản ghi liên quan trong bảng DANGKY vẫn có thể tồn tại mà không ảnh hưởng đến tính toàn vẹn dữ liệu.

**Đáp án đang lưu: Sai**

**Ý d.**

Với thiết kế hiện tại, có thể lấy được danh sách số điện thoại của các học viên học trong một phòng học cụ thể.

**Đáp án đang lưu: Đúng**

---

### Câu 6 — Đúng/Sai

**ID:** `2026-so-gd-dt-hai-phong-lan-2-ma-0501-II-06`

2026: Hải Phòng · Lần 2 · Mã đề 0501

Trong nỗ lực hiện thực hóa chuyển đổi số an sinh xã hội, chính quyền địa phương xây dựng hệ thống quản lý việc cấp phát các gói hỗ trợ (vốn vay, bảo hiểm, vật tư...) cho người dân. Cơ sở dữ liệu được thiết lập gồm 3 bảng sau:

• CONG DAN (maDD, hoTen, ngaySinh, gioiTinh, diaChi): Lưu thông tin mã định danh, họ tên, ngày sinh, giới tính và địa chỉ của mỗi công dân.

• GOI HO TRO (maGoi, tenGoi, giaTri): Lưu danh mục các gói hỗ trợ và giá trị hiện hành.

• CAP PHAT (maDD, maGoi, ngayCap): Lưu lịch sử các ngày cấp người dân đã nhận các gói hỗ trợ. Trong giai đoạn xây dựng và chuẩn hóa dữ liệu, nhóm phụ trách kỹ thuật đưa ra các ý kiến sau:

**Ý a.**

Việc sử dụng trường maDD làm khóa chính cho bảng CONG DAN giúp hệ thống liên thông dữ liệu dễ dàng với các cơ sở dữ liệu quốc gia về dân cư mà không sợ bị trùng lặp.

**Đáp án đang lưu: Đúng**

**Ý b.**

Để tối ưu dung lượng lưu trữ, trong bảng CAP PHAT chỉ nên lưu trường maDD và maGoi làm các khóa ngoài, không cần thiết phải lưu thêm trường hoTen hay tenGoi.

**Đáp án đang lưu: Đúng**

**Ý c.**

Trong bảng CAP PHAT, nếu chỉ thiết lập một mình trường maDD làm khóa chính thì hệ thống vẫn cho phép một người dân có thể nhận được nhiều gói hỗ trợ khác nhau tại các thời điểm khác nhau.

**Đáp án đang lưu: Sai**

**Ý d.**

Để đưa ra thông tin gồm họ tên công dân, tên gói hỗ trợ và giá trị gói mà người đó đã nhận, có thể thực hiện truy vấn sau:

```sql
SELECT CONG DAN.hoTen, GOI HO TRO.tenGoi, GOI HO TRO.giaTri
FROM (CONG DAN INNER JOIN CAP PHAT ON CONG DAN.maDD = CAP PHAT.maDD)
INNER JOIN GOI HO TRO ON CONG DAN.maDD = GOI HO TRO.maGoi
```

**Đáp án đang lưu: Sai**

---

### Câu 7 — Đúng/Sai

**ID:** `2026-truong-thpt-le-trong-tan-tp-ho-chi-minh-II-01`

2026: Trường THPT Lê Trọng Tấn

Một thư viện quản lý việc mượn sách bằng cơ sở dữ liệu quan hệ với 3 bảng:

• SACH (MaSach, TenSach, TacGia, NamXB)

• DOCGIA (MaDG, HoTen, NgaySinh)

• MUON (MaSach, MaDG, NgayMuon, NgayTra)

**Ý a.**

Một cuốn sách có thể được mượn bởi nhiều độc giả (tại các thời điểm khác nhau) và một độc giả có thể mượn nhiều cuốn sách.

**Đáp án đang lưu: Đúng**

**Ý b.**

Bảng MUON có khóa chính là sự kết hợp của MaSach, MaDG và NgayMuon.

**Đáp án đang lưu: Đúng**

**Ý c.**

Trường MaSach trong bảng SACH đóng vai trò là khóa chính.

**Đáp án đang lưu: Đúng**

**Ý d.**

Câu lệnh SQL sau đây dùng để lấy tên các cuốn sách mà độc giả có mã 'DG01' đã mượn:

```sql
SELECT TenSach
FROM SACH
INNER JOIN MUON ON SACH.MaSach = MUON.MaSach
WHERE MaDG = 'DG01'
```

**Đáp án đang lưu: Đúng**

---

### Câu 8 — Đúng/Sai

**ID:** `2026-so-gd-dt-da-nang-ma-0501-II-02`

2026: Đà Nẵng · Mã đề 0501

Dữ liệu về quản lý suất chiếu tại một rạp chiếu phim được lưu trữ trong hệ thống cơ sở dữ liệu. Nguồn dữ liệu này phục vụ cho việc theo dõi lịch chiếu, quản lý phòng chiếu và thông tin phim. Để lưu trữ và khai thác dữ liệu, có thể tạo cơ sở dữ liệu quan hệ với các bảng sau:

• PHIM (MaPhim, TenPhim, ThoiLuong, DaoDien): lưu thông tin mã phim, tên phim, thời lượng và đạo diễn.

• PHONG_CHIEU (MaPhong, TenPhong, SucChua): lưu thông tin mã phòng, tên phòng và sức chứa.

• LICH_CHIEU (MaSuat, MaPhim, MaPhong, NgayChieu, GioBatDau): lưu thông tin mã suất chiếu, mã phim, mã phòng, ngày chiếu và giờ bắt đầu. Sau khi tìm hiểu cơ sở dữ liệu quan hệ trên, một số bạn học sinh đưa ra các ý kiến sau:

**Ý a.**

MaSuat là khóa chính của bảng LICH_CHIEU, đảm bảo mỗi suất chiếu là định danh duy nhất.

**Đáp án đang lưu: Đúng**

**Ý b.**

Giả sử toàn bộ dữ liệu của hệ thống chỉ được lưu tập trung trên một máy chủ duy nhất, không phân bố dữ liệu sang máy chủ khác. Hệ thống đó vẫn được gọi là cơ sở dữ liệu phân tán.

**Đáp án đang lưu: Sai**


**Ý c.**

Để xác định số suất chiếu của mỗi phòng trong một ngày cụ thể, phải sử dụng dữ liệu từ 3 bảng trên.

**Đáp án đang lưu: Sai**

**Ý d.**

Để kiểm tra một phòng chiếu có hai suất chiếu bắt đầu cùng thời điểm hay không, chỉ cần xét các bản ghi trong bảng LICH_CHIEU có cùng MaPhong, NgayChieu và GioBatDau.

**Đáp án đang lưu: Đúng**

---

### Câu 9 — Đúng/Sai

**ID:** `2026-so-gd-dt-son-la-lan-3-ma-0501-II-02`

2026: Sơn La · Lần 3 · Mã đề 0501

Một trường học xây dựng hệ thống quản lý học sinh bằng cơ sở dữ liệu để phục vụ việc lưu trữ thông tin, theo dõi kết quả học tập và quản lý lớp học. Cụ thể:

• Mỗi học sinh có các thông tin: mã học sinh, họ tên, ngày sinh, địa chỉ.

• Mỗi lớp học có các thông tin: mã lớp, tên lớp, giáo viên chủ nhiệm.

• Mỗi học sinh chỉ thuộc một lớp, nhưng mỗi lớp có thể có nhiều học sinh. Trong quá trình thiết kế cơ sở dữ liệu, nhóm học sinh đưa ra các nhận định sau:

**Ý a.**

Mỗi học sinh cần có mã học sinh duy nhất để phân biệt với các học sinh khác.

**Đáp án đang lưu: Đúng**

**Ý b.**

Việc lưu lặp lại thông tin lớp học trong bảng học sinh không gây ảnh hưởng gì đến tính toàn vẹn dữ liệu.

**Đáp án đang lưu: Sai**

**Ý c.**

Quan hệ giữa lớp học và học sinh là quan hệ một – nhiều.

**Đáp án đang lưu: Đúng**

**Ý d.**

Nếu không khai báo khóa ngoại và cũng không có cơ chế kiểm tra thay thế, hệ thống vẫn tự động ngăn mọi trường hợp gán học sinh vào mã lớp không tồn tại.

**Đáp án đang lưu: Sai**

---

### Câu 10 — Đúng/Sai

**ID:** `2026-so-gd-dt-gia-lai-ma-0501-II-06`

2026: Gia Lai · Mã đề 0501

Một cửa hàng kinh doanh thiết bị điện tử quản lý dữ liệu bằng cơ sở dữ liệu quan hệ gồm các bảng sau: • MATHANG (maMH, tenMH, donGia, maLoai): lưu thông tin mã hàng hóa, tên hàng hóa, đơn giá, mã loại của mặt hàng.

• LOAIHANG (maLoai, tenLoai): lưu thông tin mã loại và tên loại hàng (như Laptop, Điện thoại, Phụ kiện).

• CHITIET_HOADON (maHD, maMH, soLuong, donGiaBan): lưu chi tiết các mặt hàng trong từng hóa đơn. Biết rằng mỗi mặt hàng thuộc về một loại hàng duy nhất và một loại hàng có thể chứa nhiều mặt hàng. Dưới đây là các ý kiến trao đổi của nhóm kỹ thuật:

**Ý a.**

Trong bảng MATHANG, mỗi hàng đại diện cho một mặt hàng cụ thể và được gọi là một bản ghi (record).

**Đáp án đang lưu: Đúng**

**Ý b.**

Trường maLoai trong bảng MATHANG đóng vai trò là khóa ngoài để thiết lập mối liên kết với bảng LOAIHANG.

**Đáp án đang lưu: Đúng**

**Ý c.**

Khi cần thay đổi tên của một loại hàng (ví dụ từ “Phụ kiện” thành “Linh kiện”), ta chỉ cần cập nhật duy nhất một bản ghi tại bảng LOAIHANG mà không cần sửa đổi thông tin ở bảng MATHANG.

**Đáp án đang lưu: Đúng**

**Ý d.**

Câu lệnh SQL dưới đây được dùng để thống kê tổng số lượng bán ra của mặt hàng có mã 'MH01':

```sql
SELECT SUM(SoLuong)
FROM MATHANG
WHERE MaMH = 'MH01';
```

**Đáp án đang lưu: Sai**

---

### Câu 11 — Đúng/Sai

**ID:** `2026-so-gd-dt-ha-tinh-lan-2-ma-0901-II-02`

2026: Hà Tĩnh · Lần 2 · Mã đề 0901

Để quản lí việc tổ chức các giải thể thao của trường, người ta xây dựng một phần mềm với cơ sở dữ liệu quan hệ gồm 4 bảng có cấu trúc như sau:

• DOI (madoi, tendoi, lop, giaovienpt): lưu thông tin mã đội, tên đội, lớp và giáo viên phụ trách.

• VANDONGVIEN (mavdv, tenvdv, madoi, namsinh): lưu thông tin mã vận động viên, tên vận động viên, mã đội và năm sinh.

• GIAIDAU (magiai, tengiai, namtochuc): lưu thông tin mã giải đấu, tên giải đấu và năm tổ chức.

• THAMGIA (stt, mavdv, magiai, noidung, ketqua): lưu thông tin vận động viên tham gia các nội dung thi đấu trong từng giải và kết quả đạt được. Toàn bộ cơ sở dữ liệu của phần mềm được lưu trữ trên một máy chủ duy nhất. Sau khi tìm hiểu dữ liệu của phần mềm, các học sinh đưa ra các nhận xét sau:

**Ý a.**

Cơ sở dữ liệu trên là hệ cơ sở dữ liệu tập trung.

**Đáp án đang lưu: Đúng**

**Ý b.**

Bảng VANDONGVIEN và bảng DOI có mối liên kết thông qua trường madoi.

**Đáp án đang lưu: Đúng**

**Ý c.**

Khi thêm một bản ghi vào bảng THAMGIA không cần kiểm tra giá trị mavdv có tồn tại trong bảng VANDONGVIEN hay không.

**Đáp án đang lưu: Sai**

**Ý d.**

Để truy xuất được thông tin gồm tên đội, tên vận động viên và tên giải đấu mà vận động viên tham gia trong năm 2026, có thể thực hiện truy vấn với các thành phần sau: • Các bảng và trường được chọn: DOI.tendoi, VANDONGVIEN.tenvdv, GIAIDAU.tengiai.

Các bảng được liên kết qua khóa:

- VANDONGVIEN liên kết DOI qua madoi.

- VANDONGVIEN liên kết THAMGIA qua mavdv.

- THAMGIA liên kết GIAIDAU qua magiai.

• Điều kiện: GIAIDAU.namtochuc = 2026.

**Đáp án đang lưu: Đúng**

---

### Câu 12 — Đúng/Sai

**ID:** `2026-cum-cac-truong-phia-bac-lao-cai-ma-0501-II-01`

2026: Cụm các trường phía Bắc · Mã đề 0501

Cho CSDL quản lí thư viện gồm 3 bảng:

SACH (MaSach, TenSach, TacGia, SoLuong)

DOC_GIA (MaDG, HoTen, LoaiThe)

MUON_TRA (MaMuon, MaDG, MaSach, NgayMuon, TrangThai) Đánh giá tính Đúng/Sai của các nhận định sau:

**Ý a.**

Giả sử MUON_TRA.MaSach là khóa ngoại tham chiếu SACH.MaSach và được đặt chế độ chặn xóa bản ghi đang được tham chiếu. Khi mã sách còn tồn tại trong MUON_TRA, hệ quản trị sẽ từ chối xóa trực tiếp sách đó khỏi SACH.

**Đáp án đang lưu: Đúng**


**Ý b.**

Trong bảng MUON_TRA, trường MaMuon là khóa chính, còn MaDG và MaSach là khóa ngoài.

**Đáp án đang lưu: Đúng**

**Ý c.**

Để lọc danh sách các cuốn sách “chưa được mượn lần nào”, chúng ta sử dụng câu lệnh SQL sau:

```sql
SELECT SACH.MaSach, SACH.TenSach
FROM SACH INNER JOIN MUON_TRA ON SACH.MaSach = MUON_TRA.MaSach
WHERE MUON_TRA.MaMuon IS NULL;
```

**Đáp án đang lưu: Sai**

**Ý d.**

Để đếm số sách một độc giả đang mượn, ta chỉ cần dùng lệnh SELECT với hàm

SUM(SoLuong) trực tiếp trên bảng SACH.

**Đáp án đang lưu: Sai**

---

### Câu 13 — Đúng/Sai

**ID:** `2026-cum-cac-truong-thpt-chuyen-phu-tho-ma-0501-II-05`

2026: Cụm các trường THPT chuyên · Mã đề 0501

Để quản lí việc bán hàng cho một cửa hàng tạp hoá ST ở thị trấn AB, người ta xây dựng một phần mềm với cơ sở dữ liệu gồm nhiều bảng, trong đó có 3 bảng có cấu trúc như sau:

- Bảng KHACHHANG gồm MAKH, TEN, DIACHI, SDTHOAI (mã khách hàng, tên khách hàng, địa chỉ, số điện thoại).

- Bảng MATHANG gồm MAMH, TENMH, DVTINH, DONGIA (mã mặt hàng, tên mặt hàng, đơn vị tính, đơn giá).

- Bảng HOADON gồm MAHD, MAKH, MAMH, SOLUONG, NGAYMUA (mã hóa đơn, mã khách hàng, mã hàng hóa, số lượng, đơn giá). Sau khi tìm hiểu dữ liệu của phần mềm, các bạn học sinh đã đưa ra các nhận xét sau đây:

**Ý a.**

Nên sử dụng hệ cơ sở dữ liệu phân tán để xây dựng cơ sở dữ liệu trên.

**Đáp án đang lưu: Sai**

**Ý b.**

Trường DONGIA thường có kiểu dữ liệu là Short Text.

**Đáp án đang lưu: Sai**

**Ý c.**

Để thực hiện truy vấn thông tin những khách mua hàng vào ngày 01/01/2024, người ta sử dụng câu lệnh sau trong SQL.

```sql
SELECT [KHACH HANG].MaKH, [KHACH HANG].Hoten, [KHACH HANG].Diachi, [KHACH HANG].SDT, [HOA DON].NgayGH
FROM [KHACH HANG] ON [HOA DON] INNER JOIN [KHACH HANG].MaKH = [HOA DON].MaKH
WHERE ((([HOA DON].NgayGH)=#1/1/2024#));
```

**Đáp án đang lưu: Sai**

**Ý d.**

Nên chọn trường MAKH là khoá chính của bảng KHACHHANG.

**Đáp án đang lưu: Đúng**

---

### Câu 14 — Đúng/Sai

**ID:** `2026-so-gd-dt-ca-mau-lan-1-II-05`

2026: Cà Mau · Lần 1

Một trường học xây dựng cơ sở dữ liệu để quản lý kết quả học tập của học sinh gồm hai bảng có cấu trúc như sau:

- HOCSINH (MaHS, HoTen, NgaySinh, GioiTinh) lưu thông tin: mã học sinh, họ tên học sinh, ngày sinh, giới tính học sinh.

- KETQUA (MaKQ, MaHS, MonHoc, DiemThi) lưu thông tin: mã kết quả, mã học sinh, môn học và điểm thi của học sinh. Một nhóm học sinh thảo luận về việc sử dụng và khai thác dữ liệu, dưới đây là các ý kiến được đưa ra:

**Ý a.**

Để lập một báo cáo hiển thị “Điểm thi môn Tin học” kèm theo “Ngày sinh” của từng học sinh tương ứng, chúng ta chỉ cần thực hiện truy vấn dữ liệu trên bảng KETQUA là đủ.

**Đáp án đang lưu: Sai**

**Ý b.**

Lệnh

```sql
SELECT HoTen
FROM HOCSINH;
```

dùng để trích xuất danh sách họ tên học sinh.

**Đáp án đang lưu: Đúng**

**Ý c.**

Từ khóa ORDER BY dùng để thiết lập các điều kiện lọc bản ghi trong SQL.

**Đáp án đang lưu: Sai**

**Ý d.**

Để liệt kê danh sách các học sinh có điểm thi môn 'Tin học' đạt từ 9.0 trở lên, câu lệnh hợp lệ là:

```sql
SELECT * FROM KETQUA WHERE MonHoc = 'Tin học' AND DiemThi >= 9.0;
```

**Đáp án đang lưu: Đúng**

---

### Câu 15 — Đúng/Sai

**ID:** `2025-chinh-thuc-II-2`

**Nguồn:** 2025: Chính thức · Câu II.2

Dữ liệu về dân số nước ta từ năm 2019 đến năm 2023 có trong niên giám số liệu thống kê của Tổng cục thống kê. Việc quản lí dữ liệu này có ý nghĩa quan trọng trong hoạch định một số chính sách quốc gia. Để lưu trữ và khai thác dữ liệu về dân số hàng năm theo từng khu vực, có thể tạo cơ sở dữ liệu với các bảng sau:
• KHUVUC (maKV, tenKV): lưu thông tin mã khu vực và tên khu vực; mỗi khu vực có một mã khu vực duy nhất.
• TINH (maTinh, maKV, tenTinh): lưu thông tin mã tỉnh, mã khu vực và tên tỉnh; mỗi tỉnh chỉ thuộc về một khu vực và mỗi khu vực có thể có nhiều tỉnh.
• DANSO (maTinh, nam, danSoTB) lưu thông tin: mã tỉnh, năm và dân số trung bình của năm.
Sau khi tìm hiểu cơ sở dữ liệu trên, một số học sinh đưa ra các ý kiến sau:

**Ý a.**

Trường maKV là khóa ngoài của bảng KHUVUC.

**Đáp án đang lưu: Sai**

**Ý b.**

Nhóm hai trường maTinh và nam là khóa chính của bảng DANSO.

**Đáp án đang lưu: Đúng**

**Ý c.**

Chỉ cần liên kết hai bảng TINH và DANSO theo khóa maTinh là có thể kết xuất được thông tin đầy đủ gồm: tên tỉnh, tên khu vực, năm và dân số trung bình của năm.

**Đáp án đang lưu: Sai**

**Ý d.**

Để đưa ra được thông tin gồm tên tỉnh, năm và dân số trung bình của năm 2020, có thể thực hiện câu truy vấn với các thành phần sau:

• Các bảng và trường được chọn: TINH.tenTinh, DANSO.nam, DANSO.danSoTB.
• Các bảng được liên kết qua khóa: TINH liên kết DANSO qua khóa maTinh.
• Điều kiện kết xuất dữ liệu: DANSO.nam = 2020.

**Đáp án đang lưu: Đúng**

---

### Câu 16 — Đúng/Sai

**ID:** `2026-so-gd-dt-dong-nai-lan-1-ma-0501-II-02`

2026: Đồng Nai · Lần 1 · Mã đề 0501

Để hỗ trợ việc quản lý bán hàng tại một cửa hàng, người ta xây dựng một phần mềm với cơ sở dữ liệu quan hệ gồm các bảng sau:

• KHACHHANG (MaKH, HoTen, DiaChi, SoDienThoai): lưu thông tin mã khách hàng, họ tên, địa chỉ, số điện thoại; mỗi khách hàng có một mã duy nhất.

• DONHANG (MaHD, MaKH, NgayDatHang, TongTien): lưu thông tin mã hóa đơn, mã khách hàng, ngày đặt hàng, tổng tiền thanh toán. Sau khi tìm hiểu cơ sở dữ liệu trên, một số bạn học sinh đưa ra các nhận xét sau:

**Ý a.**

Để đảm bảo tính toàn vẹn dữ liệu, cần thiết lập MaKH trong bảng DONHANG là khóa ngoại liên kết với bảng KHACHHANG.

**Đáp án đang lưu: Đúng**

**Ý b.**

Trong bảng DONHANG, mỗi khách hàng (MaKH) chỉ xuất hiện đúng một lần.

**Đáp án đang lưu: Sai**

**Ý c.**

Để tìm họ tên tất cả khách hàng đã mua hàng, người ta chỉ cần sử dụng duy nhất bảng KHACHHANG.

**Đáp án đang lưu: Sai**

**Ý d.**

MaKH là khóa chính trong bảng KHACHHANG.

**Đáp án đang lưu: Đúng**

---

### Câu 17 — Đúng/Sai

**ID:** `2026-so-gd-dt-bac-ninh-lan-2-ma-0501-II-02`

2026: Bắc Ninh · Lần 2 · Mã đề 0501

Dữ liệu về hoạt động cho thuê căn hộ tại một tòa nhà được lưu trữ trong Cơ sở dữ liệu “QuanLyChoThue” gồm 3 bảng sau:

• CANHO (maCH, loaiPhong, giaThue): lưu thông tin mã căn hộ, loại phòng (Studio, 1PN, 2PN...) và giá thuê hàng tháng.

• KHACHTHUE (maKT, hoTen, soDT): lưu thông tin mã khách thuê, họ tên và số điện thoại liên lạc.

• HOPDONG (maHD, maCH, maKT, ngayKy): lưu thông tin mã hợp đồng, mã căn hộ, mã khách thuê và ngày ký kết hợp đồng (định dạng Năm-Tháng-Ngày). Sau khi tìm hiểu cơ sở dữ liệu trên, một số học sinh đưa ra các ý kiến sau:

**Ý a.**

Để lập danh sách gồm hoTen (khách thuê), maCH, ngayKy của tất cả các hợp đồng ký trong tháng 04/2026, có thể thực hiện truy vấn như sau:

- Các bảng được chọn: KHACHTHUE, HOPDONG.

- Liên kết: KHACHTHUE nối với HOPDONG qua trường maKT.

- Điều kiện lọc: HOPDONG.ngayKy nằm trong khoảng từ '2026-04-01' đến '2026-04-30'.

**Đáp án đang lưu: Đúng**

**Ý b.**

Để biết một khách thuê đang ở loại phòng nào và giá bao nhiêu, ta chỉ cần kết xuất dữ liệu từ hai bảng KHACHTHUE và CANHO.

**Đáp án đang lưu: Sai**

**Ý c.**

Trong bảng CANHO, trường loaiPhong nên được chọn làm khóa chính vì khách hàng thường tìm kiếm căn hộ theo loại phòng.

**Đáp án đang lưu: Sai**

**Ý d.**

Trường maCH và maKT trong bảng HOPDONG là các khóa ngoài dùng để liên kết với bảng CANHO và KHACHTHUE.

**Đáp án đang lưu: Đúng**

---

### Câu 18 — Đúng/Sai

**ID:** `2026-cum-truong-thpt-theo-tieu-de-vndoc-thpt-chuyen-phan-boi-chau-nghe-an-ma-0501-II-02`

2026: Cụm trường THPT (theo tiêu đề vndoc- THPT chuyên Phan Bội Châu · Mã đề 0501

Để quản lý việc mượn – trả sách trong thư viện, một nhóm học sinh xây dựng một cơ sở dữ liệu gồm 3 bảng sau:

• DOCGIA (MaDG, HoTen, DiaChi): lưu thông tin mã độc giả, họ tên và địa chỉ.

• SACH (MaSach, TenSach): lưu thông tin mã sách và tên sách.

• MUONTRA (SoPhieu, MaDG, MaSach, NgayMuon): lưu thông tin số phiếu, mã độc giả, mã sách và ngày mượn. Một số bạn học sinh nêu các ý kiến về cơ sở dữ liệu trên như sau:

**Ý a.**

Khóa ngoại của bảng SACH là MaSach.

**Đáp án đang lưu: Sai**

**Ý b.**

Để đưa ra danh sách các lượt mượn sách có mã sách là 'S01', có thể dùng câu lệnh SQL sau:

```sql
SELECT * FROM MUONTRA WHERE MaSach = 'S01';
```

**Đáp án đang lưu: Đúng**

**Ý c.**

MaDG là một trường của bảng MUONTRA.

**Đáp án đang lưu: Đúng**

**Ý d.**

Hai trường SoPhieu và MaSach tạo thành khóa chính của bảng MUONTRA.

**Đáp án đang lưu: Sai**

---

### Câu 19 — Đúng/Sai

**ID:** `2026-so-gd-dt-thai-nguyen-lan-1-ma-0501-II-06`

2026: Thái Nguyên · Lần 1 · Mã đề 0501

Để quản lý lương nhân viên, một công ty thiết kế CSDL gồm các bảng:

PHONG (maP, tenP), NHANVIEN (maNV, hoTen, maP), LUONG (maNV, thang, soTien).

**Ý a.**

Phần mềm bảng tính (Excel) có thể lưu trữ dữ liệu này nhưng kém linh hoạt hơn CSDL khi cần liên kết phức tạp.

**Đáp án đang lưu: Đúng**

**Ý b.**

Trong bảng NHANVIEN, trường maP nên được thiết lập làm khóa chính để định danh duy nhất mỗi người.

**Đáp án đang lưu: Sai**

**Ý c.**

Mối quan hệ giữa bảng PHONG và NHANVIEN được thiết lập thông qua trường liên kết chung mã phòng (maP).

**Đáp án đang lưu: Đúng**

**Ý d.**

Giả sử trường thang trong LUONG lưu cả năm và tháng theo dạng YYYY-MM. Để tính tổng lương tháng 1/2026 của tất cả nhân viên, chỉ cần lọc các bản ghi có thang = '2026-01' và cộng soTien trong bảng LUONG, không cần liên kết bảng.

**Đáp án đang lưu: Đúng**

---

### Câu 20 — Đúng/Sai

**ID:** `2026-so-gd-dt-lao-cai-ma-0501-II-06`

2026: Lào Cai · Mã đề 0501

Để hỗ trợ việc quản lí thông tin bán hàng tại một cửa hàng, người ta xây dựng một phần mềm quản lí với các cơ sở dữ liệu quan hệ gồm 3 bảng có cấu trúc như sau:

- KHACH_HANG (MAKH, TENKH, SDT, DIACHI) quản lí thông tin khách hàng gồm Mã khách hàng, Tên khách hàng, Số điện thoại, Địa chỉ.

- MAT_HANG (MAMH, TENMH, DONGIA) quản lí các mặt hàng gồm Mã mặt hàng, Tên mặt hàng, Đơn giá.

- DON_HANG (SODON, MAKH, MAMH, SOLUONG, NGAYGH) quản lí các đơn hàng gồm Số hóa đơn, Mã khách hàng, Mã mặt hàng, Số lượng, Ngày giao hàng. Sau khi tìm hiểu, một bạn học sinh đã đưa ra các nhận xét sau đây:

**Ý a.**

Mối quan hệ giữa hai bảng KHACH_HANG và DON_HANG được thiết lập thông qua trường MAKH.

**Đáp án đang lưu: Đúng**

**Ý b.**

Nếu bảng DON_HANG được lưu trên một bảng tính Excel thì có thể sử dụng hàm COUNTIF để thống kê số lần mua hàng của một mã khách hàng.

**Đáp án đang lưu: Đúng**

**Ý c.**

Trong bảng KHACH_HANG, chọn kiểu dữ liệu cho trường Tên khách hàng (TenKH) là kiểu dữ liệu số.

**Đáp án đang lưu: Sai**

**Ý d.**

Để hiển thị đầy đủ thông tin mua hàng của các khách hàng có ngày giao hàng là 01/04/2025 thì chỉ cần kết nối 2 bảng KHACH_HANG và MAT_HANG.

**Đáp án đang lưu: Sai**

---

## THPT-6

Số câu: **2**.

### Câu 1 — Trắc nghiệm

**ID:** `2026-so-gd-dt-quang-tri-ma-0501-I-05`

2026: Quảng Trị · Mã đề 0501

Ràng buộc khóa ngoài (Foreign Key) trong cơ sở dữ liệu quan hệ yêu cầu điều gì sau đây đối với quá trình nhập dữ liệu?

**A.** Giá trị của khóa ngoài phải tồn tại trong cột khóa chính của bảng được tham chiếu.

**B.** Khóa ngoài của bảng này không được phép trùng với khóa chính của bảng khác.

**C.** Khóa ngoài có thể tham chiếu đến bất kỳ cột nào trong bảng khác.

**D.** Giá trị của khóa ngoài không được phép trùng lặp trong cùng một bảng.

**Đáp án đang lưu: A.** Giá trị của khóa ngoài phải tồn tại trong cột khóa chính của bảng được tham chiếu.

---

### Câu 2 — Trắc nghiệm

**ID:** `2026-chinh-thuc-I-21`

**Nguồn:** 2026: Chính thức · Câu I.21

Người quản trị cơ sở dữ liệu cần thực hiện được công việc nào sau đây?

**A.** Phát triển phần mềm ứng dụng cơ sở dữ liệu.

**B.** Đảm bảo an toàn và bảo mật mạng máy tính.

**C.** Cài đặt, cập nhật hệ quản trị cơ sở dữ liệu.

**D.** Kiểm thử và đảm bảo chất lượng phần mềm.

**Đáp án đang lưu: C.** Cài đặt, cập nhật hệ quản trị cơ sở dữ liệu.

---
