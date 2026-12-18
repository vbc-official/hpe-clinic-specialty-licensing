import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
