'use strict';

(() => {
  const html = value => ({html: value});
  const math = content => `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow>${content}</mrow></math>`;
  const image = (name, alt, width) => html(`<img class="source-image" src="m/2026-tphcm-${name}.png" alt="${alt}" width="${width}">`);
  const problem = (number, points, ...lines) => ({
    type: 'text',
    lines: [html(`<strong>Bài ${number}. (${points} điểm)</strong>`), ...lines],
    solution: [number, ...(number === 7 ? ['7-tiep'] : [])].map((part, index) =>
      html(`<img class="source-image" src="m/2026-tphcm-loi-giai-${part}.png"
        alt="Hướng dẫn chấm bài ${number}${index ? ' (tiếp theo)' : ''}" loading="lazy">`))
  });
  const half = '<mfrac><mn>1</mn><mn>2</mn></mfrac>';
  const x1 = '<msub><mi>x</mi><mn>1</mn></msub>';
  const x2 = '<msub><mi>x</mi><mn>2</mn></msub>';
  const square = value => `<msup>${value}<mn>2</mn></msup>`;

  window.MATH_THCS_EXAMS = [{
    id: '2026-tphcm-toan',
    title: '2026: TPHCM',
    count: 0,
    blocks: [
      {
        type: 'text',
        lines: [html(`<span class="exam-masthead">
          <span><strong>SỞ GIÁO DỤC VÀ ĐÀO TẠO THÀNH PHỐ HỒ CHÍ MINH</strong><br>ĐỀ CHÍNH THỨC</span>
          <span><strong>KÌ THI TUYỂN SINH LỚP 10 TRUNG HỌC PHỔ THÔNG</strong><br>KHÓA NGÀY 01–02/6/2026<br>MÔN THI: TOÁN<br>Ngày thi: 02 tháng 6 năm 2026<br>Thời gian làm bài: 120 phút (Không kể thời gian phát đề)</span>
        </span>`)]
      },
      problem(1, '1,5',
        html(`Cho hàm số ${math('<mi>y</mi><mo>=</mo><mfrac><mn>1</mn><mn>4</mn></mfrac>'+square('<mi>x</mi>'))} có đồ thị (<i>P</i>).`),
        html('a) Vẽ (<i>P</i>).'),
        html('b) Tìm tọa độ điểm <i>M</i> thuộc (<i>P</i>) có hoành độ bằng 6.')
      ),
      problem(2, '1,0',
        html(`Cho phương trình ${math('<mn>2</mn>'+square('<mi>x</mi>')+'<mo>−</mo><mn>3</mn><mi>x</mi><mo>−</mo><mn>4</mn><mo>=</mo><mn>0</mn>')}.`),
        html(`a) Chứng minh phương trình có hai nghiệm phân biệt ${math(x1+'<mo>,</mo>'+x2)}.`),
        html(`b) Không giải phương trình, hãy tính giá trị của biểu thức ${math('<mi>A</mi><mo>=</mo>'+square(x1)+'<mo>+</mo>'+square(x2)+'<mo>+</mo>'+half+x1+'<mo>+</mo>'+half+x2)}.`)
      ),
      problem(3, '1,5',
        'Kết quả khảo sát đối với một số bạn học sinh khối 9 về số giờ sử dụng điện thoại trong một ngày được thể hiện qua biểu đồ dưới đây.',
        image('so-gio-dien-thoai', 'Số học sinh sử dụng điện thoại 1, 2, 3, 4, 5 giờ mỗi ngày lần lượt là 12, 28, 30, 20, 10.', 485),
        'a) Tính số học sinh đã tham gia cuộc khảo sát.',
        'b) Chọn ngẫu nhiên một học sinh trong nhóm học sinh được khảo sát. Tính xác suất của biến cố A: “Học sinh được chọn có thời gian sử dụng điện thoại 3 giờ một ngày”.',
        'c) Nhà trường khuyến cáo học sinh không nên sử dụng điện thoại nhiều hơn 3 giờ một ngày. Chọn ngẫu nhiên một học sinh trong nhóm học sinh được khảo sát. Tính xác suất của biến cố B: “Học sinh được chọn đã thực hiện đúng khuyến cáo của nhà trường”.'
      ),
      problem(4, '1,0',
        html('Bác Năm có một mảnh đất hình chữ nhật với chiều rộng <i>x</i> (m), (<i>x</i> &gt; 11) và chiều dài hơn chiều rộng 9 (m). Bác Năm dùng một phần đất hình chữ nhật để làm nhà ở như hình vẽ.'),
        image('manh-dat', 'Nhà ở nằm ở góc trên bên phải của mảnh đất, cách mép trái 15 m và cách mép dưới 11 m. Mảnh đất rộng x m và dài x + 9 m.', 217),
        html('a) Viết biểu thức thu gọn biểu diễn diện tích phần làm nhà ở theo <i>x</i>.'),
        'b) Tìm chiều dài, chiều rộng của mảnh đất, biết diện tích mảnh đất gấp 8 lần diện tích làm nhà ở.'
      ),
      problem(5, '1,0',
        'Một bình inox có cấu tạo gồm hai phần: phần thân có dạng hình trụ có chiều cao 20 cm và bán kính đáy là 4 cm, phần nắp có dạng nửa hình cầu có đường kính bằng với đường kính đáy của phần thân.',
        image('binh-inox', 'Bình inox có thân hình trụ cao 20 cm và nắp hình bán cầu.', 114),
        html('a) Tính thể tích không gian bên trong của cái bình trên nếu bỏ qua độ dày của vỏ bình (làm tròn kết quả đến hàng đơn vị của cm<sup>3</sup>).'),
        html('b) Nhà sản xuất muốn phủ một lớp sơn tĩnh điện lên mặt ngoài của vỏ bình (gồm phần thân, phần nắp và đáy bình), giả sử chi phí sơn là 210 000 đồng/m<sup>2</sup>. Tính chi phí để sơn một cái bình inox (làm tròn kết quả đến nghìn đồng).'),
        html(`Biết công thức tính thể tích hình trụ là <i>V</i> = π<i>R</i><sup>2</sup><i>h</i>, diện tích xung quanh hình trụ là <i>S</i> = 2π<i>Rh</i> với <i>R</i> là bán kính đáy và <i>h</i> là chiều cao của hình trụ. Thể tích hình cầu là ${math('<mi>V</mi><mo>=</mo><mfrac><mn>4</mn><mn>3</mn></mfrac><mi>π</mi><msup><mi>R</mi><mn>3</mn></msup>')}, diện tích mặt cầu là <i>S</i> = 4π<i>R</i><sup>2</sup> với <i>R</i> là bán kính. Lấy π = 3,14.`)
      ),
      problem(6, '1,0',
        html(`Hai đội <i>A</i> và <i>B</i> dự kiến cùng làm chung và xong công việc trong một số ngày. Nếu đội <i>A</i> làm ${math('<mfrac><mn>1</mn><mn>3</mn></mfrac>')} công việc rồi đội <i>B</i> làm phần còn lại thì chậm hơn so với dự kiến 6 ngày. Nếu đội <i>B</i> làm ${math('<mfrac><mn>1</mn><mn>3</mn></mfrac>')} công việc rồi đội <i>A</i> làm phần còn lại thì chậm hơn so với dự kiến 4 ngày. Hỏi hai đội <i>A</i> và <i>B</i> dự kiến cùng làm chung và xong công việc này trong bao nhiêu ngày? (Giả sử năng suất của hai đội <i>A</i> và <i>B</i> là không đổi).`)
      ),
      problem(7, '3,0',
        html('Cho tam giác <i>ABC</i> nhọn nội tiếp đường tròn (<i>O</i>; <i>R</i>) (<i>AB</i> &lt; <i>AC</i>) có các đường cao <i>AD, BE, CF</i> cắt nhau tại <i>H</i>.'),
        html('a) Chứng minh tứ giác <i>BFEC</i> nội tiếp.'),
        html('b) Kẻ đường kính <i>AK</i> của đường tròn (<i>O</i>). Chứng minh Δ<i>ABD</i> đồng dạng Δ<i>AKC</i> và <i>AF</i> · <i>AK</i> = <i>AH</i> · <i>AC</i>.'),
        html('c) Gọi <i>I</i> là giao điểm của <i>EF</i> và <i>AH</i>, <i>J</i> là giao điểm của <i>AK</i> và <i>BC</i>.'),
        html('i) Chứng minh <i>HK</i> ∥ <i>IJ</i>.'),
        html('ii) Biết ∠<i>BAC</i> = 60°, ∠<i>ACB</i> = 45°, tính diện tích tam giác <i>IHJ</i> theo <i>R</i>.')
      )
    ]
  }];
})();
