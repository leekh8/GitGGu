import { markdownToHtml, safeUrl } from "./markdown";

describe("markdownToHtml 보안", () => {
  test("raw HTML 은 글자로만 나온다", () => {
    expect(markdownToHtml("<script>alert(1)</script>")).not.toContain("<script>");
  });

  test("이미지 주소의 따옴표로 속성을 탈출하지 못한다", () => {
    const html = markdownToHtml('![x](x"onerror="alert(1))');
    expect(html).not.toMatch(/<img[^>]*\sonerror=/);
    expect(html).toContain("&quot;");
  });

  test("javascript:, data: 링크는 # 로 바꾼다", () => {
    expect(markdownToHtml("[x](javascript:alert(1))")).toContain('href="#"');
    expect(markdownToHtml("[x](JaVaScRiPt:alert(1))")).toContain('href="#"');
    expect(markdownToHtml("[x](data:text/html,hi)")).toContain('href="#"');
  });

  test("http, https, mailto, 상대 경로는 그대로", () => {
    expect(safeUrl("https://github.com/a")).toBe("https://github.com/a");
    expect(safeUrl("mailto:a@b.co")).toBe("mailto:a@b.co");
    expect(safeUrl("#top")).toBe("#top");
    expect(safeUrl("./a.png")).toBe("./a.png");
  });

  test("새 창 링크에 noopener", () => {
    expect(markdownToHtml("[x](https://a.com)")).toContain('rel="noopener noreferrer"');
  });
});

describe("markdownToHtml 표", () => {
  test("GitHub 표 문법을 table 로 바꾼다", () => {
    const html = markdownToHtml("| 이름 | 설명 |\n|---|---|\n| A | **굵게** |");
    expect(html).toContain("<table>");
    expect(html).toContain("<th>이름</th>");
    expect(html).toContain("<td><strong>굵게</strong></td>");
  });

  test("구분 줄이 없으면 표가 아니다", () => {
    expect(markdownToHtml("| a | b |")).not.toContain("<table>");
  });
});

describe("markdownToHtml 인라인", () => {
  test("주소 안의 * 는 기울임으로 바뀌지 않는다", () => {
    expect(markdownToHtml("![x](https://e.org/a*b*c.png)")).toContain('src="https://e.org/a*b*c.png"');
  });

  test("백틱 안의 이미지 문법은 글자로 남는다", () => {
    expect(markdownToHtml("`![x](https://e.org/a.png)`")).not.toContain("<img");
  });

  test("배지 링크(링크 안의 이미지)", () => {
    const html = markdownToHtml("[![b](https://img.shields.io/a)](https://github.com/x)");
    expect(html).toContain('<a href="https://github.com/x"');
    expect(html).toContain('<img alt="b" src="https://img.shields.io/a" />');
  });
});

describe("markdownToHtml 표 세부", () => {
  test("\\| 는 칸 안의 글자", () => {
    expect(markdownToHtml("| a | b |\n|---|---|\n| A\\|B | C |")).toContain("<td>A|B</td><td>C</td>");
  });

  test("앞뒤 | 없는 표", () => {
    expect(markdownToHtml("a | b\n---|---\n1 | 2")).toContain("<td>1</td><td>2</td>");
  });

  test("칸 수가 다른 구분 줄은 표가 아니다", () => {
    expect(markdownToHtml("| a | b |\n---")).not.toContain("<table>");
  });

  test("정렬", () => {
    expect(markdownToHtml("| a | b |\n|:---|---:|\n| 1 | 2 |")).toContain('<td align="right">2</td>');
  });
});
