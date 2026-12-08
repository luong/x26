'use strict';

(() => {
  const html = value => ({html: value});
  const text = (...lines) => ({type: 'text', lines});
  const section = title => text(html(`<strong>${title}</strong>`));
  const question = (number, stem) => ({type: 'question', number, id: `tphcm-2026-${number}`, stem: [stem]});
  const mcq = (number, stem, options) => ({
    ...question(number, stem),
    options: Object.fromEntries(options.map((option, index) => ['ABCD'[index], option]))
  });
  const cloze = (number, options) => ({...mcq(number, '', options), label: `${number}. `});
  const boolean = (number, statement) => ({
    ...question(number, statement), kind: 'truefalse', statements: [{content: ''}]
  });
  const short = (number, stem, starter = '') => ({
    ...question(number, stem), kind: 'short', fields: [{content: starter, mode: 'text'}]
  });
  const sign = (name, alt, width, prompt) => html(
    `<img class="source-image" src="m/2026-tphcm-${name}.png" alt="${alt}" width="${width}"><br>${prompt}`
  );
  const sounds = 'Which word has the underlined part pronounced differently from that of the others?';
  const stress = 'Which word has a different stress pattern from that of the others?';

  window.ENGLISH_THCS_EXAMS = [{
    id: '2026-tphcm-english',
    title: '2026: TPHCM',
    count: 40,
    blocks: [
      text(html(`<span class="exam-masthead">
        <span><strong>SỞ GIÁO DỤC VÀ ĐÀO TẠO THÀNH PHỐ HỒ CHÍ MINH</strong><br>ĐỀ CHÍNH THỨC</span>
        <span><strong>KÌ THI TUYỂN SINH LỚP 10 TRUNG HỌC PHỔ THÔNG</strong><br>KHÓA NGÀY 01–02/6/2026<br>MÔN THI: TIẾNG ANH<br>Ngày thi: 01 tháng 6 năm 2026<br>Thời gian làm bài: 90 phút (Không kể thời gian phát đề)</span>
      </span>`)),
      section('I. Choose the word / phrase / sentence (A, B, C or D) that best fits the space or best answers the question given in each sentence. (3.5 pts)'),
      mcq(1, sounds, ['avoid<u>ed</u>', 'frighten<u>ed</u>', 'attract<u>ed</u>', 'suggest<u>ed</u>'].map(html)),
      mcq(2, sounds, ['ch<u>e</u>mist', 's<u>e</u>nsor', 'p<u>e</u>ncil', 'd<u>e</u>vice'].map(html)),
      mcq(3, stress, ['listen', 'control', 'begin', 'decide']),
      mcq(4, stress, ['brilliant', 'beautiful', 'natural', 'important']),
      mcq(5, html('Son: Where should I put the vegetables you bought from the supermarket?<br>Mom: You’d better put them _____ the fridge.'), ['in', 'with', 'at', 'to']),
      mcq(6, html('Claire: I haven’t had any revision for the English exam.<br>Teacher: I think you should start now, _____ it will be too late.'), ['and', 'nor', 'so', 'or']),
      mcq(7, html('Thomas: Have you ever visited the Museum of Fine Arts?<br>Daisy: Yes, I _____ there with my classmates last summer.'), ['go', 'am going', 'went', 'have been']),
      mcq(8, html('Khoa: The new metro system in Ho Chi Minh City is useful.<br>Thanh: It is. It reduces _____.'), ['traffic jams', 'power cuts', 'building sites', 'road signs']),
      mcq(9, html('Jack: What’s your cousin like?<br>Sarah: He’s _____. He always tells the truth.'), ['careful', 'noisy', 'honest', 'busy']),
      mcq(10, html('Salesman: This smart watch has features _____ can track your sleep pattern and heart rate.<br>Customer: That sounds wonderful! How much is it?'), ['who', 'whom', 'that', 'whose']),
      mcq(11, html('Anh: You should watch English movies without _____ to improve your listening skills.<br>Nam: Oh, thanks for your advice.'), ['themes', 'subtitles', 'lyrics', 'details']),
      mcq(12, html('Han: A cleaning robot is really _____ for family life.<br>Nhien: I totally agree, but it’s rather expensive, isn’t it?'), ['convenient', 'stressful', 'dangerous', 'talkative']),
      mcq(13, html('Linda: _____<br>Jimmy: I’ve got a terrible stomachache.'), ['What are you doing?', 'What’s the matter with you?', 'What’s your plan for the weekend?', 'What are you up to?']),
      mcq(14, html('David: Would you like another cup of tea?<br>Dennis: _____. I have had enough already.'), ['No problem', 'Sure', 'Yes, please', 'No, thanks']),
      section('II. Look at the sign or the notice. Choose the best answer (A, B, C or D) for questions 15 and 16. (0.5 pt)'),
      mcq(15, sign('sign', 'A red circle and slash over an electronic cigarette', 100, 'What does the sign say?'), ['You should not use batteries here.', 'You must not use electricity for charging devices.', 'E-cigarettes are not allowed here.', 'All electronic devices are banned.']),
      mcq(16, sign('notice', 'SALES TOMORROW. Half price for two weeks only!', 190, 'What does the notice tell us?'), ['Some items in this store will soon be free of charge.', 'It’s possible to get cheap items in this shop now.', 'The special sales will last for 14 days.', 'You can buy only two items at half price tomorrow.']),
      section('III. Choose the word (A, B, C or D) that best fits each space in the following passage. (1.5 pts)'),
      text('Deepfake technology has challenged the relationship between seeing and believing. A deepfake is a digitally changed image, video or audio recording that makes a person (17)_____ to say or do something they never actually said or did. Although image controlling is not new, recent advances in artificial intelligence have made the deepfakes more realistic, cheaper to produce, and (18)_____ to spread. As a result, deepfakes have come into entertainment, business and personal life. (19)_____ a deepfake is released, it continues to influence public opinion. A convincing fake video at a sensitive moment could damage a person’s (20)_____, affect opinions, or create panic before the truth is proved. Misinformation has a bad effect (21)_____ the public even after it is corrected. (22)_____, deepfakes even make the public disbelieve and doubt all real information. Therefore, everyone should treat information with caution.'),
      cloze(17, ['appearing', 'appear', 'to appear', 'appeared']),
      cloze(18, ['bigger', 'deeper', 'harder', 'easier']),
      cloze(19, ['When', 'That', 'While', 'Though']),
      cloze(20, ['way', 'style', 'fame', 'form']),
      cloze(21, ['in', 'for', 'on', 'with']),
      cloze(22, ['Luckily', 'Dangerously', 'Hopefully', 'Traditionally']),
      section('IV. Read the following passage. Decide whether the statements from 23 to 26 are True or False and choose the correct answer (A, B, C or D) for questions 27 and 28. (1.5 pts)'),
      text(
        'I do a lot of mountain hiking, not climbing, so you know I’m talking about using feet, not ropes or pitons, to get me wherever I want, but my first law of relaxation is never to do a sport where a mistake can mean death.',
        'I recently discovered the hike of a lifetime: Cliff Trail on Vermont’s highest peak, the 4,393-foot (1,338-meter) Mount Mansfield. There are many ways to climb the Mansfield, but Cliff Trail starts near the top, so I took a van up there. I was hiking with a local guide.',
        'When we reached our destination, we hiked down a short path to Cliff Trail. For the rest of the morning, instead of going ever upwards, we climbed down wooden ladders, passed up rock faces, and crossed the side of the mountain. Besides mostly using feet, we used hands to hold onto roots, arms to pull us over steep rocks, and shoulders to get through narrow passages. Occasionally, my guide pushed and pulled me through the difficult spots. I was both scared and excited.',
        'We started at 10 a.m., reached the summit around 3 p.m., and stopped there for a long slow look at Vermont. The view was marvellous.'
      ),
      boolean(23, 'Pitons are equipment which hikers use.'),
      boolean(24, 'The writer started his Cliff Trail hike from the bottom of the Mansfield.'),
      boolean(25, 'The writer and the guide went down, up, and straight across the side of the mountain.'),
      boolean(26, 'The writer and the guide reached the summit in the afternoon.'),
      mcq(27, 'What is the best title of the passage?', ['Mount Mansfield – the Highest Peak of Vermont', 'Great Help from Local Guides', 'Mountain Climbing – A Risky Sport', 'Cliff Trail – The Hike of A Lifetime']),
      mcq(28, 'What were the writer’s feelings during the hike?', ['fear and excitement', 'worry and regret', 'annoyance and boredom', 'fun and tiredness']),
      section('V. Use the correct form of the word given in each sentence. (1.5 pts)'),
      short(29, 'The world is becoming a ________ village thanks to communication technology. (globe)'),
      short(30, 'We are looking forward to ________ the audience with our impressive variety show. (entertain)'),
      short(31, 'The old lady was ________ enough to wait for her turn at the busy bank. (patience)'),
      short(32, 'The virtual ________ has taken place since May 19th, 2026. (exhibit)'),
      short(33, 'Some music-streaming platforms have ________ published songs without permission. (legal)'),
      short(34, 'In the 19th century, many ________ made great discoveries which changed the world knowledge. (explore)'),
      section('VI. Look at the entry of the word “habit” in a dictionary. Complete the sentences with phrases from the entry. Do not use more than THREE words for each phrase. (0.5 pt)'),
      text(
        html('<strong>habit</strong> /ˈhæbɪt/ <em>noun</em>'),
        '1. [countable] a thing that you do often and almost without thinking, especially something that is hard to stop doing',
        html('<span class="habit-examples">○ You need to change your <strong>eating habits</strong>.<br>○ Most of us <strong>have</strong> some undesirable habits.<br>○ The strategy is helping children <strong>develop the habit</strong> of reading for fun.<br>○ It’s all right to borrow money occasionally, but don’t let it <strong>become a habit</strong>.<br>○ It’s not easy for children to <strong>break the habit</strong> of using digital devices while having meals.</span>')
      ),
      short(35, "I'm trying to ________ of staying up too late."),
      short(36, 'Your ________ play an important role in body weight control.'),
      section('VII. Rewrite each of the following sentences in another way so that it means almost the same as the sentence printed before it. (1.0 pt)'),
      short(37, 'Brenda doesn’t have her own locker at school, and she really wants to have one.', 'Brenda wishes she...'),
      short(38, 'It doesn’t matter to Lucie to help her friends with exercises after class.', 'Lucie doesn’t mind...'),
      short(39, 'There are no roses left in the shop.', 'The shop has run...'),
      short(40, 'Despite the practicality of the project, nobody wanted to carry it out.', 'Although the project...')
    ]
  }];

  window.ENGLISH_THCS_ANSWER_KEYS = {
    '2026-tphcm-english': {answers: [
      'B', 'D', 'A', 'D', 'A', 'D', 'C', 'A', 'C', 'C',
      'B', 'A', 'B', 'D', 'C', 'C', 'B', 'D', 'A', 'C',
      'C', 'B', [false], [false], [true], [true], 'D', 'A',
      ['global'], ['entertaining'], ['patient'], ['exhibition'], ['illegally'], ['explorers'],
      ['break the habit'], ['eating habits'], ['had her own locker at school'],
      ['helping her friends with exercises after class'], ['out of roses'],
      ['was practical, nobody wanted to carry it out']
    ], acceptedTextAnswers: {
      35: [['change the habit']],
      37: [['could have her own locker at school']]
    }}
  };
})();
