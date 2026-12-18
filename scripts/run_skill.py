#!/usr/bin/env python3
"""Python runner and input validator for hpe-clinic-specialty-licensing."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "357",
  "slug": "hpe-clinic-specialty-licensing",
  "title": "Chuẩn bị hồ sơ cấp Giấy phép hoạt động Phòng khám chuyên khoa và đa khoa",
  "description": "Lập kế hoạch và hoàn thiện hồ sơ xin cấp Giấy phép hoạt động khám bệnh, chữa bệnh cho Phòng khám chuyên khoa hoặc Phòng khám đa khoa theo Luật Khám bệnh, chữa bệnh 2023 và Nghị định 96/2023/NĐ-CP.",
  "category": "Y tế, Dược, Mỹ phẩm, TPCN & Giáo dục",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Hình thức tổ chức & Danh mục kỹ thuật",
      "detail": "Loại hình phòng khám (Chuyên khoa đơn lẻ hay Đa khoa) và danh mục kỹ thuật chuyên môn dự kiến thực hiện."
    },
    {
      "field": "Hồ sơ nhân sự chủ chốt",
      "detail": "Giấy phép hành nghề (hoặc CCHN), bằng cấp, hợp đồng lao động và quyết định phân công Người chịu trách nhiệm chuyên môn kỹ thuật và trưởng các khoa."
    },
    {
      "field": "Mặt bằng & Hồ sơ PCCC/Môi trường",
      "detail": "Hợp đồng thuê nhà/sổ đỏ, bản vẽ mặt bằng các phòng chức năng, văn bản nghiệm thu/đủ điều kiện PCCC và hợp đồng thu gom rác thải y tế."
    },
    {
      "field": "Danh mục trang thiết bị y tế",
      "detail": "Danh sách máy móc y tế kèm hóa đơn, chứng từ nguồn gốc, số công bố/lưu hành và biên bản kiểm định/hiệu chuẩn (nếu là thiết bị X-quang, xét nghiệm)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra điều kiện nhân sự và phạm vi hành nghề",
      "actions": [
        "Xác minh Người chịu trách nhiệm chuyên môn kỹ thuật phải có Giấy phép hành nghề đúng chuyên khoa, kinh nghiệm hành nghề tối thiểu theo quy định (thường >= 36 tháng) và làm việc toàn thời gian.",
        "Lập danh sách đăng ký người hành nghề tại cơ sở, kiểm tra không trùng lặp giờ làm việc với bệnh viện/phòng khám khác nếu làm ngoài giờ."
      ]
    },
    {
      "stepTitle": "Thiết kế mặt bằng và đáp ứng điều kiện PCCC - Môi trường",
      "actions": [
        "Bố trí các phòng chức năng tách biệt, đủ diện tích tối thiểu theo Nghị định 96/2023/NĐ-CP (phòng khám, phòng thủ thuật, khu vực tiệt khuẩn, phòng chờ, kho rác thải y tế).",
        "Hoàn thiện hệ thống xử lý nước thải y tế đạt chuẩn, ký hợp đồng thu gom chất thải y tế nguy hại và hoàn tất hồ sơ PCCC theo quy mô tòa nhà."
      ]
    },
    {
      "stepTitle": "Xây dựng Danh mục kỹ thuật và Quy trình chuyên môn",
      "actions": [
        "Chọn lọc Danh mục kỹ thuật phù hợp với năng lực bác sĩ và trang thiết bị hiện có tại phòng khám để đề nghị Sở Y tế phê duyệt.",
        "Chuẩn bị tủ thuốc cấp cứu chống sốc phản vệ (theo Thông tư 51/2017/TT-BYT) và bộ phác đồ xử trí cấp cứu tại phòng khám."
      ]
    },
    {
      "stepTitle": "Nộp hồ sơ đề nghị cấp Giấy phép hoạt động tại Sở Y tế",
      "actions": [
        "Tổng hợp Đơn đề nghị (Mẫu theo Nghị định 96/2023/NĐ-CP), bản sao Giấy ĐKKD/Đầu tư, hồ sơ nhân sự, kê khai cơ sở vật chất - thiết bị và danh mục kỹ thuật.",
        "Nộp hồ sơ trực tuyến/trực tiếp tại Sở Y tế tỉnh/thành phố và nộp phí thẩm định cấp giấy phép hoạt động."
      ]
    },
    {
      "stepTitle": "Tiếp đoàn thẩm định thực tế và nhận Giấy phép hoạt động",
      "actions": [
        "Chuẩn bị hiện trường phòng khám sạch sẽ, niêm yết bảng giá dịch vụ, thời gian làm việc, biển hiệu đúng quy cách và toàn bộ nhân sự chủ chốt có mặt khi đoàn thẩm định kiểm tra.",
        "Khắc phục nhanh các kiến nghị của đoàn thẩm định (nếu có) để được cấp Giấy phép hoạt động trước khi chính thức tiếp nhận bệnh nhân."
      ]
    }
  ],
  "rules": [
    "Nguyên tắc 3 khớp đồng bộ: Phạm vi chuyên môn của Bác sĩ + Trang thiết bị y tế hiện có + Diện tích/công năng phòng phải khớp 100% với Danh mục kỹ thuật xin phép.",
    "Người chịu trách nhiệm chuyên môn kỹ thuật của một cơ sở khám chữa bệnh không được đồng thời đứng tên chịu trách nhiệm chuyên môn cho cơ sở thứ hai.",
    "Biển hiệu phòng khám bắt buộc có: Tên đầy đủ theo GPHĐ, Số GPHĐ, Địa chỉ, Số điện thoại, Thời gian làm việc hàng ngày."
  ],
  "pitfalls": [
    "Ký hợp đồng thuê mặt bằng ở chung cư không có chức năng thương mại/y tế hoặc mặt bằng không thể lắp đặt hệ thống xử lý nước thải y tế.",
    "Đăng ký bác sĩ đứng tên nhưng bác sĩ đang làm cơ hữu toàn thời gian tại bệnh viện công lập mà chưa có văn bản đồng ý làm ngoài giờ hoặc bị trùng lịch trực.",
    "Thiếu hộp thuốc chống sốc phản vệ hoặc thiếu hợp đồng thu gom rác thải y tế nguy hại tại thời điểm đoàn Sở Y tế xuống thẩm định."
  ],
  "checklist": [
    "Bảng rà soát điều kiện nhân sự, bằng cấp và phân công giờ làm việc không trùng chéo.",
    "Bản vẽ sơ đồ mặt bằng phòng khám kèm danh mục trang thiết bị và chứng từ pháp lý.",
    "Bộ hồ sơ đề nghị cấp Giấy phép hoạt động theo đúng biểu mẫu Nghị định 96/2023/NĐ-CP.",
    "Checklist chuẩn bị tiếp đoàn thẩm định Sở Y tế (PCCC, môi trường, hộp chống sốc, niêm yết giá)."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
