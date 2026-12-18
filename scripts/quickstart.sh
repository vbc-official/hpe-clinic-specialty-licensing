#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="357"
SKILL_SLUG="hpe-clinic-specialty-licensing"
REPO_URL="https://github.com/vbc-official/hpe-clinic-specialty-licensing.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Hình thức tổ chức & Danh mục kỹ thuật" "Loại hình phòng khám (Chuyên khoa đơn lẻ hay Đa khoa) và danh mục kỹ thuật chuyên môn dự kiến thực hiện."
  printf '  - %s: %s\n' "Hồ sơ nhân sự chủ chốt" "Giấy phép hành nghề (hoặc CCHN), bằng cấp, hợp đồng lao động và quyết định phân công Người chịu trách nhiệm chuyên môn kỹ thuật và trưởng các khoa."
  printf '  - %s: %s\n' "Mặt bằng & Hồ sơ PCCC/Môi trường" "Hợp đồng thuê nhà/sổ đỏ, bản vẽ mặt bằng các phòng chức năng, văn bản nghiệm thu/đủ điều kiện PCCC và hợp đồng thu gom rác thải y tế."
  printf '  - %s: %s\n' "Danh mục trang thiết bị y tế" "Danh sách máy móc y tế kèm hóa đơn, chứng từ nguồn gốc, số công bố/lưu hành và biên bản kiểm định/hiệu chuẩn (nếu là thiết bị X-quang, xét nghiệm)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bảng rà soát điều kiện nhân sự, bằng cấp và phân công giờ làm việc không trùng chéo."
  printf '%s\n' "2. [ ] Bản vẽ sơ đồ mặt bằng phòng khám kèm danh mục trang thiết bị và chứng từ pháp lý."
  printf '%s\n' "3. [ ] Bộ hồ sơ đề nghị cấp Giấy phép hoạt động theo đúng biểu mẫu Nghị định 96/2023/NĐ-CP."
  printf '%s\n' "4. [ ] Checklist chuẩn bị tiếp đoàn thẩm định Sở Y tế (PCCC, môi trường, hộp chống sốc, niêm yết giá)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
