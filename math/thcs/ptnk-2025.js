'use strict';

(() => {
  const html = value => ({html: value});
  const math = value => `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow>${value}</mrow></math>`;
  const row = value => `<mrow>${value}</mrow>`;
  const frac = (a, b) => `<mfrac>${row(a)}${row(b)}</mfrac>`;
  const sqrt = value => `<msqrt>${row(value)}</msqrt>`;
  const mi = value => `<mi>${value}</mi>`;
  const n = value => `<mn>${value}</mn>`;
  const op = value => `<mo>${value}</mo>`;
  const x = mi('x');
  const r = sqrt(x);
  const rad3 = sqrt(n(3));
  const radicalSum = (a, b) => sqrt(n(a) + op('+') + sqrt(n(b)));
  const sub = (a, b) => a + op('−') + b;
  const add = (a, b) => a + op('+') + b;
  const eq = (a, b) => math(a + op('=') + b);
  const basicFraction = (a, b) => math(frac(n(a), n(b)));
  const answers = ['D', 'C', 'A', 'B', 'C', 'B', 'A', 'B', 'D', 'B'];
  const question = (number, stem, options) => ({
    type: 'text',
    lines: [
      html(`<strong>Câu ${number}.</strong> ${stem}`),
      html(`<span class="readonly-options">${options.map((value, index) => `<span>${'ABCD'[index]}. ${value}</span>`).join('')}</span>`)
    ],
    solution: [`Đáp án: ${answers[number - 1]}.`]
  });
  const problem = (number, points, parts, ...lines) => ({
    type: 'text',
    lines: [html(`<strong>Câu ${number} (${points} điểm).</strong>`), ...lines.map(html)],
    solution: Array.from({length: parts}, (_, index) => html(
      `<img class="source-image" src="m/2025-ptnk-loi-giai-${number}-${index + 1}.png" alt="Lời giải câu ${number}, phần ${index + 1}" loading="lazy">`
    ))
  });
  const A = eq(mi('A'), sub(frac(add(x,n(4)),sub(x,n(4))),frac(r,add(r,n(2)))));
  const B = eq(mi('B'), add(sub(frac(add(r,n(2)),sub(x,n(2)+r)),frac(n(1),r)),frac(sub(r,n(4)),sub(r,n(2)))));

  window.MATH_THCS_EXAMS.push({
    id: '2025-ptnk-toan-khong-chuyen',
    title: '2025: PTNK',
    count: 0,
    blocks: [
      {type: 'text', lines: [html(`<span class="exam-masthead">
        <span><strong>ĐẠI HỌC QUỐC GIA THÀNH PHỐ HỒ CHÍ MINH</strong><br>ĐỀ CHÍNH THỨC</span>
        <span><strong>KỲ THI TUYỂN SINH LỚP 10 NĂM 2025<br>TRƯỜNG PHỔ THÔNG NĂNG KHIẾU</strong><br>Môn thi: TOÁN (Không chuyên)<br>Thời gian làm bài: 120 phút (không kể thời gian phát đề)</span>
      </span>`)]},
      {type: 'text', lines: [html('<strong>A. PHẦN TRẮC NGHIỆM (2 điểm).</strong>')]},
      question(1, `Gọi (<i>a</i>; <i>b</i>) là nghiệm của hệ phương trình ${math('<mo>{</mo><mtable columnalign="left"><mtr><mtd><mi>x</mi><mo>−</mo><mn>2</mn><mi>y</mi><mo>=</mo><mn>1</mn></mtd></mtr><mtr><mtd><mi>x</mi><mo>+</mo><mn>4</mn><mi>y</mi><mo>=</mo><mi>m</mi></mtd></mtr></mtable>')} (<i>m</i> là tham số). Biết <i>a</i> + <i>b</i> = 1, giá trị của <i>m</i> là:`,
        ['2', basicFraction(3,2), basicFraction(1,2), '1']),
      question(2, `Tập xác định của biểu thức ${math(frac(n(1),sub(x,op('|')+x+op('|'))))} là:`,
        ['<i>x</i> ≥ 0', '<i>x</i> ≠ 0', '<i>x</i> &lt; 0', '<i>x</i> ≠ 0, <i>x</i> ≠ 1']),
      question(3, `Số nghiệm của phương trình ${eq(frac(sub('<msup><mi>x</mi><mn>4</mn></msup>',n(1)),add(x,n(1))),n(0))} là:`,
        ['1', '2', '3', '4']),
      question(4, `Biểu thức ${math(sqrt(sub(n(6),n(2)+op('(')+add(rad3,n(1))+op(')'))))} bằng:`,
        [math(add(rad3,n(1))), math(sub(rad3,n(1))), math(add(rad3,n(2))), math(sub(n(2),rad3))]),
      question(5, 'Biết phương trình <i>x</i><sup>2</sup> − <i>mx</i> − 2 = 0 có hai nghiệm phân biệt <i>x</i><sub>1</sub> và <i>x</i><sub>2</sub>. Giá trị của 1/<i>x</i><sub>1</sub> + 1/<i>x</i><sub>2</sub> là:',
        [math(frac(mi('m'),n(2))), '<i>m</i>', math(frac(op('−')+mi('m'),n(2))), '−<i>m</i>']),
      question(6, 'Cho hình thang <i>ABCD</i> có đáy nhỏ <i>AB</i> = 2 và đáy lớn <i>CD</i> = 5. Gọi <i>M, N</i> lần lượt là trung điểm của các đường chéo <i>AC, BD</i>. Khi đó, <i>MN</i> bằng:',
        ['1', basicFraction(3,2), '2', basicFraction(5,2)]),
      question(7, `Ký hiệu <i>R, r</i> lần lượt là bán kính đường tròn ngoại, nội tiếp tam giác đều <i>ABC</i>. Tỉ số ${math(frac(mi('R'),mi('r')))} bằng:`,
        ['2', '3', math(frac(n(2),rad3)), math(rad3)]),
      question(8, `Tổng ${math(add(frac(n(1),radicalSum(6,7)),frac(n(1),radicalSum(7,8))))} bằng:`,
        [math(sub(n(2),rad3)),math(frac(sqrt(n(2)),add(n(2),rad3))),math(sub(sqrt(n(2)),n(1))),math(frac(n(1),sub(n(2),rad3)))]),
      question(9, 'Trên mặt phẳng tọa độ <i>Oxy</i> cho hai đường thẳng <i>d</i><sub>1</sub>: <i>y</i> = <i>x</i> + 1 và <i>d</i><sub>2</sub>: <i>y</i> = 2<i>x</i> − 2. Gọi <i>M</i> là giao điểm của <i>d</i><sub>1</sub> và <i>d</i><sub>2</sub>. Đoạn <i>OM</i> bằng:',
        [math(n(3)+sqrt(n(2))), '4', math(sqrt(n(13))), '5']),
      question(10, 'Cho Δ<i>ABC</i> vuông tại <i>A</i> có <i>D</i> là chân đường cao kẻ từ <i>A</i> (<i>D</i> ∈ <i>BC</i>) và <i>I</i> là trung điểm <i>BC</i>. Đẳng thức nào sau đây không đúng?',
        ['<i>BA</i><sup>2</sup> = 2<i>BD</i> · <i>BI</i>', '<i>DA</i><sup>2</sup> = 2<i>DB</i> · <i>DC</i>', '<i>AB</i> · <i>AC</i> = <i>AD</i> · <i>BC</i>', '<i>IA</i><sup>2</sup> = <i>IB</i> · <i>IA</i>']),
      {type: 'text', lines: [html('<strong>B. PHẦN TỰ LUẬN (8 điểm).</strong>')]},
      problem(1,'1',1,
        `Cho ${A} và ${B} với <i>x</i> &gt; 0, <i>x</i> ≠ 4.`,
        `a) Chứng minh <i>A</i> · ${math(op('(')+sub(r,n(2))+op(')'))} không phụ thuộc vào giá trị của <i>x</i>.`,
        `b) Tìm <i>x</i> để <i>A</i> · <i>B</i> = ${math(add(r,n(1)))}.`),
      problem(2,'1,5',1,
        'a) Cho <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> + <i>ax</i> + <i>b</i>. Biết đồ thị <i>y</i> = <i>f</i>(<i>x</i>) đi qua hai điểm (2; 10) và (5; 25). Tính <i>f</i>(0).',
        `b) Cho Δ<i>ABC</i> vuông tại <i>A</i> có <i>AB</i> = 3, <i>AC</i> = 4. Lấy điểm <i>E</i> trên cạnh <i>AC</i> và gọi <i>F</i> là hình chiếu của <i>E</i> lên <i>BC</i>. Xác định độ dài <i>EC</i> để diện tích tứ giác <i>ABFE</i> bằng ${basicFraction(2,3)} diện tích tam giác <i>ABC</i>.`),
      problem(3,'1,5',2,
        `a) Giải phương trình: ${eq(n(2)+op('(')+add(x,n(1))+op(')')+op('+')+frac(n(1),sub(x,n(1)))+op('+')+frac(n(2),sub(x,n(2))),n(0))}.`,
        'b) Tìm <i>m</i> để phương trình 2<i>x</i><sup>2</sup> − 2<i>x</i> − <i>m</i> = 0 có hai nghiệm phân biệt <i>x</i><sub>1</sub>, <i>x</i><sub>2</sub> và thỏa mãn:',
        math(sqrt('<mi>m</mi><mo>+</mo><mn>2</mn><msub><mi>x</mi><mn>1</mn></msub><mo>−</mo><msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup>')+op('+')+sqrt('<mi>m</mi><mo>+</mo><mn>2</mn><msub><mi>x</mi><mn>2</mn></msub><mo>−</mo><msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup>')+op('=')+n(2))),
      problem(4,'1,5',1,
        'Hằng năm, Trường X tổ chức một kỳ thi học sinh giỏi gồm hai môn Toán và Văn. Mỗi học sinh tham gia kỳ thi có thể dự thi một trong hai môn hoặc cả hai môn. Năm ngoái, số học sinh dự thi môn Toán nhiều hơn 100 em so với số học sinh dự thi môn Văn. So với năm ngoái, năm nay số học sinh dự thi môn Văn tăng 10% và số học sinh dự thi môn Toán tăng 20%. Biết năm nay số học sinh dự thi môn Toán nhiều hơn 150 em so với số học sinh dự thi môn Văn.',
        'a) Tìm số học sinh dự thi môn Toán và số học sinh dự thi môn Văn trong năm nay.',
        'b) Biết năm nay số học sinh dự thi môn Toán bằng 60% tổng số học sinh tham gia kỳ thi. Tìm số học sinh dự thi cả hai môn trong năm nay.'),
      problem(5,'2,5',1,
        'Cho Δ<i>ABC</i> nội tiếp đường tròn (<i>O</i>) có <i>AB</i> &lt; <i>AC</i>. Gọi <i>H</i> là trực tâm; <i>D, E, F</i> lần lượt là chân các đường cao trên <i>BC, CA, AB</i>; <i>I</i> là trung điểm <i>BC</i> và <i>K</i> là giao điểm của <i>AD</i> với (<i>O</i>) (<i>K</i> ≠ <i>A</i>).',
        'a) Chứng minh tứ giác <i>BCEF</i> nội tiếp và: ∠<i>BIF</i> = 2∠<i>BCF</i>, ∠<i>CIE</i> = 2∠<i>CBE</i>.',
        'b) Gọi <i>S</i> là giao điểm của <i>EF</i> với <i>BC</i>. Chứng minh tứ giác <i>DIEF</i> nội tiếp và <i>SD</i> · <i>SI</i> = <i>SB</i> · <i>SC</i>.',
        'c) Gọi <i>R</i> là giao điểm của <i>SK</i> với (<i>O</i>) (<i>R</i> ≠ <i>K</i>) và <i>L</i> là giao điểm của <i>RI</i> với (<i>O</i>) (<i>L</i> ≠ <i>R</i>). Chứng minh <i>AL</i> song song với <i>BC</i> và <i>AB</i> · <i>CR</i> = <i>AC</i> · <i>BR</i>.')
    ]
  });
})();
