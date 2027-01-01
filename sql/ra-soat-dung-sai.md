# Rà soát câu Đúng/Sai của quiz SQL

Đã đọc 81 câu Đúng/Sai, tổng cộng 316 ý trong THPT-1 đến THPT-5. THPT-# tái sử dụng câu nên không đếm trùng. Đánh giá dựa trên nội dung hiện có trong dự án, không xác nhận đây là đáp án chính thức của nguồn đề.

Đã xử lý đầy đủ 18 ý thuộc 17 câu: làm rõ nội dung/giả thiết và đồng bộ dữ liệu quiz, Markdown, HTML. Hai ý đổi từ Sai sang Đúng: THPT-2 câu 8a (5 trường) và THPT-3 câu 10d (điều kiện lọc đầy đủ). Hai ý d đã sửa trước đó ở THPT-2 (tuyển sinh và hiệu thuốc) không tính vào danh sách này.

Số câu dưới đây là số trong bộ dữ liệu/bản xuất. Vị trí hiển thị lúc làm bài có thể thay đổi; ID là cố định.

## THPT-1 · Câu 7 · Ý d — Thiếu giả thiết về hành động xóa

ID: `2026-so-gd-dt-ninh-binh-lan-3-ma-0501-II-06`

Đáp án trước sửa: **Sai**.

> Người dùng có thể xoá bản ghi trong KHACHHANG ngay cả khi dữ liệu đó đang được tham chiếu trong bảng HOADON.

Khẳng định người dùng không thể xóa khách hàng đang được hóa đơn tham chiếu chỉ đúng khi khóa ngoại chặn xóa. ON DELETE CASCADE hoặc SET NULL có thể cho phép xóa hợp lệ.

Đề xuất khi rà soát: Nêu rõ khóa ngoại dùng ON DELETE NO ACTION hoặc RESTRICT, rồi giữ đáp án Sai.

**Đã sửa — đáp án hiện tại: Sai.**

> Giả sử HOADON.MaKH là khóa ngoại tham chiếu KHACHHANG.MaKH và được đặt chế độ chặn xóa bản ghi đang được tham chiếu. Người dùng vẫn có thể xóa trực tiếp khách hàng đang có hóa đơn mà không cần xử lý các hóa đơn liên quan.

## THPT-1 · Câu 12 · Ý a — Mô tả thao tác chưa đủ để kết luận

ID: `2026-so-gd-dt-thai-nguyen-lan-2-ma-0501-II-02`

Đáp án trước sửa: **Sai**.

> Câu lệnh INNER JOIN giữa bảng DOCGIA và MUON_TRA sẽ giúp thống kê rất chính xác tổng số sách đã mượn của toàn bộ các học sinh.

INNER JOIN có thể được dùng cùng phép đếm để thống kê lượt mượn. Ý này không đưa truy vấn cụ thể, không nói đếm lượt mượn hay sách khác nhau, nên đáp án Sai chưa có cơ sở rõ ràng.

Đề xuất khi rà soát: Viết một truy vấn hoặc mô tả kết quả đếm cụ thể; xác định đang đếm lượt mượn hay số mã sách khác nhau.

**Đã sửa — đáp án hiện tại: Sai.**

> Câu lệnh sau trả về một số duy nhất là tổng số lượt mượn sách đã được lưu trong MUON_TRA:
> 
> SELECT MaDG, MaS
> FROM MUON_TRA;

## THPT-1 · Câu 12 · Ý d — Khẳng định tuyệt đối

ID: `2026-so-gd-dt-thai-nguyen-lan-2-ma-0501-II-02`

Đáp án trước sửa: **Đúng**.

> Thao tác xóa trực tiếp một độc giả khỏi bảng DOCGIA sẽ luôn bị hệ thống từ chối nếu người này vẫn còn dữ liệu trong bảng MUON_TRA.

Từ “luôn” không đúng với mọi cách khai báo khóa ngoại: CASCADE cho phép xóa độc giả và các lượt mượn liên quan.

Đề xuất khi rà soát: Thêm điều kiện khóa ngoại chặn xóa và không bật xóa dây chuyền; giữ Đúng cho trường hợp đó.

**Đã sửa — đáp án hiện tại: Đúng.**

> Giả sử MUON_TRA.MaDG là khóa ngoại tham chiếu DOCGIA.MaDG và được đặt chế độ chặn xóa bản ghi đang được tham chiếu. Khi một độc giả vẫn còn lượt mượn trong MUON_TRA, hệ quản trị sẽ từ chối thao tác xóa trực tiếp độc giả đó khỏi DOCGIA.

## THPT-2 · Câu 8 · Ý a — Thiếu dữ liệu để chấm

ID: `2026-so-gd-dt-lam-dong-ma-0501-II-02`

Đáp án trước sửa: **Sai**.

> Bảng MUONTRA có 5 bản ghi.

Đề chỉ cho cấu trúc MUONTRA gồm 5 trường, không cho các hàng dữ liệu. Không thể suy ra có hay không có đúng 5 bản ghi.

Đề xuất khi rà soát: Đổi thành “Bảng MUONTRA có 5 trường” và chấm Đúng, hoặc cung cấp dữ liệu bảng trước khi hỏi số bản ghi.

**Đã sửa — đáp án hiện tại: Đúng.**

> Theo cấu trúc đã cho, bảng MUONTRA có 5 trường: MaMuon, MaDG, MaSach, NgayMuon và NgayTra.

## THPT-2 · Câu 13 · Ý a — Thiếu giả thiết về giá lịch sử

ID: `2026-so-gd-dt-hung-yen-lan-2-ma-0501-II-06`

Đáp án trước sửa: **Đúng**.

> Trường soTien trong bảng GIAODICH vi phạm tính dư thừa dữ liệu.

soTien là tổng tiền giao dịch; giaBan nằm ở danh mục mặt hàng. Giá hiện tại có thể khác giá tại thời điểm mua. Đề không nêu quy tắc tính tổng, giảm giá hoặc tính bất biến của giá nên chưa đủ để khẳng định soTien là dữ liệu dư thừa.

Đề xuất khi rà soát: Bổ sung giả thiết giá bán không đổi và soTien luôn bằng tổng soLuong × giaBan; hoặc hỏi về vai trò lưu tổng tiền tại thời điểm giao dịch.

**Đã sửa — đáp án hiện tại: Đúng.**

> Giả sử giá bán của mỗi mặt hàng không thay đổi theo thời gian, không có giảm giá hay phụ phí, và soTien luôn bằng tổng số lượng nhân giá bán của các mặt hàng trong giao dịch. Khi đó, soTien trong GIAODICH là dữ liệu có thể tính lại từ BANHANG và MATHANG, nên việc lưu thêm trường này tạo dữ liệu dư thừa.

## THPT-2 · Câu 15 · Ý b — Nhầm điều kiện cần và điều kiện đủ

ID: `2026-an-giang-II-6`

Đáp án trước sửa: **Sai**.

> Để xác định học sinh thuộc câu lạc bộ nào, cần sử dụng hai bảng HOCSINH và CAULACBO trong truy vấn.

Hai bảng HOCSINH và CAULACBO đều cần cho truy vấn họ tên và tên CLB, nhưng chưa đủ: phải khai thác thêm THAMGIA. Câu hiện tại chỉ nói “cần sử dụng hai bảng”, không nói “chỉ cần”.

Đề xuất khi rà soát: Thêm “chỉ cần sử dụng hai bảng HOCSINH và CAULACBO, không cần THAMGIA”; khi đó đáp án Sai rõ ràng.

**Đã sửa — đáp án hiện tại: Sai.**

> Để liệt kê họ tên học sinh và tên câu lạc bộ mà học sinh tham gia, chỉ cần dùng hai bảng HOCSINH và CAULACBO, không cần khai thác bảng THAMGIA.

## THPT-2 · Câu 18 · Ý b — Thiếu giả thiết về hành động xóa

ID: `2026-cum-chuyen-mon-so-8-ca-mau-ma-0801-II-02`

Đáp án trước sửa: **Đúng**.

> Nếu xóa một bản ghi trong bảng SACH khi cuốn sách đó đang được lưu vết trong bảng PHIEU_MUON, hệ quản trị CSDL sẽ từ chối thao tác hoặc cảnh báo vi phạm ràng buộc toàn vẹn.

Khóa ngoại có thể dùng CASCADE hoặc SET NULL, khi đó xóa sách không nhất thiết bị từ chối hay cảnh báo vi phạm.

Đề xuất khi rà soát: Nêu rõ khóa ngoại dùng NO ACTION/RESTRICT; giữ Đúng với giả thiết đó.

**Đã sửa — đáp án hiện tại: Đúng.**

> Giả sử khóa ngoại PHIEU_MUON.MaSach tham chiếu SACH.MaSach được đặt chế độ chặn xóa bản ghi đang được tham chiếu. Hệ quản trị sẽ từ chối xóa trực tiếp một sách nếu vẫn còn phiếu mượn tham chiếu đến mã sách đó.

## THPT-3 · Câu 6 · Ý a — Đồng nhất khóa chính với bảo đảm duy nhất

ID: `2026-so-gd-dt-ninh-binh-lan-3-ma-0501-II-02`

Đáp án trước sửa: **Đúng**.

> Bảng SINHVIEN không đảm bảo mỗi sinh viên là duy nhất nếu không có khóa chính ID_SV.

Không khai báo PRIMARY KEY trên ID_SV vẫn có thể bảo đảm duy nhất bằng UNIQUE NOT NULL. Vì vậy điều kiện “nếu không có khóa chính ID_SV” quá rộng.

Đề xuất khi rà soát: Đổi thành “Nếu ID_SV không có ràng buộc duy nhất thì hệ thống có thể chấp nhận nhiều bản ghi cùng ID_SV” và chấm Đúng.

**Đã sửa — đáp án hiện tại: Đúng.**

> Nếu không có ràng buộc duy nhất hoặc cơ chế kiểm tra thay thế đối với ID_SV, bảng SINHVIEN có thể chấp nhận nhiều bản ghi cùng ID_SV.

## THPT-3 · Câu 8 · Ý c — Không rõ giá hiện tại hay giá lúc bán

ID: `2026-so-gd-dt-da-nang-ma-0501-II-06`

Đáp án trước sửa: **Sai**.

> Giá niêm yết của các sản phẩm đã bán có thể xác định từ mối liên hệ giữa bảng SAN_PHAM và LOAI_VANG.

Có thể tra giá niêm yết hiện tại qua SAN_PHAM.MaLoai và LOAI_VANG. Nhưng hai bảng này không lưu lịch sử giá, cũng chưa đủ để lọc sản phẩm đã bán nếu không khai thác PHIEU_BAN. Đáp án phụ thuộc cách hiểu câu.

Đề xuất khi rà soát: Chỉ rõ “giá niêm yết tại thời điểm bán” và “chỉ dùng hai bảng SAN_PHAM, LOAI_VANG” để đáp án Sai rõ ràng; hoặc hỏi giá niêm yết hiện tại của sản phẩm đã biết mã và chấm Đúng.

**Đã sửa — đáp án hiện tại: Sai.**

> Giả sử GiaNiemYet trong LOAI_VANG chỉ lưu giá hiện tại và có thể thay đổi theo thời gian, không lưu lịch sử giá. Chỉ dùng hai bảng SAN_PHAM và LOAI_VANG vẫn có thể xác định chính xác giá niêm yết tại thời điểm bán của mọi sản phẩm đã bán trước đây.

## THPT-3 · Câu 10 · Ý d — Thiếu nội dung nhận định

ID: `2026-so-gd-dt-bac-ninh-lan-1-ma-0501-II-01`

Đáp án trước sửa: **Sai**.

> Điều kiện lọc dữ liệu nào là gần đúng để tìm nhân viên bán sản phẩm “Sữa tươi” trên 50 đơn là:

Ý d kết thúc ngay sau “Điều kiện lọc dữ liệu nào là gần đúng … là:” mà không có biểu thức nào. Ngoài ra đề dùng “trên 50 đơn” trong khi bảng chỉ có SoLuong, chưa giải thích mỗi bản ghi là một đơn hay một lần bán.

Đề xuất khi rà soát: Chưa nên chấm ý này. Cần bổ sung biểu thức đầy đủ và xác định đang hỏi số đơn hay số lượng sản phẩm trước khi chốt đáp án.

**Đã sửa — đáp án hiện tại: Đúng.**

> Giả sử NgayBan lưu ngày theo dạng YYYY-MM-DD. Khi truy vấn đã liên kết đủ ba bảng như ý c, điều kiện sau lọc đúng các lần bán sản phẩm “Sữa tươi” có số lượng trên 50 trong tháng 11 năm 2025:
> 
> SAN_PHAM.TenSP = 'Sữa tươi'
> AND DOANH_THU.SoLuong > 50
> AND DOANH_THU.NgayBan >= '2025-11-01'
> AND DOANH_THU.NgayBan < '2025-12-01'

Đã đổi mục tiêu chung của câu thành các lần bán có số lượng trên 50; không dùng số đơn hoặc gom nhóm.

## THPT-3 · Câu 12 · Ý a — Khẳng định bắt buộc một cách viết truy vấn

ID: `2026-so-gd-dt-thai-nguyen-lan-2-ma-0501-II-06`

Đáp án trước sửa: **Đúng**.

> Để tìm tên những nhân viên đang thực hiện dự án mã DA01, hệ thống bắt buộc phải thực hiện phép kết nối giữa hai bảng dữ liệu.

Cần khai thác NHANVIEN và PHANCONG, nhưng không bắt buộc cú pháp JOIN: có thể dùng IN hoặc EXISTS để lấy tên nhân viên của DA01.

Đề xuất khi rà soát: Đổi thành “Cần khai thác dữ liệu từ hai bảng NHANVIEN và PHANCONG” để giữ đáp án Đúng mà không ép cú pháp.

**Đã sửa — đáp án hiện tại: Đúng.**

> Để liệt kê tên nhân viên đã được phân công tham gia dự án có mã DA01, cần khai thác dữ liệu của hai bảng NHANVIEN và PHANCONG, liên hệ qua MaNV.

## THPT-3 · Câu 18 · Ý d — Phụ thuộc hệ quản trị và định dạng ngày

ID: `2026-so-gd-dt-quang-ninh-ma-0501-II-01`

Đáp án trước sửa: **Đúng**.

> Để hiển thị danh sách gồm họ tên khách hàng và số điện thoại của những khách hàng mua hàng vào ngày 15/03/2025, thực hiện truy vấn sau: SELECT KHACHHANG.hoTen, KHACHHANG.dienThoai FROM KHACHHANG INNER JOIN HOADON ON KHACHHANG.maKH = HOADON.maKH WHERE ngayMua = '15/03/2025';

Điều kiện ngayMua = '15/03/2025' không được mọi hệ quản trị hiểu là ngày 15/03/2025. Với dữ liệu DATE lưu ISO trong SQLite, điều kiện này không khớp. Đề không quy định hệ quản trị/định dạng lưu.

Đề xuất khi rà soát: Quy định ngữ cảnh SQLite và dùng ngayMua = '2025-03-15'; hoặc ghi rõ hệ quản trị cùng định dạng ngày tương ứng.

**Đã sửa — đáp án hiện tại: Đúng.**

> Giả sử ngayMua lưu ngày theo dạng YYYY-MM-DD. Để hiển thị danh sách gồm họ tên khách hàng và số điện thoại của những khách hàng mua hàng vào ngày 15/03/2025, thực hiện truy vấn sau:
> 
> SELECT KHACHHANG.hoTen, KHACHHANG.dienThoai
> FROM KHACHHANG INNER JOIN HOADON ON KHACHHANG.maKH = HOADON.maKH
> WHERE ngayMua = '2025-03-15';

## THPT-4 · Câu 9 · Ý a — Dễ hiểu thành bắt buộc từ khóa JOIN

ID: `2026-so-gd-dt-son-la-lan-3-ma-0501-II-06`

Đáp án trước sửa: **Đúng**.

> Cần sử dụng phép JOIN giữa bảng hocvien và ketqua theo idHocvien để hiển thị họ tên học viên kèm điểm.

Để hiển thị họ tên kèm điểm phải khai thác cả hocvien và ketqua. Tuy nhiên có thể lấy họ tên bằng truy vấn con tương quan thay vì viết JOIN; từ “cần sử dụng phép JOIN” dễ gây tranh luận về cú pháp.

Đề xuất khi rà soát: Đổi thành “Cần khai thác dữ liệu từ cả hocvien và ketqua, liên hệ qua idHocvien” để giữ Đúng.

**Đã sửa — đáp án hiện tại: Đúng.**

> Để hiển thị họ tên học viên kèm điểm của từng lần thi, cần khai thác dữ liệu từ cả hocvien và ketqua, liên hệ qua idHocvien.

## THPT-4 · Câu 17 · Ý b — Không rõ tổng hợp chung hay liệt kê theo đơn vị

ID: `2026-so-gd-dt-bac-ninh-lan-2-ma-0501-II-05`

Đáp án trước sửa: **Đúng**.

> Để đưa ra báo cáo tổng hợp lượng rác “Nhựa” đã thu gom được trong năm 2025, có thể thực hiện câu truy vấn SQL như sau: SELECT DON_VI.tenDV, THONG_KE.khoiLuong FROM PHAN_LOAI INNER JOIN (DON_VI INNER JOIN THONG_KE ON DON_VI.maDV = THONG_KE.maDV) ON PHAN_LOAI.maLoai = DON_VI.maLoai WHERE PHAN_LOAI.tenLoai = 'Nhựa' AND THONG_KE.nam = 2025

Truy vấn hiện trả tên từng đơn vị và khối lượng của đơn vị đó, không tính tổng khối lượng của tất cả đơn vị. Cụm “báo cáo tổng hợp lượng rác” có thể bị hiểu là một tổng chung.

Đề xuất khi rà soát: Đổi mục tiêu thành “Liệt kê tên từng đơn vị và khối lượng rác Nhựa đơn vị đó thu gom trong năm 2025”; giữ đáp án Đúng, không cần thêm kiến thức gom nhóm.

**Đã sửa — đáp án hiện tại: Đúng.**

> Để liệt kê tên từng đơn vị phụ trách loại rác “Nhựa” và khối lượng đơn vị đó đã thu gom trong năm 2025, có thể thực hiện câu truy vấn SQL như sau:
> 
> SELECT DON_VI.tenDV, THONG_KE.khoiLuong
> FROM PHAN_LOAI INNER JOIN (DON_VI INNER JOIN THONG_KE
> ON DON_VI.maDV = THONG_KE.maDV)
> ON PHAN_LOAI.maLoai = DON_VI.maLoai
> WHERE PHAN_LOAI.tenLoai = 'Nhựa' AND THONG_KE.nam = 2025

## THPT-5 · Câu 8 · Ý b — Thiếu thông tin để chọn kiến trúc

ID: `2026-so-gd-dt-da-nang-ma-0501-II-02`

Đáp án trước sửa: **Sai**.

> Với hệ thống trên, việc triển khai cơ sở dữ liệu theo mô hình phân tán là phù hợp để tối ưu hiệu suất truy cập dữ liệu.

Chỉ biết ba bảng quản lý rạp chiếu chưa đủ để kết luận mô hình phân tán phù hợp hay không. Đề không nêu số cơ sở, vị trí lưu dữ liệu, tải truy cập hoặc nhu cầu sẵn sàng.

Đề xuất khi rà soát: Bổ sung bối cảnh một máy chủ/một cơ sở hoặc nhiều cơ sở cùng yêu cầu vận hành, rồi mới chốt Đúng/Sai.

**Đã sửa — đáp án hiện tại: Sai.**

> Giả sử toàn bộ dữ liệu của hệ thống chỉ được lưu tập trung trên một máy chủ duy nhất, không phân bố dữ liệu sang máy chủ khác. Hệ thống đó vẫn được gọi là cơ sở dữ liệu phân tán.

## THPT-5 · Câu 9 · Ý d — Đồng nhất mục tiêu toàn vẹn với một cơ chế cụ thể

ID: `2026-so-gd-dt-son-la-lan-3-ma-0501-II-02`

Đáp án trước sửa: **Sai**.

> Không cần sử dụng khóa ngoại vẫn có thể đảm bảo mối liên hệ chính xác giữa các bảng trong cơ sở dữ liệu.

Khóa ngoại là cơ chế chuẩn để bảo đảm tham chiếu. Tuy nhiên trigger hoặc cơ chế kiểm tra khác vẫn có thể bảo đảm quan hệ đúng khi không khai báo FOREIGN KEY. Cụm “vẫn có thể” làm đáp án Sai quá tuyệt đối.

Đề xuất khi rà soát: Đổi thành “Nếu không khai báo khóa ngoại và cũng không có cơ chế kiểm tra thay thế, hệ thống vẫn tự động ngăn mọi mã lớp không tồn tại” để chấm Sai rõ ràng.

**Đã sửa — đáp án hiện tại: Sai.**

> Nếu không khai báo khóa ngoại và cũng không có cơ chế kiểm tra thay thế, hệ thống vẫn tự động ngăn mọi trường hợp gán học sinh vào mã lớp không tồn tại.

## THPT-5 · Câu 12 · Ý a — Thiếu giả thiết về hành động xóa

ID: `2026-cum-cac-truong-phia-bac-lao-cai-ma-0501-II-01`

Đáp án trước sửa: **Đúng**.

> Ràng buộc toàn vẹn khóa ngoài sẽ chặn việc xóa sách khỏi bảng SACH nếu mã sách đó đang tồn tại trong bảng MUON_TRA.

Khóa ngoại không luôn chặn xóa sách: ON DELETE CASCADE có thể xóa các lượt mượn liên quan mà vẫn giữ toàn vẹn.

Đề xuất khi rà soát: Ghi rõ không bật CASCADE/SET NULL và dùng NO ACTION hoặc RESTRICT; giữ Đúng.

**Đã sửa — đáp án hiện tại: Đúng.**

> Giả sử MUON_TRA.MaSach là khóa ngoại tham chiếu SACH.MaSach và được đặt chế độ chặn xóa bản ghi đang được tham chiếu. Khi mã sách còn tồn tại trong MUON_TRA, hệ quản trị sẽ từ chối xóa trực tiếp sách đó khỏi SACH.

## THPT-5 · Câu 19 · Ý d — Thiếu cách lưu năm

ID: `2026-so-gd-dt-thai-nguyen-lan-1-ma-0501-II-06`

Đáp án trước sửa: **Đúng**.

> Để tính tổng lương tháng 1/2026 cho tất cả nhân viên, ta không cần thực hiện bất kỳ phép liên kết bảng nào.

LUONG chỉ có maNV, thang, soTien. Nếu thang chỉ là số 1–12 thì không thể phân biệt tháng 1/2026 với tháng 1 các năm khác. Nếu thang lưu cả năm-tháng thì một bảng là đủ.

Đề xuất khi rà soát: Quy định thang lưu dạng YYYY-MM, hoặc bổ sung trường nam; khi đó khẳng định không cần nối bảng mới rõ ràng.

**Đã sửa — đáp án hiện tại: Đúng.**

> Giả sử trường thang trong LUONG lưu cả năm và tháng theo dạng YYYY-MM. Để tính tổng lương tháng 1/2026 của tất cả nhân viên, chỉ cần lọc các bản ghi có thang = '2026-01' và cộng soTien trong bảng LUONG, không cần liên kết bảng.

## Kiểm chứng đã chạy

- Đối chiếu cấu trúc: 18 ý/17 câu sửa đúng phạm vi, nguồn JS và hai bản xuất đồng bộ; ID/số câu/độ khó/thứ tự ý giữ nguyên.
- SQLite: bộ lọc Sữa tươi kiểm tra số lượng 50/51, đầu/cuối tháng và mặt hàng khác.
- SQLite: lọc tổng lương đúng tháng 1/2026, không lẫn tháng 1/2025 hoặc tháng 2/2026.
- Kiểm tra cú pháp hai file JS và git diff --check.

- SQLite: xóa theo NO ACTION, CASCADE và SET NULL cho kết quả khác nhau.
- SQLite: truy vấn nhân viên theo dự án bằng IN, không dùng JOIN.
- SQLite: UNIQUE NOT NULL vẫn chặn mã sinh viên trùng dù không có PRIMARY KEY.
- SQLite: trigger có thể chặn mã lớp không tồn tại mà không khai báo FOREIGN KEY.
- SQLite: chuỗi ngày 15/03/2025 không khớp giá trị ISO 2025-03-15.
- SQLite: giá bán hiện tại khác tổng tiền lịch sử mà không mâu thuẫn cấu trúc bảng.
- SQLite: cùng cấu trúc 5 trường có thể chứa 0 hoặc 5 bản ghi.

Đã cập nhật đầy đủ 18 ý và bản xuất; giữ nguyên ID, số câu, độ khó và thứ tự a–d. Chưa kiểm tra trình duyệt.
