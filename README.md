# Chuẩn bị hồ sơ cấp Giấy phép hoạt động Phòng khám chuyên khoa và đa khoa

> **Nhóm chuyên môn:** Y tế, Dược, Mỹ phẩm, TPCN & Giáo dục | **Kho độc lập:** `vbc-official/hpe-clinic-specialty-licensing` | **Giấy phép:** MIT

Lập kế hoạch và hoàn thiện hồ sơ xin cấp Giấy phép hoạt động khám bệnh, chữa bệnh cho Phòng khám chuyên khoa hoặc Phòng khám đa khoa theo Luật Khám bệnh, chữa bệnh 2023 và Nghị định 96/2023/NĐ-CP.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Chuẩn bị hồ sơ cấp Giấy phép hoạt động Phòng khám chuyên khoa và đa khoa** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Nhà đầu tư chuẩn bị thành lập mới Phòng khám đa khoa, Phòng khám chuyên khoa (Nội, Nhi, Da liễu, Răng Hàm Mặt, Sản, Tai Mũi Họng, Thẩm mỹ).
- Phòng khám thay đổi địa điểm, mở rộng quy mô hoặc bổ sung danh mục kỹ thuật chuyên môn cần điều chỉnh Giấy phép hoạt động.
- Cần rà soát điều kiện nhân sự (Giấy phép hành nghề, thời gian thực hành, người chịu trách nhiệm chuyên môn kỹ thuật) trước khi thuê mặt bằng.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `hpe-clinic-specialty-licensing` để thực hiện: Chuẩn bị hồ sơ cấp Giấy phép hoạt động Phòng khám chuyên khoa và đa khoa."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Chuẩn bị hồ sơ cấp Giấy phép hoạt động Phòng khám chuyên khoa và đa khoa."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Chuẩn bị hồ sơ cấp Giấy phép hoạt động Phòng khám chuyên khoa và đa khoa."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Khám bệnh, chữa bệnh số 15/2023/QH15 có hiệu lực từ ngày 01/01/2024.
- Nghị định 96/2023/NĐ-CP quy định chi tiết một số điều của Luật Khám bệnh, chữa bệnh (điều kiện cơ sở vật chất, thiết bị, nhân sự, hồ sơ cấp GPHĐ).
- Quy định về phòng cháy chữa cháy (PCCC) và bảo vệ môi trường / xử lý chất thải y tế tại cơ sở khám bệnh, chữa bệnh.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Hình thức tổ chức & Danh mục kỹ thuật** | Loại hình phòng khám (Chuyên khoa đơn lẻ hay Đa khoa) và danh mục kỹ thuật chuyên môn dự kiến thực hiện. |
| **Hồ sơ nhân sự chủ chốt** | Giấy phép hành nghề (hoặc CCHN), bằng cấp, hợp đồng lao động và quyết định phân công Người chịu trách nhiệm chuyên môn kỹ thuật và trưởng các khoa. |
| **Mặt bằng & Hồ sơ PCCC/Môi trường** | Hợp đồng thuê nhà/sổ đỏ, bản vẽ mặt bằng các phòng chức năng, văn bản nghiệm thu/đủ điều kiện PCCC và hợp đồng thu gom rác thải y tế. |
| **Danh mục trang thiết bị y tế** | Danh sách máy móc y tế kèm hóa đơn, chứng từ nguồn gốc, số công bố/lưu hành và biên bản kiểm định/hiệu chuẩn (nếu là thiết bị X-quang, xét nghiệm). |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Hình thức tổ chức & Danh mục kỹ thuật": "<Loại hình phòng khám (Chuyên khoa đơn lẻ hay Đa >",
  "Hồ sơ nhân sự chủ chốt": "<Giấy phép hành nghề (hoặc CCHN), bằng cấp, hợp đ>",
  "Mặt bằng & Hồ sơ PCCC/Môi trường": "<Hợp đồng thuê nhà/sổ đỏ, bản vẽ mặt bằng các phò>",
  "Danh mục trang thiết bị y tế": "<Danh sách máy móc y tế kèm hóa đơn, chứng từ ngu>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kiểm tra điều kiện nhân sự và phạm vi hành nghề
  - Xác minh Người chịu trách nhiệm chuyên môn kỹ thuật phải có Giấy phép hành nghề đúng chuyên khoa, kinh nghiệm hành nghề tối thiểu theo quy định (thường >= 36 tháng) và làm việc toàn thời gian.
  - Lập danh sách đăng ký người hành nghề tại cơ sở, kiểm tra không trùng lặp giờ làm việc với bệnh viện/phòng khám khác nếu làm ngoài giờ.

### Bước 2: Thiết kế mặt bằng và đáp ứng điều kiện PCCC - Môi trường
  - Bố trí các phòng chức năng tách biệt, đủ diện tích tối thiểu theo Nghị định 96/2023/NĐ-CP (phòng khám, phòng thủ thuật, khu vực tiệt khuẩn, phòng chờ, kho rác thải y tế).
  - Hoàn thiện hệ thống xử lý nước thải y tế đạt chuẩn, ký hợp đồng thu gom chất thải y tế nguy hại và hoàn tất hồ sơ PCCC theo quy mô tòa nhà.

### Bước 3: Xây dựng Danh mục kỹ thuật và Quy trình chuyên môn
  - Chọn lọc Danh mục kỹ thuật phù hợp với năng lực bác sĩ và trang thiết bị hiện có tại phòng khám để đề nghị Sở Y tế phê duyệt.
  - Chuẩn bị tủ thuốc cấp cứu chống sốc phản vệ (theo Thông tư 51/2017/TT-BYT) và bộ phác đồ xử trí cấp cứu tại phòng khám.

### Bước 4: Nộp hồ sơ đề nghị cấp Giấy phép hoạt động tại Sở Y tế
  - Tổng hợp Đơn đề nghị (Mẫu theo Nghị định 96/2023/NĐ-CP), bản sao Giấy ĐKKD/Đầu tư, hồ sơ nhân sự, kê khai cơ sở vật chất - thiết bị và danh mục kỹ thuật.
  - Nộp hồ sơ trực tuyến/trực tiếp tại Sở Y tế tỉnh/thành phố và nộp phí thẩm định cấp giấy phép hoạt động.

### Bước 5: Tiếp đoàn thẩm định thực tế và nhận Giấy phép hoạt động
  - Chuẩn bị hiện trường phòng khám sạch sẽ, niêm yết bảng giá dịch vụ, thời gian làm việc, biển hiệu đúng quy cách và toàn bộ nhân sự chủ chốt có mặt khi đoàn thẩm định kiểm tra.
  - Khắc phục nhanh các kiến nghị của đoàn thẩm định (nếu có) để được cấp Giấy phép hoạt động trước khi chính thức tiếp nhận bệnh nhân.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Nguyên tắc 3 khớp đồng bộ: Phạm vi chuyên môn của Bác sĩ + Trang thiết bị y tế hiện có + Diện tích/công năng phòng phải khớp 100% với Danh mục kỹ thuật xin phép.
- Người chịu trách nhiệm chuyên môn kỹ thuật của một cơ sở khám chữa bệnh không được đồng thời đứng tên chịu trách nhiệm chuyên môn cho cơ sở thứ hai.
- Biển hiệu phòng khám bắt buộc có: Tên đầy đủ theo GPHĐ, Số GPHĐ, Địa chỉ, Số điện thoại, Thời gian làm việc hàng ngày.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Ký hợp đồng thuê mặt bằng ở chung cư không có chức năng thương mại/y tế hoặc mặt bằng không thể lắp đặt hệ thống xử lý nước thải y tế.
- [!] Đăng ký bác sĩ đứng tên nhưng bác sĩ đang làm cơ hữu toàn thời gian tại bệnh viện công lập mà chưa có văn bản đồng ý làm ngoài giờ hoặc bị trùng lịch trực.
- [!] Thiếu hộp thuốc chống sốc phản vệ hoặc thiếu hợp đồng thu gom rác thải y tế nguy hại tại thời điểm đoàn Sở Y tế xuống thẩm định.

### Checklist đầu ra bắt buộc
- [ ] Bảng rà soát điều kiện nhân sự, bằng cấp và phân công giờ làm việc không trùng chéo.
- [ ] Bản vẽ sơ đồ mặt bằng phòng khám kèm danh mục trang thiết bị và chứng từ pháp lý.
- [ ] Bộ hồ sơ đề nghị cấp Giấy phép hoạt động theo đúng biểu mẫu Nghị định 96/2023/NĐ-CP.
- [ ] Checklist chuẩn bị tiếp đoàn thẩm định Sở Y tế (PCCC, môi trường, hộp chống sốc, niêm yết giá).

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/hpe-clinic-specialty-licensing.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\hpe-clinic-specialty-licensing` (Windows) hoặc `~/.gemini/config/plugins/hpe-clinic-specialty-licensing` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/hpe-clinic-specialty-licensing/` vào `.agents/skills/hpe-clinic-specialty-licensing` hoặc `.claude/skills/hpe-clinic-specialty-licensing`.

### Cấu trúc tệp trong Repository
```text
hpe-clinic-specialty-licensing/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/hpe-clinic-specialty-licensing/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
