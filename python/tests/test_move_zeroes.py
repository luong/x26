"""Check the LC 283 exercise content without publishing a solution.

Run: python3 -m unittest discover -s python/tests -v
"""
from pathlib import Path
import re
import unittest

PAGE = Path(__file__).resolve().parents[1] / 'index.html'


class MoveZeroesTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.page = PAGE.read_text()
        cls.chapter = cls.page.split('<section id="chuong-12"', 1)[1].split('<section id="chuong-13"', 1)[0]
        cls.entry = re.search(
            r'<h4 id="chuong-12-bai-39".*?(?=</section>)',
            cls.page, re.S,
        ).group()

    def test_table_examples(self):
        examples = re.findall(r'<tr><td>(.*?)</td><td>(.*?)</td><td>.*?</td></tr>', self.entry)
        self.assertEqual(len(examples), 4)
        for raw_input, raw_output in examples:
            with self.subTest(input=raw_input):
                lines = raw_input.split('<br>')
                values = list(map(int, lines[1].split()))
                output = list(map(int, raw_output.split()))
                self.assertEqual(int(lines[0]), len(values))
                self.assertEqual(len(output), len(values))
                nonzero = [value for value in values if value != 0]
                self.assertEqual(output[:len(nonzero)], nonzero)
                self.assertEqual(output[len(nonzero):], [0] * values.count(0))

    def test_reference_exercises_have_no_answers(self):
        self.assertNotIn('<details', self.chapter)
        self.assertNotIn('Hiển thị đáp án', self.chapter)
        self.assertNotIn('<pre><code>', self.chapter)

    def test_metadata_and_search_anchor(self):
        self.assertEqual(list(map(int, re.findall(r'<h4[^>]*>Bài (\d+):', self.chapter))), list(range(1, 40)))
        self.assertIn('và 39 bài tập thực hành.', self.page)
        self.assertIn('<meta name="robots" content="noindex">', self.page)
        self.assertEqual(self.page.count('id="chuong-12-bai-39"'), 1)
        self.assertIn('data-book-title="Dồn số 0 về cuối dãy (LC 283)"', self.entry)


if __name__ == '__main__':
    unittest.main()
