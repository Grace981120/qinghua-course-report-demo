"""Build the PDF shown in the classroom outline side panel."""

from pathlib import Path
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.cidfonts import UnicodeCIDFont
from reportlab.pdfgen import canvas


DESTINATION = Path(__file__).resolve().parents[1] / "assets/outline/smart-healthcare-course-outline.pdf"
pdfmetrics.registerFont(UnicodeCIDFont("STSong-Light"))

width, height = 420, 620
pdf = canvas.Canvas(str(DESTINATION), pagesize=(width, height), pageCompression=1)
pdf.setTitle("智慧医疗课堂大纲")
pdf.setAuthor("课堂评价报告")
pdf.setFillColorRGB(1, 1, 1)
pdf.rect(0, 0, width, height, fill=1, stroke=0)

blue = (0.13, 0.42, 0.95)
dark = (0.14, 0.19, 0.28)
muted = (0.43, 0.49, 0.59)


def color(rgb):
    pdf.setFillColorRGB(*rgb)


color(blue)
pdf.roundRect(28, 567, 55, 22, 11, fill=1, stroke=0)
pdf.setFillColorRGB(1, 1, 1)
pdf.setFont("STSong-Light", 10)
pdf.drawCentredString(55.5, 574, "课程大纲")
color(dark)
pdf.setFont("STSong-Light", 24)
pdf.drawString(28, 525, "智慧医疗")
color(muted)
pdf.setFont("STSong-Light", 11)
pdf.drawString(29, 503, "临床辅助决策与医疗数据应用")
pdf.drawString(29, 483, "孙志慧  ·  2026年7月2日 13:30-16:00")

sections = [
    ("01", "13:30-13:50", "课程导入与目标", "明确临床辅助决策的应用场景、学习目标", "以及医生人工复核的边界。"),
    ("02", "13:50-14:20", "医疗数据与规则推理", "认识病历、影像和检验数据，理解 MYCIN", "的规则推理机制及适用范围。"),
    ("03", "14:20-15:00", "影像筛查与模型验证", "结合混淆矩阵辨析敏感度、特异度、误报", "与漏报，并讨论临床风险。"),
    ("04", "15:00-15:35", "病历摘要与知识检索", "练习病历信息抽取、来源核验与带引用", "的回答生成，识别模型输出中的不确定性。"),
    ("05", "15:35-16:00", "方案评议与课堂小结", "从临床价值、证据可靠性和患者隐私", "三个方面评议智慧医疗方案。"),
]

for index, (number, period, title, line1, line2) in enumerate(sections):
    y = 425 - index * 83
    pdf.setFillColorRGB(0.96, 0.975, 1)
    pdf.roundRect(28, y - 55, 364, 73, 8, fill=1, stroke=0)
    color(blue)
    pdf.setFont("STSong-Light", 13)
    pdf.drawString(42, y - 2, number)
    color(dark)
    pdf.setFont("STSong-Light", 13)
    pdf.drawString(75, y - 2, title)
    color(muted)
    pdf.setFont("STSong-Light", 10)
    pdf.drawRightString(378, y - 2, period)
    pdf.setFont("STSong-Light", 10.5)
    pdf.drawString(75, y - 23, line1)
    pdf.drawString(75, y - 40, line2)

color(muted)
pdf.setFont("STSong-Light", 9)
pdf.drawString(29, 24, "《智慧医疗》课堂实录 · 教学大纲")
pdf.drawRightString(392, 24, "01 / 01")
pdf.save()
print(DESTINATION)
