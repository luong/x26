'use strict';

(() => {
  const html = value => ({html: value});
  const math = value => `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow>${value}</mrow></math>`;
  const row = value => `<mrow>${value}</mrow>`;
  const root = value => `<msqrt>${row(value)}</msqrt>`;
  const frac = (a, b) => `<mfrac>${row(a)}${row(b)}</mfrac>`;
  const n = value => `<mn>${value}</mn>`;
  const op = value => `<mo>${value}</mo>`;
  const x = '<mi>x</mi>';
  const x2 = '<msup><mi>x</mi><mn>2</mn></msup>';
  const radical = root(n(3));
  const smallRadicand = root(n(4) + op('−') + n(2) + radical);
  const multipleChoiceSolutionParts = [1, 1, 2, 2, 2, 2, 1, 1, 2, 2];
  const solutionImages = (prefix, number, count) => Array.from({length: count}, (_, index) => html(
    `<img class="source-image" src="m/2026-ptnk-${prefix}-${number}-${index + 1}.png" alt="Lời giải câu ${number}, phần ${index + 1}" loading="lazy">`
  ));
  const question = (number, stem, answers) => ({
    type: 'text',
    lines: [
      html(`<strong>Câu ${number}.</strong> ${stem}`),
      html(`<span class="readonly-options">${answers.map((answer, index) => `<span>${'ABCD'[index]}. ${answer}</span>`).join('')}</span>`)
    ],
    solution: solutionImages('trac-nghiem', number, multipleChoiceSolutionParts[number - 1])
  });
  const problem = (number, points, imageCount, ...lines) => ({
    type: 'text',
    lines: [html(`<strong>Câu ${number} (${points} điểm).</strong>`), ...lines.map(html)],
    solution: solutionImages('loi-giai', number, imageCount)
  });

  window.MATH_THCS_EXAMS.push({
    id: '2026-ptnk-toan-khong-chuyen',
    title: '2026: PTNK',
    count: 0,
    blocks: [
      {type: 'text', lines: [html(`<span class="exam-masthead">
        <span><strong>ĐẠI HỌC QUỐC GIA THÀNH PHỐ HỒ CHÍ MINH</strong><br>ĐỀ CHÍNH THỨC</span>
        <span><strong>KỲ THI TUYỂN SINH LỚP 10 NĂM 2026<br>TRƯỜNG PHỔ THÔNG NĂNG KHIẾU</strong><br>Môn thi: TOÁN (Không chuyên)<br>Thời gian làm bài: 120 phút (không kể thời gian phát đề)</span>
      </span>`)]},
      {type: 'text', lines: [html('<strong>A. PHẦN TRẮC NGHIỆM (2 điểm).</strong>')]},
      question(1, `Biểu thức ${math(frac(n(3) + x, root(x + op('−') + n(3)) + op('+') + n(2)) + op('+') + frac(n(2) + x2, x + op('−') + n(5)))} xác định khi và chỉ khi:`,
        ['<i>x</i> ≥ 3 và <i>x</i> ≠ 5.', '<i>x</i> &gt; 3 và <i>x</i> ≠ 5.', '<i>x</i> ≥ 3.', '<i>x</i> &gt; 5.']),
      question(2, 'Trong mặt phẳng tọa độ <i>Oxy</i>, đường thẳng <i>d</i>: <i>y</i> = 2<i>x</i> + 1 và đường parabol <i>P</i>: <i>y</i> = <i>x</i><sup>2</sup> − 2 cắt nhau tại hai điểm phân biệt có tọa độ là (<i>x</i><sub>1</sub>; <i>y</i><sub>1</sub>) và (<i>x</i><sub>2</sub>; <i>y</i><sub>2</sub>). Giá trị của <i>x</i><sub>1</sub> + <i>x</i><sub>2</sub> − <i>x</i><sub>1</sub><i>x</i><sub>2</sub> là:',
        ['3', '4', '5', '6']),
      question(3, 'Các đoạn thẳng <i>BF</i> và <i>CE</i> cắt nhau tại <i>A</i>. Biết <i>AB</i> = <i>BC</i>, <i>AE</i> = <i>AF</i> và ∠<i>AEF</i> = 50°. Gọi <i>H</i> là trực tâm của tam giác <i>ABC</i>. Góc ∠<i>AHC</i> bằng:',
        ['100°', '120°', '140°', '160°']),
      question(4, `Biết phương trình ${math(x + op('+') + frac(n(2), x) + op('=') + n(4))} có hai nghiệm phân biệt <i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>. Giá trị của ${math(frac('<msub><mi>x</mi><mn>1</mn></msub>', '<msub><mi>x</mi><mn>2</mn></msub>') + op('+') + frac('<msub><mi>x</mi><mn>2</mn></msub>', '<msub><mi>x</mi><mn>1</mn></msub>'))} là:`,
        ['2', '4', '6', '8']),
      question(5, 'Cho <i>AB</i>, <i>AC</i> là các tiếp tuyến của đường tròn (<i>O</i>) với <i>B</i>, <i>C</i> là các tiếp điểm. Biết <i>OA</i> = 2 và bán kính đường tròn (<i>O</i>) bằng 1. Độ dài <i>BC</i> là:',
        [math(frac(n(3), n(2))), math(frac(n(3), root(n(2)))), math(radical), '2']),
      question(6, 'Trong mặt phẳng tọa độ <i>Oxy</i>, hai đường thẳng phân biệt <i>d</i><sub>1</sub>: <i>y</i> = (9 − <i>m</i><sup>2</sup>)<i>x</i> + 5 và <i>d</i><sub>2</sub>: <i>y</i> = 5<i>x</i> + <i>m</i> + 7 song song với nhau khi và chỉ khi giá trị của <i>m</i> là:',
        ['<i>m</i> = 2 hoặc <i>m</i> = −2', '<i>m</i> = 2', '<i>m</i> = −2', 'Không có giá trị thỏa mãn']),
      question(7, 'Cho các số <i>a, b, c, d, e</i> thỏa mãn: <i>a</i> + <i>b</i> + 2 = <i>b</i> + <i>c</i> − 1 = <i>c</i> + <i>d</i> + 3 = <i>d</i> + <i>e</i> − 2 = <i>e</i> + <i>a</i> + 1. Số lớn nhất trong các số đã cho là:',
        ['<i>b</i>', '<i>c</i>', '<i>d</i>', '<i>e</i>']),
      question(8, 'Cho phương trình <i>x</i><sup>2</sup> − 2<i>mx</i> − 3<i>m</i><sup>2</sup> + 4<i>m</i> − 1 = 0. Số giá trị của tham số <i>m</i> để phương trình có đúng một nghiệm là:',
        ['1 giá trị', '2 giá trị', '3 giá trị', 'Không có giá trị thỏa mãn']),
      question(9, 'Cho tứ giác <i>ABCD</i> có ∠<i>DAB</i> = ∠<i>ABC</i> = 90°, ∠<i>BCD</i> = 45° và <i>AB</i> = <i>AD</i> = 1. Gọi <i>M, N</i> tương ứng là trung điểm <i>AB, CD</i>. Độ dài của <i>MN</i> là:',
        [math(root(n(2))), math(frac(n(3), n(2))), '1', math(radical)]),
      question(10, 'Trong một năm nọ, người ta nhận thấy tháng 8 có đúng 4 ngày thứ tư và 4 ngày chủ nhật. Hỏi ngày 31 tháng 8 là thứ mấy?',
        ['Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy']),
      {type: 'text', lines: [html('<strong>B. PHẦN TỰ LUẬN (8 điểm).</strong>')]},
      problem(1, '1', 2,
        `a) Chứng minh rằng ${math(smallRadicand + op('=') + frac(n(2), radical + op('+') + n(1)))}.`,
        `b) Chứng minh rằng ${math(root(n(3) + op('+') + root(n(7) + op('+') + n(4) + radical) + op('+') + smallRadicand) + op('=') + frac(n(2), radical + op('−') + n(1)))}.`
      ),
      problem(2, '1,5', 2,
        'Cho các phương trình: <i>x</i><sup>2</sup> − <i>mx</i> + 1 = 0 (1) và <i>x</i><sup>2</sup> − <i>x</i> + <i>m</i> = 0 (2), trong đó <i>m</i> là tham số.',
        'a) Tìm <i>m</i> để phương trình (1) vô nghiệm và phương trình (2) có hai nghiệm phân biệt.',
        'b) Tìm <i>m</i> để cả hai phương trình đều có hai nghiệm phân biệt và tổng bình phương của hai nghiệm bằng nhau.'
      ),
      problem(3, '1,5', 2,
        'Cho hình bình hành <i>ABCD</i> có <i>I</i> là giao điểm của các đường chéo <i>AC</i> và <i>BD</i>. Gọi <i>K</i> là một điểm trên cạnh <i>AB</i>. Lấy các điểm <i>M</i> trên cạnh <i>AD</i> và <i>N</i> trên cạnh <i>BC</i> sao cho <i>KM</i> song song với <i>BD</i> và <i>KN</i> song song với <i>AC</i>.',
        'a) Chứng minh rằng <i>I</i> là trung điểm của <i>MN</i>.',
        `b) Tìm tỉ số ${math(frac('<mi>AK</mi>', '<mi>AB</mi>'))} sao cho diện tích tam giác <i>KMN</i> bằng ${math(frac(n(2), n(9)))} diện tích hình bình hành <i>ABCD</i>.`
      ),
      problem(4, '1,5', 2,
        `Trường X tổ chức một trại hè quốc tế, trong đó bao gồm một số học sinh Việt Nam và một số học sinh nước ngoài tham gia. Ban tổ chức muốn ghép cặp một số học sinh để giao lưu văn hóa, mỗi cặp gồm đúng 1 học sinh Việt Nam và 1 học sinh nước ngoài, và mỗi học sinh chỉ được tham gia tối đa một cặp. Ngày đầu tiên có đúng ${math(frac(n(1), n(2)))} số học sinh Việt Nam và ${math(frac(n(2), n(3)))} số học sinh nước ngoài được ghép cặp thành công.`,
        'a) Tính tỉ lệ tổng số học sinh được ghép cặp trên tổng số học sinh tham gia trại hè sau ngày đầu.',
        `b) Ngày thứ hai có thêm 6 học sinh nữa được ghép thành 3 cặp mới. Khi đó, tỉ lệ tổng số học sinh được ghép cặp trên tổng số học sinh tham gia trại hè bằng ${math(frac(n(5), n(7)))}. Tìm số học sinh Việt Nam và số học sinh nước ngoài tham gia trại hè ban đầu.`
      ),
      problem(5, '2,5', 4,
        'Cho tam giác <i>ABC</i> nhọn (<i>AB</i> &lt; <i>AC</i>) có <i>H</i> là trực tâm, <i>E, F</i> lần lượt là chân các đường cao kẻ từ <i>B, C</i>. Gọi <i>I, J</i> tương ứng là trung điểm của <i>BC, AH</i>; gọi <i>R, S</i> tương ứng là giao điểm của <i>EF</i> với <i>AH, BC</i>.',
        `a) Chứng minh rằng <i>IE</i> = <i>IF</i> = ${math(frac('<mi>BC</mi>', n(2)))} và <i>JE</i> = <i>JF</i> = ${math(frac('<mi>AH</mi>', n(2)))}.`,
        'b) Chứng minh rằng tứ giác <i>IEFJ</i> nội tiếp và <i>R</i> là trực tâm của tam giác <i>SIJ</i>.',
        `c) Gọi (<i>J</i>) là đường tròn đường kính <i>AH</i>. Đường thẳng <i>IR</i> cắt (<i>J</i>) tại <i>M</i> và <i>N</i>. Chứng minh rằng <i>IM</i> · <i>IN</i> = ${math(frac('<msup><mi>BC</mi><mn>2</mn></msup>', n(4)))} và <i>SM, SN</i> tiếp xúc với (<i>J</i>).`
      )
    ]
  });
})();
