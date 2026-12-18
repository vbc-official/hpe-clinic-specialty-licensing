<#
.SYNOPSIS
PowerShell runner for standalone skill repository hpe-clinic-specialty-licensing.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/hpe-clinic-specialty-licensing'
)

$ErrorActionPreference = 'Stop'
$SkillId = '357'
$SkillSlug = 'hpe-clinic-specialty-licensing'
$RepoUrl = 'https://github.com/vbc-official/hpe-clinic-specialty-licensing.git'

$RequiredInputs = @(
    @{ Field = 'Hình thức tổ chức & Danh mục kỹ thuật'; Detail = 'Loại hình phòng khám (Chuyên khoa đơn lẻ hay Đa khoa) và danh mục kỹ thuật chuyên môn dự kiến thực hiện.' },
    @{ Field = 'Hồ sơ nhân sự chủ chốt'; Detail = 'Giấy phép hành nghề (hoặc CCHN), bằng cấp, hợp đồng lao động và quyết định phân công Người chịu trách nhiệm chuyên môn kỹ thuật và trưởng các khoa.' },
    @{ Field = 'Mặt bằng & Hồ sơ PCCC/Môi trường'; Detail = 'Hợp đồng thuê nhà/sổ đỏ, bản vẽ mặt bằng các phòng chức năng, văn bản nghiệm thu/đủ điều kiện PCCC và hợp đồng thu gom rác thải y tế.' },
    @{ Field = 'Danh mục trang thiết bị y tế'; Detail = 'Danh sách máy móc y tế kèm hóa đơn, chứng từ nguồn gốc, số công bố/lưu hành và biên bản kiểm định/hiệu chuẩn (nếu là thiết bị X-quang, xét nghiệm).' }
)
$Checklist = @(
    'Bảng rà soát điều kiện nhân sự, bằng cấp và phân công giờ làm việc không trùng chéo.',
    'Bản vẽ sơ đồ mặt bằng phòng khám kèm danh mục trang thiết bị và chứng từ pháp lý.',
    'Bộ hồ sơ đề nghị cấp Giấy phép hoạt động theo đúng biểu mẫu Nghị định 96/2023/NĐ-CP.',
    'Checklist chuẩn bị tiếp đoàn thẩm định Sở Y tế (PCCC, môi trường, hộp chống sốc, niêm yết giá).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Chuẩn bị hồ sơ cấp Giấy phép hoạt động Phòng khám chuyên khoa và đa khoa'
            Category = 'Y tế, Dược, Mỹ phẩm, TPCN & Giáo dục'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
