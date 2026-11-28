
import os
import math

from django.conf import settings
from django.contrib.staticfiles import finders
from django.utils import timezone

from reportlab.lib.pagesizes import landscape, A4
from reportlab.lib.colors import HexColor, Color
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader


def generate_certificate_pdf(certificate):

    # ==================================================
    # 1. FILE AND CERTIFICATE INFORMATION
    # ==================================================

    cert_dir = os.path.join(settings.MEDIA_ROOT, "certificates")
    os.makedirs(cert_dir, exist_ok=True)

    filename = f"{certificate.certificate_id}.pdf"
    filepath = os.path.join(cert_dir, filename)

    # Lock the issue date on first generation only.
    if not certificate.issued_at:
        certificate.issued_at = timezone.now()
        certificate.save(update_fields=["issued_at"])

    issued_date = certificate.issued_at.strftime("%B %d, %Y")

    student_name = (
        certificate.student.full_name.strip()
        if certificate.student.full_name
        else certificate.student.username
    ).title()

    course_title = certificate.course.title.strip().title()
    certificate_id = certificate.certificate_id

    programme_level = (
        getattr(certificate, "programme_level", None)
        or "Professional"
    )

    # ==================================================
    # 2. PAGE AND COLOUR SETUP
    # ==================================================

    width, height = landscape(A4)

    c = canvas.Canvas(
        filepath,
        pagesize=(width, height)
    )

    NAVY = HexColor("#061B3B")
    NAVY_MID = HexColor("#0A2853")
    NAVY_LIGHT = HexColor("#123968")

    GOLD = HexColor("#DDAE32")
    GOLD_LIGHT = HexColor("#F6D779")
    GOLD_DARK = HexColor("#A87812")

    WHITE = HexColor("#FFFFFF")
    MUTED = HexColor("#D5DCE8")

    # ==================================================
    # 3. HELPER: FIT TEXT TO A MAXIMUM WIDTH
    # ==================================================

    def fitted_text(
        text,
        x,
        y,
        font,
        max_size,
        min_size,
        max_width
    ):

        size = max_size

        while (
            c.stringWidth(text, font, size) > max_width
            and size > min_size
        ):
            size -= 0.5

        c.setFont(font, size)
        c.drawCentredString(x, y, text)

    # ==================================================
    # 4. HELPER: BACKGROUND PATTERN
    # ==================================================

    def draw_background_patterns():

        c.saveState()

        # Subtle flowing topographic curves.
        for i in range(18):

            y = 45 + i * 29

            c.setStrokeColor(
                Color(0.25, 0.46, 0.68, alpha=0.12)
            )

            c.setLineWidth(0.45)

            path = c.beginPath()
            path.moveTo(-20, y)

            path.curveTo(
                width * 0.20,
                y + 75,
                width * 0.38,
                y - 65,
                width * 0.57,
                y + 25
            )

            path.curveTo(
                width * 0.78,
                y + 110,
                width * 0.90,
                y - 45,
                width + 20,
                y + 30
            )

            c.drawPath(path, stroke=1, fill=0)

        # Fine decorative lines in the upper area.
        for i in range(10):

            c.setStrokeColor(
                Color(0.45, 0.62, 0.78, alpha=0.09)
            )

            path = c.beginPath()

            path.moveTo(20, height - 15 - i * 5)

            path.curveTo(
                width * 0.30,
                height - 70 - i * 8,
                width * 0.65,
                height - 5 - i * 5,
                width - 20,
                height - 80 - i * 5
            )

            c.drawPath(path, stroke=1, fill=0)

        # Subtle oversized DOI watermark.
        c.setFillColor(
            Color(0.30, 0.48, 0.68, alpha=0.07)
        )

        c.setFont("Helvetica-Bold", 125)

        c.drawCentredString(
            width / 2,
            205,
            "DOI"
        )

        c.restoreState()

    # ==================================================
    # 5. HELPER: GOLD INSTITUTIONAL SEAL
    # ==================================================

    def draw_seal(cx, cy, radius):

        c.saveState()

        # Outer gold circle.
        c.setFillColor(GOLD_DARK)
        c.circle(cx, cy, radius, fill=1, stroke=0)

        # Inner navy circle.
        c.setFillColor(NAVY)
        c.circle(cx, cy, radius - 3, fill=1, stroke=0)

        # Circular gold borders.
        c.setStrokeColor(GOLD_LIGHT)
        c.setLineWidth(1)

        c.circle(
            cx,
            cy,
            radius - 5,
            fill=0,
            stroke=1
        )

        c.circle(
            cx,
            cy,
            radius - 9,
            fill=0,
            stroke=1
        )

        # Decorative laurel leaves.
        c.setFillColor(GOLD)

        for side in [-1, 1]:

            for i in range(6):

                angle = math.radians(45 + i * 18)

                x = cx + side * math.cos(angle) * radius * 0.53
                y = cy + math.sin(angle) * radius * 0.53

                c.saveState()
                c.translate(x, y)
                c.rotate(side * (45 + i * 18))

                c.ellipse(
                    -2,
                    -4,
                    2,
                    4,
                    fill=1,
                    stroke=0
                )

                c.restoreState()

        # DOI initials.
        c.setFillColor(GOLD_LIGHT)
        c.setFont("Times-Bold", radius * 0.48)

        c.drawCentredString(
            cx,
            cy - radius * 0.16,
            "DOI"
        )

        c.restoreState()

    # ==================================================
    # 6. HELPER: GOLD MEDAL WITH HANGING RIBBON
    # ==================================================

    def draw_award_medal(cx, cy):

        c.saveState()

        # Hanging ribbon.
        ribbon_top = height + 5
        ribbon_bottom = cy + 28

        c.setFillColor(GOLD_DARK)

        c.rect(
            cx - 20,
            ribbon_bottom,
            40,
            ribbon_top - ribbon_bottom,
            fill=1,
            stroke=0
        )

        # Lighter centre strip.
        c.setFillColor(GOLD_LIGHT)

        c.rect(
            cx - 7,
            ribbon_bottom,
            14,
            ribbon_top - ribbon_bottom,
            fill=1,
            stroke=0
        )

        # Ribbon tails.
        tail = c.beginPath()

        tail.moveTo(cx - 20, ribbon_bottom)
        tail.lineTo(cx - 20, ribbon_bottom - 32)
        tail.lineTo(cx - 10, ribbon_bottom - 22)
        tail.lineTo(cx, ribbon_bottom - 32)
        tail.lineTo(cx, ribbon_bottom)

        tail.close()

        c.setFillColor(GOLD)
        c.drawPath(tail, fill=1, stroke=0)

        tail2 = c.beginPath()

        tail2.moveTo(cx, ribbon_bottom)
        tail2.lineTo(cx, ribbon_bottom - 32)
        tail2.lineTo(cx + 10, ribbon_bottom - 22)
        tail2.lineTo(cx + 20, ribbon_bottom - 32)
        tail2.lineTo(cx + 20, ribbon_bottom)

        tail2.close()

        c.setFillColor(GOLD_DARK)
        c.drawPath(tail2, fill=1, stroke=0)

        # Medal.
        draw_seal(cx, cy, 28)

        c.restoreState()

    # ==================================================
    # 7. BACKGROUND
    # ==================================================

    c.setFillColor(NAVY)

    c.rect(
        0,
        0,
        width,
        height,
        fill=1,
        stroke=0
    )

    # Subtle navy tonal panel.
    c.setFillColor(NAVY_MID)

    c.rect(
        0,
        0,
        width,
        height,
        fill=1,
        stroke=0
    )

    # Reapply deep navy base and patterns.
    c.setFillColor(NAVY)

    c.rect(
        0,
        0,
        width,
        height,
        fill=1,
        stroke=0
    )

    draw_background_patterns()

    # ==================================================
    # 8. MODERN GOLD BORDER
    # ==================================================

    c.setStrokeColor(GOLD)
    c.setLineWidth(1.5)

    c.rect(
        8,
        8,
        width - 16,
        height - 16,
        fill=0,
        stroke=1
    )

    c.setStrokeColor(
        Color(1, 0.85, 0.45, alpha=0.55)
    )

    c.setLineWidth(0.5)

    c.rect(
        14,
        14,
        width - 28,
        height - 28,
        fill=0,
        stroke=1
    )

    # ==================================================
    # 9. INSTITUTE BRANDING
    # ==================================================

    # Simple three-bar institutional logo.
    c.setFillColor(GOLD_DARK)
    c.rect(40, height - 60, 10, 20, fill=1, stroke=0)

    c.setFillColor(GOLD)
    c.rect(54, height - 60, 10, 29, fill=1, stroke=0)

    c.setFillColor(GOLD_LIGHT)
    c.rect(68, height - 60, 10, 39, fill=1, stroke=0)

    c.setFillColor(GOLD_LIGHT)
    c.setFont("Helvetica-Bold", 16)

    c.drawString(
        90,
        height - 47,
        "DATA OBITS INSTITUTE"
    )

    c.setFillColor(WHITE)
    c.setFont("Helvetica", 7.5)

    c.drawString(
        90,
        height - 63,
        "LEARN • ANALYSE • INNOVATE"
    )

    # Institutional tagline.
    c.setFillColor(WHITE)
    c.setFont("Times-Italic", 10)

    c.drawRightString(
        width - 125,
        height - 43,
        "Building Skills."
    )

    c.drawRightString(
        width - 125,
        height - 58,
        "Creating Opportunities."
    )

    # ==================================================
    # 10. TOP-RIGHT AWARD MEDAL
    # ==================================================

    draw_award_medal(
        width - 65,
        height - 112
    )

    # ==================================================
    # 11. CERTIFICATE HEADING
    # ==================================================

    c.setFillColor(GOLD_LIGHT)

    fitted_text(
        "CERTIFICATE OF ACHIEVEMENT",
        width / 2,
        height - 160,
        "Times-Bold",
        30,
        23,
        width - 170
    )

    # Small gold divider.
    c.setStrokeColor(GOLD)
    c.setLineWidth(1)

    c.line(
        width / 2 - 85,
        height - 171,
        width / 2 + 85,
        height - 171
    )

    # ==================================================
    # 12. AWARD INTRODUCTION
    # ==================================================

    c.setFillColor(WHITE)
    c.setFont("Times-Roman", 11)

    c.drawCentredString(
        width / 2,
        height - 202,
        "This certificate is proudly awarded to"
    )

    # ==================================================
    # 13. STUDENT NAME
    # ==================================================

    c.setFillColor(WHITE)

    fitted_text(
        student_name,
        width / 2,
        height - 260,
        "Times-Italic",
        40,
        22,
        width - 170
    )

    # Elegant gold underline.
    name_size = 40

    while (
        c.stringWidth(student_name, "Times-Italic", name_size)
        > width - 170
        and name_size > 22
    ):
        name_size -= 0.5

    name_width = c.stringWidth(
        student_name,
        "Times-Italic",
        name_size
    )

    underline_width = min(name_width + 25, width - 180)

    c.setStrokeColor(GOLD)
    c.setLineWidth(1.2)

    c.line(
        width / 2 - underline_width / 2,
        height - 270,
        width / 2 + underline_width / 2,
        height - 270
    )

    # ==================================================
    # 14. COURSE INTRODUCTION
    # ==================================================

    c.setFillColor(MUTED)
    c.setFont("Helvetica", 10)

    c.drawCentredString(
        width / 2,
        height - 302,
        "Having successfully fulfilled the learning requirements of the programme."
    )

    # ==================================================
    # 15. METALLIC-STYLE COURSE RIBBON
    # ==================================================

    ribbon_width = 440
    ribbon_height = 40

    rx = (width - ribbon_width) / 2
    ry = height - 357

    # Gold main banner.
    c.setFillColor(GOLD_DARK)

    c.rect(
        rx,
        ry,
        ribbon_width,
        ribbon_height,
        fill=1,
        stroke=0
    )

    # Lighter centre panel.
    c.setFillColor(GOLD_LIGHT)

    c.rect(
        rx + 12,
        ry + 3,
        ribbon_width - 24,
        ribbon_height - 6,
        fill=1,
        stroke=0
    )

    # Ribbon end shapes.
    for side in [-1, 1]:

        p = c.beginPath()

        if side == -1:
            p.moveTo(rx + 12, ry)
            p.lineTo(rx - 12, ry - 8)
            p.lineTo(rx, ry + ribbon_height / 2)
            p.lineTo(rx - 12, ry + ribbon_height + 8)
            p.lineTo(rx + 12, ry + ribbon_height)
        else:
            p.moveTo(rx + ribbon_width - 12, ry)
            p.lineTo(rx + ribbon_width + 12, ry - 8)
            p.lineTo(rx + ribbon_width, ry + ribbon_height / 2)
            p.lineTo(rx + ribbon_width + 12, ry + ribbon_height + 8)
            p.lineTo(rx + ribbon_width - 12, ry + ribbon_height)

        p.close()

        c.setFillColor(GOLD)
        c.drawPath(p, fill=1, stroke=0)

    c.setFillColor(NAVY)

    fitted_text(
        course_title,
        width / 2,
        ry + 13,
        "Times-Bold",
        21,
        12,
        ribbon_width - 45
    )

    # ==================================================
    # 16. PROGRAMME INFORMATION
    # ==================================================

    info_y = 170

    # Gold separator lines.
    c.setStrokeColor(GOLD)
    c.setLineWidth(0.7)

    c.line(
        width / 2,
        info_y - 18,
        width / 2,
        info_y + 24
    )

    # Programme level.
    c.setFillColor(GOLD_LIGHT)
    c.setFont("Helvetica-Bold", 9)

    c.drawCentredString(
        width * 0.35,
        info_y + 8,
        "PROGRAMME LEVEL"
    )

    c.setFillColor(WHITE)
    c.setFont("Helvetica", 11)

    c.drawCentredString(
        width * 0.35,
        info_y - 10,
        str(programme_level).title()
    )

    # Issue date.
    c.setFillColor(GOLD_LIGHT)
    c.setFont("Helvetica-Bold", 9)

    c.drawCentredString(
        width * 0.65,
        info_y + 8,
        "DATE ISSUED"
    )

    c.setFillColor(WHITE)
    c.setFont("Helvetica", 11)

    c.drawCentredString(
        width * 0.65,
        info_y - 10,
        issued_date
    )

    # ==================================================
    # 17. FOOTER SIGNATURE
    # ==================================================

    sig_path = finders.find("signature.png")

    if sig_path and os.path.exists(sig_path):

        try:

            img = ImageReader(sig_path)

            c.drawImage(
                img,
                65,
                62,
                width=125,
                height=35,
                preserveAspectRatio=True,
                anchor="c",
                mask="auto"
            )

        except Exception as error:

            print(f"Signature image error: {error}")

    # Signature line.
    c.setStrokeColor(GOLD)
    c.setLineWidth(0.8)

    c.line(
        50,
        58,
        205,
        58
    )

    c.setFillColor(WHITE)
    c.setFont("Helvetica-Bold", 8)

    c.drawString(
        50,
        44,
        "FOUNDER'S SIGNATURE"
    )

    c.setFillColor(MUTED)
    c.setFont("Helvetica", 7)

    c.drawString(
        50,
        32,
        "DATA OBITS INSTITUTE"
    )

    # ==================================================
    # 18. LOWER INSTITUTIONAL SEAL
    # ==================================================

    draw_seal(
        width / 2,
        67,
        34
    )

    # ==================================================
    # 19. CERTIFICATE ID
    # ==================================================

    c.setFillColor(WHITE)
    c.setFont("Helvetica-Bold", 8)

    c.drawRightString(
        width - 45,
        65,
        f"Certificate ID: {certificate_id}"
    )

    c.setFillColor(MUTED)
    c.setFont("Helvetica", 7)

    c.drawRightString(
        width - 45,
        51,
        "DATA OBITS INSTITUTE"
    )

    # ==================================================
    # 20. SAVE AND VERIFY
    # ==================================================

    c.showPage()
    c.save()

    if not os.path.exists(filepath) or os.path.getsize(filepath) == 0:
        raise Exception("Certificate PDF generation failed.")

    # Preserve existing Django FileField workflow.
    with open(filepath, "rb") as pdf_file:

        certificate.file.save(
            filename,
            pdf_file,
            save=True
        )

    print(f"SUCCESS: Certificate generated at {filepath}")

    return filepath
