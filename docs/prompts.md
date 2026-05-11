# Prompts đã dùng — Tuần 1

> Lưu tất cả prompt theo khung: **Role → Task → Constraints → Inputs → Output → Evaluation**

---

## Prompt 1 — Vẽ sơ đồ kiến trúc Full-Stack

**Công cụ:** Claude Code

| Trường | Nội dung |
|--------|----------|
| **Role** | Bạn là kiến trúc sư phần mềm fullstack có 10 năm kinh nghiệm |
| **Task** | Vẽ sơ đồ kiến trúc hệ thống full-stack bằng Mermaid |
| **Constraints** | Phải có đủ 6 khối: Next.js, NestJS, PostgreSQL, Redis, MinIO, GitLab CI/CD. Có luồng auth JWT và upload file |
| **Inputs** | Stack: Next.js ≥ 14, NestJS ≥ 10, PostgreSQL 15, Redis 7, MinIO, GitLab CI |
| **Output** | File `.mmd` Mermaid graph TD với comment giải thích từng luồng |
| **Evaluation** | Diagram render được, đủ 6 khối, luồng request logic đúng |

**Ghi chú:** AI sinh ra diagram cơ bản, tự chỉnh thêm comment tiếng Việt và màu sắc.

---

## Prompt 2 — Tạo skeleton utils + test

**Công cụ:** Claude Code / Copilot

| Trường | Nội dung |
|--------|----------|
| **Role** | Bạn là senior TypeScript developer |
| **Task** | Tạo file `src/utils.ts` với 3 hàm tiện ích và file test tương ứng |
| **Constraints** | TypeScript strict mode, có JSDoc, xử lý edge cases (TypeError), test với Vitest |
| **Inputs** | Hàm cần tạo: `capitalize(string)`, `sumAll(number[])`, `uniq<T>(T[])` |
| **Output** | `src/utils.ts` + `test/utils.test.ts` với ≥ 6 test cases, pass 100% |
| **Evaluation** | `npm test` xanh, coverage ≥ 60%, eslint 0 lỗi |

**Ghi chú:** AI sinh khung hàm, tự thêm test case cho edge case TypeError và mảng rỗng.

---

## Prompt 3 — Review checklist MR

**Công cụ:** Claude Code

| Trường | Nội dung |
|--------|----------|
| **Role** | Bạn là code reviewer kinh nghiệm, quan tâm security và maintainability |
| **Task** | Tạo checklist review MR cho endpoint REST mới |
| **Constraints** | Checklist phải bao gồm: correctness, security, performance, test coverage, documentation |
| **Inputs** | MR thêm endpoint `POST /tasks` với auth guard |
| **Output** | Danh sách checkbox markdown có thể tick, nhóm theo category |
| **Evaluation** | Checklist đủ 5 nhóm, mỗi nhóm ≥ 3 mục, không trùng lặp |

**Ghi chú:** Dùng checklist này cho tất cả MR từ tuần 4 trở đi.

---

## Template prompt trống (copy để dùng)

```
Role: ...
Task: ...
Constraints: ...
Inputs: ...
Output: ...
Evaluation: ...
```
