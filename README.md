# Git Tutor — Webapp

Học Git tiếng Việt một cách trực quan. Là webapp tĩnh, không cần backend, không cần build, chỉ HTML/CSS/JS thuần.

## Tính năng

- 9 chương đầy đủ (giới thiệu, luồng 4 khu vực, lệnh, nhánh, merge/rebase, quy trình team, sandbox, bài tập, sửa lỗi)
- Sandbox terminal giả lập Git, gõ lệnh thử an toàn
- Tìm kiếm full-text trong toàn bộ tài liệu (`Ctrl+K`)
- Tiến độ bài tập lưu trong trình duyệt (localStorage)
- Deep link: mỗi chương có URL riêng, chia sẻ được (ví dụ `your-site.com/#rebase`)
- Responsive: dùng được trên cả máy tính lẫn điện thoại

## Cách chạy thử trên máy

Vì là webapp tĩnh, có nhiều cách:

### Cách 1 — Mở trực tiếp (đơn giản nhất)

Double-click vào `index.html`. Mọi tính năng đều chạy. Hạn chế nhỏ: vài trình duyệt sẽ chặn font khi mở file local — nếu bị lỗi font, dùng cách 2.

### Cách 2 — Chạy server local

Cần Python (hầu như máy nào cũng có):

```bash
cd git-tutor-web
python3 -m http.server 8080
# Hoặc nếu chỉ có Python 2: python -m SimpleHTTPServer 8080
```

Mở trình duyệt: `http://localhost:8080`

Hoặc dùng Node.js:

```bash
npx serve .
```

## Cách deploy online (chọn 1 trong 3)

### A. GitHub Pages — Miễn phí, dễ nhất

1. Tạo repo mới trên GitHub, đặt tên `git-tutor` (hoặc gì tùy thích)
2. Upload toàn bộ file trong thư mục này lên repo
3. Vào **Settings** → **Pages**
4. Chọn nguồn **Deploy from a branch** → `main` → `/ (root)` → Save
5. Đợi 1-2 phút, GitHub sẽ cho URL kiểu `https://username.github.io/git-tutor/`

Chia sẻ URL này cho ai cũng được, mở là dùng.

### B. Netlify — Drag & drop, không cần Git

1. Truy cập [app.netlify.com](https://app.netlify.com) (đăng ký miễn phí)
2. Kéo thả thư mục `git-tutor-web` vào trang Sites
3. Netlify cho URL ngay lập tức, kiểu `your-app.netlify.app`
4. Đổi tên trong Site settings → Change site name nếu muốn URL đẹp hơn

### C. Vercel — Tương tự Netlify

1. [vercel.com](https://vercel.com) → Import project hoặc drag-drop
2. Output URL dạng `your-app.vercel.app`

### D. Host trên server riêng

Bất kỳ web server nào cũng được (Nginx, Apache, Caddy...). Chỉ cần serve thư mục này như static files là xong. Không có cấu hình đặc biệt.

## Cấu trúc thư mục

```
git-tutor-web/
├── index.html        # giao diện chính
├── app.js            # logic + sandbox terminal
├── styles/
│   └── main.css      # phong cách dark mode + responsive
└── README.md         # file này
```

## Tùy chỉnh nội dung

Mở `app.js`, sửa các mảng ở đầu file:
- `COMMANDS` — danh sách 10 lệnh
- `WORKFLOW_STEPS` — quy trình team
- `EXERCISES` — bài tập
- `FIXES` — tình huống sửa lỗi

Heading và đoạn giải thích nằm trực tiếp trong `index.html`.

## Tương thích trình duyệt

Chạy được trên Chrome / Edge / Firefox / Safari các phiên bản 2 năm gần đây. Trên điện thoại Android và iOS đều OK.
