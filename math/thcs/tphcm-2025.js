'use strict';

(() => {
  const html = value => ({html: value});
  const math = value => `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow>${value}</mrow></math>`;
  const image = (file, alt, width) => html(
    `<img class="source-image" src="m/2025-tphcm-${file}.png" alt="${alt}" width="${width}">`
  );
  const problem = (number, points, parts, ...lines) => ({
    type: 'text',
    lines: [html(`<strong>Bài ${number}. (${points} điểm)</strong>`), ...lines],
    solution: Array.from({length: parts}, (_, index) => html(
      `<img class="source-image" src="m/2025-tphcm-loi-giai-${number}-${index + 1}.png"
        alt="Hướng dẫn chấm bài ${number}${index ? ' (tiếp theo)' : ''}" loading="lazy">`
    ))
  });
  const xSquare = '<msup><mi>x</mi><mn>2</mn></msup>';
  const x1 = '<msub><mi>x</mi><mn>1</mn></msub>';
  const x2 = '<msub><mi>x</mi><mn>2</mn></msub>';

  window.MATH_THCS_EXAMS.push({
    id: '2025-tphcm-toan',
    title: '2025: TPHCM',
    count: 0,
    blocks: [
      {type: 'text', lines: [html(`<span class="exam-masthead">
        <span><strong>SỞ GIÁO DỤC VÀ ĐÀO TẠO THÀNH PHỐ HỒ CHÍ MINH</strong><br>ĐỀ CHÍNH THỨC</span>
        <span><strong>KỲ THI TUYỂN SINH LỚP 10 THPT NĂM HỌC 2025–2026</strong><br>KHÓA NGÀY 06, 07 THÁNG 6 NĂM 2025<br>Môn thi: TOÁN<br>Ngày thi: 07 tháng 6 năm 2025<br>Thời gian làm bài: 120 phút (Không tính thời gian phát đề)</span>
      </span>`)]},
      problem(1, '1,5', 1,
        html(`Cho hàm số ${math('<mi>y</mi><mo>=</mo><mfrac>'+xSquare+'<mn>2</mn></mfrac>')} có đồ thị (<i>P</i>).`),
        html('a) Vẽ đồ thị (<i>P</i>) trên hệ trục tọa độ.'),
        html('b) Tìm tọa độ các điểm thuộc (<i>P</i>) có tung độ bằng 18.')
      ),
      problem(2, '1,0', 1,
        html(`Cho phương trình ${math('<mn>2</mn>'+xSquare+'<mo>−</mo><mn>7</mn><mi>x</mi><mo>+</mo><mn>4</mn><mo>=</mo><mn>0</mn>')}.`),
        html(`a) Chứng minh phương trình có hai nghiệm phân biệt ${math(x1+'<mo>,</mo>'+x2)}.`),
        html(`b) Không giải phương trình, hãy tính giá trị của biểu thức ${math('<mi>A</mi><mo>=</mo>'+x1+'<mo>(</mo><mn>3</mn>'+x2+'<mo>+</mo>'+x1+'<mo>)</mo><mo>+</mo><msup>'+x2+'<mn>2</mn></msup>')}.`)
      ),
      problem(3, '1,5', 1,
        'Biểu đồ tròn cho biết tỉ lệ về số lượng các loại bảo hiểm đã bán được trong tháng 4/2025 của một công ty. Biết rằng trong tháng này, công ty đã bán được 300 gói bảo hiểm các loại cho 300 khách hàng khác nhau.',
        image('bao-hiem', 'Tỉ lệ bảo hiểm A, B, C và D lần lượt là 25%, 15%, 33% và 27%.', 250),
        'a) Tính số lượng cụ thể của mỗi loại bảo hiểm mà công ty đã bán được trong tháng 4/2025.',
        html('b) Bộ phận chăm sóc khách hàng chọn ngẫu nhiên một khách hàng đã mua bảo hiểm của công ty trong tháng 4/2025 để khảo sát. Tính xác suất của biến cố: “Khách hàng được chọn <strong>không</strong> mua loại bảo hiểm B”.')
      ),
      problem(4, '1,0', 2,
        html('Một khu vườn hình chữ nhật có chiều dài là 2<i>x</i> (m) và chiều rộng là <i>x</i> (m), <i>x</i> &gt; 4. Bác Ba làm một lối đi quanh khu vườn rộng 2 mét như hình vẽ. Phần đất còn lại (phần in đậm) dùng để trồng hoa.'),
        image('khu-vuon', 'Khu vườn hình chữ nhật dài 2x m và rộng x m, có lối đi rộng 2 m ở cả bốn phía.', 320),
        html('a) Viết biểu thức theo <i>x</i> biểu diễn diện tích phần đất dùng để trồng hoa và thu gọn biểu thức đó.'),
        html('b) Giả sử diện tích phần đất trồng hoa là 4800 m<sup>2</sup>. Tính chiều dài và chiều rộng của khu vườn.')
      ),
      problem(5, '1,0', 1,
        html('Một hộp đựng bóng tennis có dạng hình trụ chứa vừa khít 4 quả bóng tennis có dạng hình cầu như Hình 1. Biết diện tích bề mặt mỗi quả bóng tennis là 132,67 (cm<sup>2</sup>).'),
        'a) Tính bán kính của mỗi quả bóng tennis.',
        html('b) Nhà sản xuất thường sử dụng các thùng giấy hình hộp chữ nhật (có nắp) để chứa 12 hộp tennis sao cho các hộp tennis được xếp vừa khít trong thùng giấy như Hình 2. Hỏi cần tối thiểu bao nhiêu m<sup>2</sup> giấy để thiết kế một thùng như trên (giả sử các mép nối không đáng kể).'),
        html('<strong><em>Các kết quả được làm tròn đến hàng phần trăm.</em></strong>'),
        image('bong-tennis', 'Hình 1 là hộp hình trụ chứa bốn quả bóng. Hình 2 là thùng giấy chứa 12 hộp.', 320),
        html('Cho biết diện tích bề mặt hình cầu là <i>S</i> = 4π<i>R</i><sup>2</sup> với <i>R</i> là bán kính hình cầu.'),
        html('Diện tích toàn phần hình hộp chữ nhật là <i>S</i><sub>tp</sub> = 2(<i>ab</i> + <i>bc</i> + <i>ca</i>) với <i>a, b, c</i> lần lượt là chiều dài, chiều rộng và chiều cao của hình hộp chữ nhật.')
      ),
      problem(6, '1,0', 2,
        html('Từ vị trí <i>A</i> của một công viên có dạng hình vuông <i>ABCD</i> cạnh <i>a</i> (km), hai bạn Hòa và Bình bắt đầu chạy bộ cùng lúc với vận tốc không đổi dọc theo các cạnh của hình vuông và theo hai hướng khác nhau. Biết rằng, hai bạn gặp nhau lần thứ nhất tại vị trí <i>E</i> cách <i>A</i> một khoảng bằng 1 km và gặp lại nhau lần thứ hai tại vị trí <i>F</i> cách <i>A</i> một khoảng bằng 0,4 km như hình vẽ. Gọi <i>x, y</i> (km/h) lần lượt là vận tốc của Hòa và Bình.'),
        image('duong-chay', 'Hòa chạy từ A về phía B, Bình từ A về phía D. F thuộc AB và E thuộc DC; AF = 0,4 km và AE = 1 km.', 240),
        html(`a) Chứng minh rằng ${math('<mfrac><mi>x</mi><mi>y</mi></mfrac><mo>=</mo><mfrac><mrow><mi>AB</mi><mo>+</mo><mi>BC</mi><mo>+</mo><mi>CE</mi></mrow><mrow><mi>AD</mi><mo>+</mo><mi>DE</mi></mrow></mfrac>')}.`),
        html('b) Tìm giá trị của <i>a</i>.')
      ),
      problem(7, '3,0', 2,
        html('Từ một điểm <i>A</i> nằm ngoài đường tròn (<i>O</i>; <i>R</i>) với <i>OA</i> = 2<i>R</i>, kẻ hai tiếp tuyến <i>AB, AC</i> đến đường tròn (<i>O</i>) (<i>B, C</i> là các tiếp điểm). Vẽ đường kính <i>BD</i> của đường tròn (<i>O</i>). Gọi <i>E</i> là giao điểm thứ hai của đường thẳng <i>AD</i> với (<i>O</i>). Đường thẳng <i>BC</i> và <i>AO</i> cắt nhau tại <i>H</i>.'),
        html('a) Chứng minh rằng tam giác <i>BED</i> vuông và <i>ABHE</i> là tứ giác nội tiếp.'),
        html('b) Chứng minh rằng <i>OD</i><sup>2</sup> = <i>OH</i> · <i>OA</i> và ∠<i>HDO</i> = ∠<i>HBE</i>.'),
        html('c) Tính theo <i>R</i> chu vi và diện tích tam giác <i>DHE</i>.')
      )
    ]
  });
})();
