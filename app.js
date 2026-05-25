// ============================================
// DATA
// ============================================

const COMMANDS = [
  {
    name: 'git status',
    desc: 'Xem file nào đang thay đổi',
    detail: 'Lệnh chạy đầu tiên khi muốn biết tình hình. Hiển thị: file nào đã sửa nhưng chưa add, file nào đã ở staging, có đang sau remote bao nhiêu commit. Gõ git status thường xuyên là thói quen tốt — giống "kiểm tra trước khi làm gì tiếp".',
    example: 'git status'
  },
  {
    name: 'git add <file>',
    desc: 'Đưa file vào staging area',
    detail: 'Đưa file từ working dir vào staging, chuẩn bị cho commit. Vài cách dùng phổ biến:',
    example: 'git add file.js        # 1 file\ngit add src/           # 1 thư mục\ngit add .              # tất cả'
  },
  {
    name: 'git commit -m "..."',
    desc: 'Lưu lại snapshot với mô tả',
    detail: 'Tạo một "snapshot" trong lịch sử. Message phải rõ ràng — sau này đọc log mới hiểu mình đã làm gì.',
    example: '# tốt\ngit commit -m "sửa lỗi đăng nhập khi mật khẩu có dấu"\n\n# tệ\ngit commit -m "fix"'
  },
  {
    name: 'git push',
    desc: 'Đẩy commit lên remote',
    detail: 'Đẩy các commit từ local lên remote. Lần đầu push một nhánh mới phải thêm -u để liên kết:',
    example: '# lần đầu của nhánh mới\ngit push -u origin feature/login\n\n# từ lần 2 trở đi\ngit push'
  },
  {
    name: 'git pull',
    desc: 'Lấy code mới từ remote',
    detail: 'Thực chất là git fetch + git merge. Lấy code mới từ remote và tự động merge vào nhánh hiện tại. Nếu có người sửa cùng file, sẽ bị conflict — phải sửa thủ công.',
    example: 'git pull origin main'
  },
  {
    name: 'git clone <url>',
    desc: 'Tải repo về máy lần đầu',
    detail: 'Tải toàn bộ repo (kèm lịch sử) từ remote về máy. Chỉ làm 1 lần khi bắt đầu. URL lấy từ GitHub bằng nút "Code" → copy.',
    example: 'git clone https://github.com/user/project.git'
  },
  {
    name: 'git log',
    desc: 'Xem lịch sử commit',
    detail: 'Xem lịch sử commit. Có nhiều flag hữu ích:',
    example: 'git log                    # đầy đủ\ngit log --oneline          # gọn 1 dòng\ngit log --graph --all      # dạng cây\ngit log -5                 # 5 commit gần nhất'
  },
  {
    name: 'git diff',
    desc: 'Xem thay đổi chi tiết',
    detail: 'Hiển thị từng dòng đã thay đổi. Đọc diff trước khi commit là thói quen rất tốt — tránh commit nhầm.',
    example: 'git diff                   # working vs commit cuối\ngit diff --staged          # phần đã add\ngit diff main feature      # so 2 nhánh'
  },
  {
    name: 'git branch',
    desc: 'Quản lý nhánh',
    detail: 'Liệt kê và quản lý nhánh. Nhánh hiện tại có dấu *.',
    example: 'git branch                 # liệt kê local\ngit branch -a              # cả local & remote\ngit branch -d feature      # xóa nhánh\ngit branch -m old-name new # đổi tên'
  },
  {
    name: 'git checkout -b <name>',
    desc: 'Tạo và chuyển nhánh',
    detail: 'Lệnh đa năng. Git mới có git switch và git restore thay thế, cụ thể hơn — cũng dùng được.',
    example: 'git checkout -b feature/x  # tạo + chuyển\ngit checkout main          # chuyển sang nhánh có sẵn\ngit checkout -- file.js    # bỏ thay đổi 1 file'
  }
];

const WORKFLOW_STEPS = [
  {
    title: 'Cập nhật main mới nhất',
    code: 'git checkout main\ngit pull',
    note: 'Luôn bắt đầu từ code mới nhất, tránh xung đột về sau.'
  },
  {
    title: 'Tạo nhánh mới cho task',
    code: 'git checkout -b feature/ten-tinh-nang',
    note: 'Đặt tên rõ ràng: feature/, bugfix/, hotfix/...'
  },
  {
    title: 'Code và commit nhỏ, thường xuyên',
    code: 'git add .\ngit commit -m "mô tả rõ ràng việc đã làm"',
    note: 'Commit nhỏ dễ review, dễ rollback nếu cần.'
  },
  {
    title: 'Đẩy lên remote',
    code: 'git push -u origin feature/ten-tinh-nang',
    note: 'Lần đầu thêm -u, lần sau chỉ cần git push.'
  },
  {
    title: 'Tạo Pull Request trên GitHub',
    code: '(làm trên giao diện web của GitHub)',
    note: 'Đồng nghiệp review, comment, rồi mới merge.'
  },
  {
    title: 'Sau khi merge, xóa nhánh cũ',
    code: 'git checkout main\ngit pull\ngit branch -d feature/ten-tinh-nang',
    note: 'Giữ repo gọn gàng, không tích tụ nhánh cũ.'
  }
];

const EXERCISES = {
  '1': [
    'Tạo thư mục mới: <code>mkdir my-project && cd my-project</code>',
    'Khởi tạo Git: <code>git init</code>',
    'Tạo file <code>README.md</code> với nội dung "Dự án đầu tiên"',
    'Kiểm tra trạng thái: <code>git status</code> — file đang ở đâu?',
    'Thêm file vào staging: <code>git add README.md</code>',
    'Commit: <code>git commit -m "khởi tạo dự án"</code>',
    'Xem lịch sử: <code>git log --oneline</code>'
  ],
  '2': [
    'Tạo nhánh mới: <code>git checkout -b feature/them-noi-dung</code>',
    'Sửa file <code>README.md</code>, thêm vài dòng',
    'Add và commit: <code>git add . && git commit -m "thêm nội dung"</code>',
    'Chuyển về main: <code>git checkout main</code>',
    'Merge nhánh feature: <code>git merge feature/them-noi-dung</code>',
    'Xem lịch sử: <code>git log --oneline --graph --all</code>',
    'Xóa nhánh đã merge: <code>git branch -d feature/them-noi-dung</code>'
  ],
  '3': [
    'Tạo tài khoản GitHub (nếu chưa có)',
    'Tạo repo mới trên GitHub (không tích "Add README")',
    'Copy URL repo (nút Code → HTTPS)',
    'Thêm remote: <code>git remote add origin &lt;url&gt;</code>',
    'Đổi tên nhánh chính: <code>git branch -M main</code>',
    'Push lên: <code>git push -u origin main</code>',
    'Refresh GitHub, kiểm tra code đã xuất hiện'
  ],
  '4': [
    '<strong>Phần A — Merge thường:</strong> Tạo nhánh <code>feature/A</code>, sửa file, commit 2 lần',
    'Quay về main: <code>git checkout main</code>, sửa file khác, commit 1 lần',
    'Merge: <code>git merge feature/A</code>',
    'Xem lịch sử dạng cây: <code>git log --oneline --graph --all</code> — quan sát commit MERGE',
    '<strong>Phần B — Rebase:</strong> Tạo nhánh mới <code>feature/B</code> từ main, sửa file, commit 2 lần',
    'Quay về main, commit thêm 1 lần để main "đi xa hơn"',
    'Quay lại feature/B: <code>git checkout feature/B</code>',
    'Rebase: <code>git rebase main</code>',
    'Xem lịch sử: <code>git log --oneline --graph --all</code> — quan sát lịch sử thẳng',
    '<strong>So sánh:</strong> commit MERGE ở phần A có còn không? Hash commit của feature/B có giống ban đầu không?',
    '<strong>Squash merge:</strong> Tạo <code>feature/C</code>, commit nhiều lần với message kiểu "fix typo", "fix again"',
    'Về main, dùng <code>git merge --squash feature/C</code> rồi <code>git commit -m "feature C hoàn chỉnh"</code>',
    'Xem log: tất cả commit nhỏ đã gộp thành 1 commit duy nhất'
  ]
};

const FIXES = [
  {
    q: 'Lỡ sửa file nhưng muốn bỏ thay đổi',
    cmd: 'git restore <tên-file>',
    note: 'Đưa file về trạng thái commit gần nhất. Cẩn thận, mất hết phần đã sửa.'
  },
  {
    q: 'Đã git add nhưng muốn bỏ ra khỏi staging',
    cmd: 'git restore --staged <tên-file>',
    note: 'File vẫn còn thay đổi, chỉ rời khỏi vùng staging.'
  },
  {
    q: 'Commit nhầm message, chưa push',
    cmd: 'git commit --amend -m "message mới"',
    note: 'Sửa message của commit gần nhất. Chỉ dùng khi CHƯA push lên remote.'
  },
  {
    q: 'Quên thêm file vào commit vừa rồi',
    cmd: 'git add <file>\ngit commit --amend --no-edit',
    note: 'Thêm file vào commit cũ, giữ nguyên message.'
  },
  {
    q: 'Đang dở việc nhưng cần chuyển nhánh gấp',
    cmd: 'git stash         # cất tạm\ngit stash pop     # lấy lại sau',
    note: 'Stash là "tủ tạm" để cất thay đổi chưa commit.'
  },
  {
    q: 'Pull bị conflict',
    cmd: '# mở file có dấu <<<<<<<\n# chọn phần giữ lại, xóa dấu\ngit add <file>\ngit commit',
    note: 'Git đánh dấu <<<<<<< HEAD và >>>>>>> để bạn chọn phần giữ lại.'
  },
  {
    q: 'Đang merge bị conflict, muốn hủy giữa chừng',
    cmd: 'git merge --abort',
    note: 'Quay về trạng thái trước khi chạy git merge. An toàn 100%, không mất commit.'
  },
  {
    q: 'Đã sửa xong conflict, làm gì tiếp',
    cmd: 'git add <file-đã-sửa>\ngit merge --continue   # nếu đang merge\ngit rebase --continue  # nếu đang rebase',
    note: 'Gõ git status trước để biết đang merge hay rebase.'
  },
  {
    q: 'Muốn quay về commit cũ (chưa push)',
    cmd: 'git reset --soft HEAD~1     # giữ code\ngit reset --hard HEAD~1     # XÓA code',
    note: '--soft bỏ commit nhưng giữ code. --hard XÓA HẲN, cẩn thận!'
  },
  {
    q: 'Lỡ commit file không nên (mật khẩu, file lớn)',
    cmd: 'git reset --soft HEAD~1\n# sửa, xóa file, thêm vào .gitignore\ngit add .\ngit commit',
    note: 'Nếu đã push, phải dùng lệnh phức tạp hơn — hỏi đồng nghiệp.'
  },
  {
    q: 'Xóa nhầm nhánh, muốn khôi phục',
    cmd: 'git reflog                  # tìm commit cuối của nhánh\ngit checkout -b <tên> <hash>',
    note: 'Reflog là "siêu lịch sử" — Git lưu mọi hành động trong ~90 ngày.'
  },
  {
    q: 'Rebase đang chạy bị conflict, muốn hủy',
    cmd: 'git rebase --abort',
    note: 'Quay về trạng thái trước khi rebase. An toàn.'
  },
  {
    q: 'Rebase xong nhưng nhánh đã từng push, push lại bị từ chối',
    cmd: 'git push --force-with-lease',
    note: '--force-with-lease an toàn hơn --force: không đè lên commit người khác push sau bạn. CHỈ dùng trên nhánh cá nhân.'
  }
];

// ============================================
// MOBILE MENU TOGGLE
// ============================================

const menuToggle = document.getElementById('menu-toggle');
const backdrop = document.getElementById('backdrop');
const sidebar = document.querySelector('.sidebar');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    sidebar.classList.add('open');
    backdrop.classList.add('open');
  });
}

if (backdrop) {
  backdrop.addEventListener('click', () => {
    sidebar.classList.remove('open');
    backdrop.classList.remove('open');
  });
}

// ============================================
// NAVIGATION
// ============================================

const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');

// Detect file:// protocol để tắt history API (gây lỗi trên một số trình duyệt)
const IS_FILE_PROTOCOL = window.location.protocol === 'file:';

function navigateToPage(pageKey, updateHash = true) {
  const navItem = document.querySelector(`.nav-item[data-page="${pageKey}"]`);
  if (!navItem) return;
  navItems.forEach(n => n.classList.remove('active'));
  navItem.classList.add('active');
  pages.forEach(p => p.classList.remove('active'));
  const page = document.getElementById('page-' + pageKey);
  if (page) page.classList.add('active');
  const main = document.querySelector('.main');
  if (main) main.scrollTop = 0;

  // Tự đóng sidebar trên mobile sau khi chọn
  if (window.innerWidth <= 720 && sidebar) {
    sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
  }

  // Cập nhật URL hash — bọc try/catch vì một số trình duyệt
  // chặn history API trên file:// protocol
  if (updateHash && !IS_FILE_PROTOCOL) {
    try {
      if (window.location.hash !== '#' + pageKey) {
        history.replaceState(null, '', '#' + pageKey);
      }
    } catch (e) {
      // Ignore — navigation vẫn hoạt động bình thường
    }
  }
}

navItems.forEach(item => {
  item.addEventListener('click', () => {
    navigateToPage(item.dataset.page);
  });
});

// Deep link: mở trang theo URL hash (chỉ khi không phải file://)
function initPageFromHash() {
  if (IS_FILE_PROTOCOL) return;
  const hash = window.location.hash.replace('#', '');
  if (hash && document.getElementById('page-' + hash)) {
    navigateToPage(hash, false);
  }
}
if (!IS_FILE_PROTOCOL) {
  window.addEventListener('hashchange', initPageFromHash);
  initPageFromHash();
}

// Link điều hướng nội bộ (data-goto)
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-goto]');
  if (!target) return;
  e.preventDefault();
  navigateToPage(target.dataset.goto);
});

// ============================================
// SEARCH
// ============================================

// ============================================
// SEARCH — Full-text search trong toàn bộ nội dung
// ============================================

const searchInput = document.getElementById('search');
const searchResults = document.getElementById('search-results');
const searchClear = document.getElementById('search-clear');

// Map data-page → tên chương hiển thị
const PAGE_NAMES = {
  intro:     'Git là gì',
  flow:      'Luồng 4 khu vực',
  commands:  '10 lệnh cơ bản',
  branch:    'Nhánh & merge',
  rebase:    'Merge vs Rebase',
  workflow:  'Quy trình team',
  sandbox:   'Sandbox luyện tập',
  exercises: 'Bài tập',
  fix:       'Sửa lỗi thường gặp'
};

// Xây chỉ mục tìm kiếm: với mỗi page, lấy tất cả heading + đoạn text
// Mỗi entry: { page, type, title, text, element }
let searchIndex = [];

function buildSearchIndex() {
  searchIndex = [];
  Object.keys(PAGE_NAMES).forEach(pageKey => {
    const page = document.getElementById('page-' + pageKey);
    if (!page) return;

    // Heading h1, h2, h3
    page.querySelectorAll('h1, h2, h3').forEach(el => {
      const text = el.textContent.trim();
      if (!text) return;
      searchIndex.push({
        page: pageKey,
        type: 'heading',
        level: el.tagName.toLowerCase(),
        title: text,
        text: text,
        element: el
      });
    });

    // Paragraph, list items, callout
    page.querySelectorAll('p, li, .callout, .step-title, .task-text, .cmd-card-name, .cmd-card-desc, .fix-q, .step-note').forEach(el => {
      const text = el.textContent.trim();
      if (!text || text.length < 4) return;
      // Tìm heading cha gần nhất để hiện ngữ cảnh
      let parent = el.previousElementSibling;
      let context = '';
      while (parent) {
        if (/^h[123]$/i.test(parent.tagName)) {
          context = parent.textContent.trim();
          break;
        }
        parent = parent.previousElementSibling;
      }
      searchIndex.push({
        page: pageKey,
        type: 'text',
        title: context || PAGE_NAMES[pageKey],
        text: text,
        element: el
      });
    });

    // Code blocks
    page.querySelectorAll('.code-block').forEach(el => {
      const text = el.textContent.replace(/Sao chép/g, '').trim();
      if (!text) return;
      let parent = el.previousElementSibling;
      let context = '';
      while (parent) {
        if (/^h[123]$/i.test(parent.tagName)) {
          context = parent.textContent.trim();
          break;
        }
        parent = parent.previousElementSibling;
      }
      searchIndex.push({
        page: pageKey,
        type: 'code',
        title: context || PAGE_NAMES[pageKey],
        text: text,
        element: el
      });
    });
  });
}

// Hàm escape regex
function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Highlight đoạn text khớp với query
function highlightMatch(text, query, maxLen = 90) {
  if (!query) return escapeHtml(text);
  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const idx = lowerText.indexOf(lowerQuery);
  if (idx === -1) return escapeHtml(text.substring(0, maxLen));

  // Cắt context xung quanh match
  const before = Math.max(0, idx - 30);
  const after = Math.min(text.length, idx + query.length + 60);
  let snippet = text.substring(before, after);
  if (before > 0) snippet = '…' + snippet;
  if (after < text.length) snippet = snippet + '…';

  const escaped = escapeHtml(snippet);
  const re = new RegExp(escapeRegex(query), 'gi');
  return escaped.replace(re, m => `<mark>${m}</mark>`);
}

let currentResults = [];
let focusedIdx = -1;

function performSearch(query) {
  query = query.trim();
  if (!query) {
    searchResults.classList.remove('open');
    currentResults = [];
    return;
  }

  if (searchIndex.length === 0) buildSearchIndex();

  const lower = query.toLowerCase();
  const matches = [];

  searchIndex.forEach(entry => {
    const lowerText = entry.text.toLowerCase();
    if (!lowerText.includes(lower)) return;

    // Tính điểm ưu tiên
    let score = 0;
    if (entry.type === 'heading') score += 100;
    if (entry.level === 'h1') score += 50;
    else if (entry.level === 'h2') score += 30;
    else if (entry.level === 'h3') score += 20;
    // Match ở đầu chuỗi cao điểm hơn
    if (lowerText.indexOf(lower) === 0) score += 20;
    // Heading ngắn ưu tiên
    if (entry.type === 'heading' && entry.text.length < 40) score += 10;
    // Code khớp cũng quan trọng
    if (entry.type === 'code') score += 15;

    matches.push({ ...entry, score });
  });

  // Sort theo score giảm dần
  matches.sort((a, b) => b.score - a.score);

  // Giới hạn 25 kết quả, gom theo page
  currentResults = matches.slice(0, 25);
  focusedIdx = -1;
  renderResults(query);
}

function renderResults(query) {
  if (currentResults.length === 0) {
    searchResults.innerHTML = `
      <div class="search-result-empty">
        Không tìm thấy <code>${escapeHtml(query)}</code><br>
        <span style="font-size: 11px;">Thử từ khóa ngắn hơn, ví dụ: <code>rebase</code>, <code>commit</code>, <code>conflict</code></span>
      </div>`;
    searchResults.classList.add('open');
    return;
  }

  // Gom kết quả theo page
  const byPage = {};
  currentResults.forEach((r, i) => {
    if (!byPage[r.page]) byPage[r.page] = [];
    byPage[r.page].push({ ...r, _idx: i });
  });

  let html = '';
  Object.keys(byPage).forEach(pageKey => {
    html += `<div class="search-result-section">`;
    html += `<div class="search-result-label">${PAGE_NAMES[pageKey]}</div>`;
    byPage[pageKey].forEach(r => {
      const typeIcon = r.type === 'heading' ? '§' : r.type === 'code' ? '⟨/⟩' : '¶';
      const titleHl = r.type === 'heading' ? highlightMatch(r.text, query, 60) : escapeHtml(r.title);
      const contextHl = r.type === 'heading' ? '' : highlightMatch(r.text, query, 90);
      html += `
        <div class="search-result-item" data-idx="${r._idx}">
          <div class="search-result-title"><span class="search-result-meta">${typeIcon}</span> ${titleHl}</div>
          ${contextHl ? `<div class="search-result-context">${contextHl}</div>` : ''}
        </div>`;
    });
    html += `</div>`;
  });

  searchResults.innerHTML = html;
  searchResults.classList.add('open');

  // Gắn click cho từng result
  searchResults.querySelectorAll('.search-result-item').forEach(item => {
    item.addEventListener('click', () => {
      const idx = parseInt(item.dataset.idx);
      jumpToResult(currentResults[idx], searchInput.value.trim());
    });
  });
}

function updateFocusedResult() {
  const items = searchResults.querySelectorAll('.search-result-item');
  items.forEach((it, i) => it.classList.toggle('focused', i === focusedIdx));
  if (focusedIdx >= 0 && items[focusedIdx]) {
    items[focusedIdx].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
}

function jumpToResult(result, query) {
  // Chuyển sang đúng page
  const navItem = document.querySelector(`.nav-item[data-page="${result.page}"]`);
  if (navItem) navItem.click();

  // Đợi page render, rồi scroll đến element và highlight
  setTimeout(() => {
    const el = result.element;
    if (!el) return;

    // Highlight tất cả các từ khớp trong element (và 2 element kế tiếp để có ngữ cảnh)
    if (query) {
      highlightInPage(query, result.page);
    }

    // Scroll
    const main = document.querySelector('.main');
    const elTop = el.getBoundingClientRect().top + main.scrollTop;
    main.scrollTo({ top: elTop - 80, behavior: 'smooth' });

    // Flash hiệu ứng
    el.classList.add('search-target-flash');
    setTimeout(() => el.classList.remove('search-target-flash'), 1700);
  }, 100);

  // Đóng popup
  searchResults.classList.remove('open');
}

// Highlight tất cả các text node trong page khớp với query
function highlightInPage(query, pageKey) {
  // Gỡ highlight cũ trước
  clearHighlights();
  if (!query || query.length < 2) return;

  const page = document.getElementById('page-' + pageKey);
  if (!page) return;

  const re = new RegExp(escapeRegex(query), 'gi');
  const walker = document.createTreeWalker(
    page,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: (node) => {
        // Bỏ qua text trong style/script
        const p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (['SCRIPT', 'STYLE', 'BUTTON'].includes(p.tagName)) return NodeFilter.FILTER_REJECT;
        if (p.classList.contains('copy-btn')) return NodeFilter.FILTER_REJECT;
        if (!node.textContent.toLowerCase().includes(query.toLowerCase())) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    }
  );

  const nodes = [];
  let n;
  while (n = walker.nextNode()) nodes.push(n);

  nodes.forEach(node => {
    const text = node.textContent;
    const frag = document.createDocumentFragment();
    let lastIdx = 0;
    let match;
    re.lastIndex = 0;
    while ((match = re.exec(text)) !== null) {
      if (match.index > lastIdx) {
        frag.appendChild(document.createTextNode(text.substring(lastIdx, match.index)));
      }
      const mark = document.createElement('mark');
      mark.className = 'search-hl';
      mark.textContent = match[0];
      frag.appendChild(mark);
      lastIdx = match.index + match[0].length;
    }
    if (lastIdx < text.length) {
      frag.appendChild(document.createTextNode(text.substring(lastIdx)));
    }
    node.parentNode.replaceChild(frag, node);
  });
}

function clearHighlights() {
  document.querySelectorAll('mark.search-hl').forEach(m => {
    const text = document.createTextNode(m.textContent);
    m.parentNode.replaceChild(text, m);
    // Bình thường hóa để gộp text node lại
  });
  document.querySelectorAll('.page').forEach(p => p.normalize());
}

// Event listeners
let searchDebounce;
searchInput.addEventListener('input', (e) => {
  clearTimeout(searchDebounce);
  searchDebounce = setTimeout(() => performSearch(e.target.value), 80);
});

searchInput.addEventListener('focus', () => {
  if (searchInput.value.trim()) performSearch(searchInput.value);
});

// Phím tắt: Enter mở kết quả đầu tiên, Esc đóng, ↑↓ chọn
searchInput.addEventListener('keydown', (e) => {
  const items = searchResults.querySelectorAll('.search-result-item');
  if (e.key === 'Escape') {
    if (searchResults.classList.contains('open')) {
      searchResults.classList.remove('open');
    } else {
      searchInput.value = '';
      clearHighlights();
    }
    searchInput.blur();
  } else if (e.key === 'Enter') {
    e.preventDefault();
    const idx = focusedIdx >= 0 ? focusedIdx : 0;
    if (currentResults[idx]) jumpToResult(currentResults[idx], searchInput.value.trim());
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    focusedIdx = Math.min(focusedIdx + 1, items.length - 1);
    updateFocusedResult();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    focusedIdx = Math.max(focusedIdx - 1, 0);
    updateFocusedResult();
  }
});

// Nút xóa search
searchClear.addEventListener('click', () => {
  searchInput.value = '';
  searchResults.classList.remove('open');
  clearHighlights();
  searchInput.focus();
});

// Click ngoài để đóng popup
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-box')) {
    searchResults.classList.remove('open');
  }
});

// Phím tắt Ctrl+K / Cmd+K để focus search
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  }
});

// Khi chuyển page (click sidebar), xóa highlight nếu có
navItems.forEach(item => {
  item.addEventListener('click', () => {
    setTimeout(clearHighlights, 50);
  });
});

// Build chỉ mục lần đầu sau khi DOM render xong (sau các script khác đã chạy)
setTimeout(buildSearchIndex, 200);

// ============================================
// RENDER COMMANDS
// ============================================

const cmdGrid = document.getElementById('cmd-grid');
COMMANDS.forEach((cmd, i) => {
  const card = document.createElement('div');
  card.className = 'cmd-card';
  card.dataset.index = i;
  card.innerHTML = `
    <div class="cmd-card-name">${cmd.name}</div>
    <div class="cmd-card-desc">${cmd.desc}</div>
    <div class="cmd-card-toggle">▾</div>
  `;
  cmdGrid.appendChild(card);

  const detail = document.createElement('div');
  detail.className = 'cmd-detail';
  detail.innerHTML = `
    <p style="margin-bottom: 8px; color: var(--text-secondary);">${cmd.detail}</p>
    <div class="code-block"><button class="copy-btn">Sao chép</button>${escapeAndHighlight(cmd.example)}</div>
  `;
  cmdGrid.appendChild(detail);

  card.addEventListener('click', () => {
    const wasExpanded = card.classList.contains('expanded');
    document.querySelectorAll('.cmd-card').forEach(c => c.classList.remove('expanded'));
    if (!wasExpanded) card.classList.add('expanded');
  });
});

// ============================================
// RENDER WORKFLOW
// ============================================

const wfContainer = document.getElementById('workflow-steps');
WORKFLOW_STEPS.forEach((step, i) => {
  const div = document.createElement('div');
  div.className = 'step';
  div.innerHTML = `
    <div class="step-num">${i + 1}</div>
    <div class="step-content">
      <div class="step-title">${step.title}</div>
      <div class="code-block"><button class="copy-btn">Sao chép</button>${escapeAndHighlight(step.code)}</div>
      <div class="step-note">${step.note}</div>
    </div>
  `;
  wfContainer.appendChild(div);
});

// ============================================
// RENDER EXERCISES (với localStorage để lưu tiến độ)
// ============================================

// Helper an toàn cho localStorage (file:// có thể chặn)
const safeStorage = {
  get(key) {
    try { return localStorage.getItem(key); }
    catch (e) { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); }
    catch (e) { /* ignore */ }
  }
};

function renderExercise(id, tasks) {
  const container = document.getElementById('exercise-' + id);
  if (!container) return;
  const saved = JSON.parse(safeStorage.get('ex-' + id) || '[]');
  tasks.forEach((task, i) => {
    const item = document.createElement('div');
    item.className = 'task-item' + (saved.includes(i) ? ' done' : '');
    item.innerHTML = `
      <div class="task-check"></div>
      <div class="task-text">${task}</div>
    `;
    item.addEventListener('click', () => {
      item.classList.toggle('done');
      const current = JSON.parse(safeStorage.get('ex-' + id) || '[]');
      if (item.classList.contains('done')) {
        if (!current.includes(i)) current.push(i);
      } else {
        const idx = current.indexOf(i);
        if (idx > -1) current.splice(idx, 1);
      }
      safeStorage.set('ex-' + id, JSON.stringify(current));
    });
    container.appendChild(item);
  });
}

Object.keys(EXERCISES).forEach(id => renderExercise(id, EXERCISES[id]));

// ============================================
// RENDER FIXES
// ============================================

const fixList = document.getElementById('fix-list');
FIXES.forEach((fix, i) => {
  const card = document.createElement('div');
  card.style.cssText = 'background: var(--bg-surface); border: 1px solid var(--border); border-radius: 8px; padding: 16px 20px; margin-bottom: 10px;';
  card.innerHTML = `
    <div style="font-size: 14px; font-weight: 600; color: var(--text-primary); margin-bottom: 10px; display: flex; align-items: center; gap: 10px;">
      <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent); background: var(--accent-dim); padding: 2px 8px; border-radius: 4px;">${String(i + 1).padStart(2, '0')}</span>
      ${fix.q}
    </div>
    <div class="code-block" style="margin: 8px 0;"><button class="copy-btn">Sao chép</button>${escapeAndHighlight(fix.cmd)}</div>
    <div style="font-size: 12.5px; color: var(--text-tertiary); margin-top: 6px;">${fix.note}</div>
  `;
  fixList.appendChild(card);
});

// ============================================
// COPY BUTTON
// ============================================

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('copy-btn')) {
    e.stopPropagation();
    const codeBlock = e.target.parentElement;
    const text = codeBlock.textContent.replace('Sao chép', '').trim();

    // Thử clipboard API trước (cần HTTPS hoặc localhost)
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch (err) { /* fall through */ }

    // Fallback cho file:// và HTTP — dùng execCommand kiểu cũ
    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        copied = true;
      } catch (err) { /* ignore */ }
    }

    e.target.textContent = copied ? '✓ Đã chép' : '✗ Không chép được';
    e.target.classList.add('copied');
    setTimeout(() => {
      e.target.textContent = 'Sao chép';
      e.target.classList.remove('copied');
    }, 1500);
  }
});

// ============================================
// SYNTAX HIGHLIGHT cho code
// ============================================

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeAndHighlight(code) {
  const escaped = escapeHtml(code);
  return escaped
    .split('\n')
    .map(line => {
      // comment
      if (line.trim().startsWith('#')) {
        return `<span class="cb-comment">${line}</span>`;
      }
      // git command
      let highlighted = line.replace(/\bgit\b/g, '<span class="cb-cmd">git</span>');
      // flags
      highlighted = highlighted.replace(/(\s)(-{1,2}[a-zA-Z][\w-]*)/g, '$1<span class="cb-flag">$2</span>');
      // strings
      highlighted = highlighted.replace(/"([^"]*)"/g, '<span class="cb-str">"$1"</span>');
      return highlighted;
    })
    .join('\n');
}

// ============================================
// SANDBOX TERMINAL (Git simulator)
// ============================================

class GitSandbox {
  constructor() {
    this.reset();
  }

  reset() {
    this.initialized = false;
    this.workingDir = {}; // { 'file.txt': 'content' }
    this.staged = {}; // files staged
    this.commits = []; // [{ hash, message, files, branch }]
    this.branches = ['main'];
    this.currentBranch = 'main';
    this.remote = null;
    this.lastCommitFiles = {}; // để so sánh modified
  }

  hash() {
    return Math.random().toString(36).substring(2, 9);
  }

  execute(input) {
    const cmd = input.trim();
    if (!cmd) return '';

    // Lệnh sandbox riêng
    if (cmd === 'help') return this.help();
    if (cmd === 'clear') { document.getElementById('sandbox-body').innerHTML = ''; return null; }
    if (cmd === 'reset') { this.reset(); return '<span class="sandbox-line-success">✓ Đã reset sandbox về trạng thái ban đầu.</span>'; }

    // Lệnh tạo file giả (để có thứ mà commit)
    if (cmd.startsWith('touch ')) {
      const fname = cmd.substring(6).trim();
      this.workingDir[fname] = '';
      return `<span class="sandbox-line-output">Tạo file ${fname}</span>`;
    }
    if (cmd.startsWith('echo ')) {
      const m = cmd.match(/echo\s+["']?(.+?)["']?\s*>\s*(\S+)/);
      if (m) {
        this.workingDir[m[2]] = m[1];
        return `<span class="sandbox-line-output">Ghi vào ${m[2]}</span>`;
      }
      return `<span class="sandbox-line-output">${cmd.substring(5)}</span>`;
    }
    if (cmd === 'ls') {
      const files = Object.keys(this.workingDir);
      return files.length ? `<span class="sandbox-line-output">${files.join('  ')}</span>` : '<span class="sandbox-line-output">(thư mục trống)</span>';
    }
    if (cmd === 'pwd') return '<span class="sandbox-line-output">/home/user/my-project</span>';

    // Lệnh git
    if (cmd === 'git' || cmd === 'git --help') return this.help();
    if (!cmd.startsWith('git ')) {
      return `<span class="sandbox-line-error">bash: ${cmd.split(' ')[0]}: lệnh không tồn tại. Gõ 'help' để xem hướng dẫn.</span>`;
    }

    const parts = cmd.substring(4).trim().split(/\s+/);
    const sub = parts[0];
    const args = parts.slice(1);

    if (!this.initialized && sub !== 'init' && sub !== 'clone' && sub !== 'config' && sub !== 'help') {
      return `<span class="sandbox-line-error">fatal: not a git repository. Gõ <span style="color:#56d4dd">git init</span> để khởi tạo trước.</span>`;
    }

    switch (sub) {
      case 'init': return this.cmdInit();
      case 'status': return this.cmdStatus();
      case 'add': return this.cmdAdd(args);
      case 'commit': return this.cmdCommit(cmd);
      case 'log': return this.cmdLog(args);
      case 'branch': return this.cmdBranch(args);
      case 'checkout': return this.cmdCheckout(args);
      case 'switch': return this.cmdCheckout(args);
      case 'merge': return this.cmdMerge(args, cmd);
      case 'rebase': return this.cmdRebase(args);
      case 'diff': return this.cmdDiff();
      case 'push': return this.cmdPush();
      case 'pull': return this.cmdPull();
      case 'clone': return '<span class="sandbox-line-success">✓ (giả lập) Đã clone repo. Sandbox bắt đầu với một repo có sẵn.</span>' + this.cmdInit(true);
      case 'config': return '<span class="sandbox-line-output">(giả lập) Đã cấu hình.</span>';
      case 'remote': return this.cmdRemote(args);
      case 'restore': return this.cmdRestore(args);
      default: return `<span class="sandbox-line-error">git: '${sub}' không phải lệnh git hợp lệ trong sandbox. Gõ 'help' để xem các lệnh được hỗ trợ.</span>`;
    }
  }

  cmdInit(silent) {
    if (this.initialized) return '<span class="sandbox-line-warn">Repo đã được khởi tạo rồi.</span>';
    this.initialized = true;
    return '<span class="sandbox-line-success">✓ Khởi tạo repo Git rỗng trong /home/user/my-project/.git/</span>\n<span class="sandbox-line-output">Nhánh hiện tại: main</span>\n<span class="sandbox-line-output">→ Thử: <span style="color:#56d4dd">touch README.md</span> để tạo file đầu tiên.</span>';
  }

  cmdStatus() {
    const workingFiles = Object.keys(this.workingDir);
    const stagedFiles = Object.keys(this.staged);
    const lastFiles = this.commits.length ? this.commits[this.commits.length - 1].files : {};

    let out = `<span class="sandbox-line-output">Đang ở nhánh <span style="color:#3fb950">${this.currentBranch}</span></span>\n`;

    const untracked = workingFiles.filter(f => !(f in lastFiles) && !(f in this.staged));
    const modified = workingFiles.filter(f => f in lastFiles && this.workingDir[f] !== lastFiles[f] && !(f in this.staged));

    if (stagedFiles.length === 0 && untracked.length === 0 && modified.length === 0) {
      out += '<span class="sandbox-line-success">nothing to commit, working tree clean</span>';
      return out;
    }

    if (stagedFiles.length) {
      out += '\n<span class="sandbox-line-output">Thay đổi sẵn sàng commit (staged):</span>\n';
      stagedFiles.forEach(f => {
        out += `  <span class="sandbox-line-success">new file:   ${f}</span>\n`;
      });
    }

    if (modified.length) {
      out += '\n<span class="sandbox-line-output">Thay đổi chưa staged:</span>\n';
      modified.forEach(f => {
        out += `  <span class="sandbox-line-error">modified:   ${f}</span>\n`;
      });
      out += '  <span class="sandbox-line-output">(dùng "git add <file>" để stage)</span>\n';
    }

    if (untracked.length) {
      out += '\n<span class="sandbox-line-output">File chưa được tracked:</span>\n';
      untracked.forEach(f => {
        out += `  <span class="sandbox-line-error">${f}</span>\n`;
      });
      out += '  <span class="sandbox-line-output">(dùng "git add <file>" để theo dõi)</span>';
    }

    return out;
  }

  cmdAdd(args) {
    if (!args.length) return '<span class="sandbox-line-error">Nothing specified, nothing added.</span>';
    const arg = args[0];
    const workingFiles = Object.keys(this.workingDir);
    if (!workingFiles.length) return '<span class="sandbox-line-error">Chưa có file nào. Thử: <span style="color:#56d4dd">touch README.md</span></span>';

    if (arg === '.' || arg === '-A' || arg === '--all') {
      workingFiles.forEach(f => { this.staged[f] = this.workingDir[f]; });
      return `<span class="sandbox-line-success">✓ Đã add ${workingFiles.length} file vào staging.</span>\n<span class="sandbox-line-output">→ Tiếp theo: <span style="color:#56d4dd">git commit -m "message"</span></span>`;
    }
    if (arg in this.workingDir) {
      this.staged[arg] = this.workingDir[arg];
      return `<span class="sandbox-line-success">✓ Đã add ${arg} vào staging.</span>`;
    }
    return `<span class="sandbox-line-error">pathspec '${arg}' did not match any files</span>`;
  }

  cmdCommit(fullCmd) {
    if (!Object.keys(this.staged).length) {
      return '<span class="sandbox-line-error">nothing to commit, không có file nào trong staging. Dùng git add trước.</span>';
    }
    const m = fullCmd.match(/-m\s+["'](.+?)["']/);
    if (!m) return '<span class="sandbox-line-error">Hãy thêm message: git commit -m "mô tả"</span>';

    const hash = this.hash();
    this.commits.push({
      hash,
      message: m[1],
      files: { ...this.staged },
      branch: this.currentBranch
    });
    const count = Object.keys(this.staged).length;
    this.staged = {};
    return `<span class="sandbox-line-success">[${this.currentBranch} ${hash}] ${m[1]}</span>\n<span class="sandbox-line-output"> ${count} file changed</span>`;
  }

  cmdLog() {
    const branchCommits = this.commits.filter(c => true); // simplified
    if (!branchCommits.length) return '<span class="sandbox-line-error">fatal: chưa có commit nào.</span>';
    return branchCommits.slice().reverse().map(c =>
      `<span style="color:#d29922">commit ${c.hash}</span> <span class="sandbox-line-output">(${c.branch})</span>\n<span class="sandbox-line-output">    ${c.message}</span>`
    ).join('\n\n');
  }

  cmdBranch(args) {
    if (!args.length) {
      return this.branches.map(b =>
        b === this.currentBranch
          ? `<span class="sandbox-line-success">* ${b}</span>`
          : `<span class="sandbox-line-output">  ${b}</span>`
      ).join('\n');
    }
    if (args[0] === '-d' || args[0] === '-D') {
      const name = args[1];
      if (name === this.currentBranch) return `<span class="sandbox-line-error">error: không thể xóa nhánh đang dùng '${name}'</span>`;
      const idx = this.branches.indexOf(name);
      if (idx === -1) return `<span class="sandbox-line-error">branch '${name}' không tồn tại</span>`;
      this.branches.splice(idx, 1);
      return `<span class="sandbox-line-success">✓ Đã xóa nhánh ${name}.</span>`;
    }
    const name = args[0];
    if (this.branches.includes(name)) return `<span class="sandbox-line-error">nhánh '${name}' đã tồn tại</span>`;
    this.branches.push(name);
    return `<span class="sandbox-line-success">✓ Đã tạo nhánh ${name}.</span>\n<span class="sandbox-line-output">→ Chuyển sang nhánh: <span style="color:#56d4dd">git checkout ${name}</span></span>`;
  }

  cmdCheckout(args) {
    if (!args.length) return '<span class="sandbox-line-error">missing branch name</span>';
    if (args[0] === '-b') {
      const name = args[1];
      if (!name) return '<span class="sandbox-line-error">missing branch name</span>';
      if (this.branches.includes(name)) return `<span class="sandbox-line-error">nhánh '${name}' đã tồn tại</span>`;
      this.branches.push(name);
      this.currentBranch = name;
      return `<span class="sandbox-line-success">✓ Đã tạo và chuyển sang nhánh '${name}'.</span>`;
    }
    const name = args[0];
    if (!this.branches.includes(name)) return `<span class="sandbox-line-error">pathspec '${name}' did not match any branch</span>`;
    this.currentBranch = name;
    return `<span class="sandbox-line-success">✓ Chuyển sang nhánh '${name}'.</span>`;
  }

  cmdMerge(args, fullCmd) {
    if (args[0] === '--continue') return '<span class="sandbox-line-success">✓ Merge tiếp tục sau khi giải xong conflict.</span>\n<span class="sandbox-line-output">Commit MERGE đã được tạo. Hoàn tất.</span>';
    if (args[0] === '--abort') return '<span class="sandbox-line-warn">✓ Đã hủy merge, quay về trạng thái trước khi chạy git merge.</span>';
    if (!args.length) return '<span class="sandbox-line-error">missing branch name. Ví dụ: git merge feature</span>';
    const isSquash = (fullCmd || '').includes('--squash');
    const name = args.filter(a => !a.startsWith('--'))[0];
    if (!name) return '<span class="sandbox-line-error">missing branch name</span>';
    if (!this.branches.includes(name)) return `<span class="sandbox-line-error">merge: ${name} - không phải nhánh hợp lệ</span>`;
    if (name === this.currentBranch) return '<span class="sandbox-line-warn">Already up to date.</span>';
    if (isSquash) {
      return `<span class="sandbox-line-success">✓ Squash merge: gộp tất cả commit của '${name}' thành 1 commit chờ.</span>\n<span class="sandbox-line-output">Chạy tiếp: <span style="color:#56d4dd">git commit -m "message"</span> để hoàn tất.</span>`;
    }
    return `<span class="sandbox-line-success">✓ Merge nhánh '${name}' vào '${this.currentBranch}'.</span>\n<span class="sandbox-line-output">Fast-forward merge thành công. Một commit MERGE đã được tạo (nếu cần).</span>\n<span class="sandbox-line-output">→ Nếu gặp conflict: sửa file, git add, rồi <span style="color:#56d4dd">git merge --continue</span></span>`;
  }

  cmdRebase(args) {
    if (!args.length) return '<span class="sandbox-line-error">missing branch name. Ví dụ: git rebase main</span>';
    if (args[0] === '--continue') return '<span class="sandbox-line-success">✓ Rebase tiếp tục. (giả lập)</span>';
    if (args[0] === '--abort') return '<span class="sandbox-line-warn">✓ Đã hủy rebase, quay về trạng thái trước.</span>';
    if (args[0] === '-i') {
      return '<span class="sandbox-line-output">(giả lập) Editor mở ra để bạn chọn pick/reword/squash/drop từng commit.</span>\n<span class="sandbox-line-success">✓ Interactive rebase hoàn tất.</span>';
    }
    const name = args[0];
    if (!this.branches.includes(name) && name !== 'origin/main') {
      return `<span class="sandbox-line-error">rebase: ${name} - không phải nhánh hợp lệ trong sandbox</span>`;
    }
    if (name === this.currentBranch) return '<span class="sandbox-line-warn">Current branch is up to date.</span>';
    return `<span class="sandbox-line-success">✓ Rebase '${this.currentBranch}' lên '${name}'.</span>\n<span class="sandbox-line-output">Các commit của '${this.currentBranch}' đã được "replay" lên đỉnh '${name}'.</span>\n<span class="sandbox-line-warn">Lưu ý: hash của các commit đã thay đổi!</span>`;
  }

  cmdDiff() {
    return '<span class="sandbox-line-output">(giả lập) Hiển thị diff giữa working dir và commit cuối.</span>';
  }

  cmdPush() {
    if (!this.remote) return '<span class="sandbox-line-error">fatal: chưa có remote. Dùng "git remote add origin &lt;url&gt;" trước.</span>';
    if (!this.commits.length) return '<span class="sandbox-line-warn">Chưa có commit nào để push.</span>';
    return `<span class="sandbox-line-success">✓ Push thành công lên ${this.remote} (nhánh ${this.currentBranch}).</span>\n<span class="sandbox-line-output">${this.commits.length} commit(s) đã được đẩy lên remote.</span>`;
  }

  cmdPull() {
    if (!this.remote) return '<span class="sandbox-line-error">fatal: chưa có remote.</span>';
    return `<span class="sandbox-line-success">✓ Already up to date.</span>`;
  }

  cmdRemote(args) {
    if (!args.length) return this.remote ? `<span class="sandbox-line-output">origin\t${this.remote}</span>` : '<span class="sandbox-line-output">(chưa có remote)</span>';
    if (args[0] === 'add') {
      this.remote = args[2] || 'https://github.com/user/project.git';
      return `<span class="sandbox-line-success">✓ Đã thêm remote 'origin' → ${this.remote}</span>`;
    }
    return '<span class="sandbox-line-error">Lệnh không hỗ trợ trong sandbox.</span>';
  }

  cmdRestore(args) {
    if (args[0] === '--staged') {
      const f = args[1];
      if (f in this.staged) {
        delete this.staged[f];
        return `<span class="sandbox-line-success">✓ Đã bỏ ${f} khỏi staging.</span>`;
      }
      return `<span class="sandbox-line-error">${f} không có trong staging</span>`;
    }
    return '<span class="sandbox-line-output">(giả lập) Đã restore file.</span>';
  }

  help() {
    return `<span style="color:#f78166">Sandbox Git — các lệnh hỗ trợ:</span>

<span style="color:#56d4dd">Lệnh sandbox:</span>
  help, clear, reset
  touch <file>     — tạo file
  ls               — liệt kê file
  echo "x" > f     — ghi nội dung vào file

<span style="color:#56d4dd">Lệnh Git:</span>
  git init                    — khởi tạo repo
  git status                  — xem trạng thái
  git add <file> | .          — thêm vào staging
  git commit -m "msg"         — tạo commit
  git log                     — xem lịch sử
  git branch [name|-d name]   — quản lý nhánh
  git checkout [-b] <name>    — chuyển/tạo nhánh
  git merge [--squash] <branch> — merge nhánh
  git rebase [-i] <branch>    — rebase nhánh
  git remote add origin <url> — thêm remote
  git push / git pull         — đồng bộ remote
  git restore [--staged] <f>  — bỏ thay đổi

<span style="color:#6e7681">Đây là môi trường giả lập. Trên máy thật, dùng terminal/PowerShell.</span>`;
  }
}

const sandbox = new GitSandbox();
const sandboxBody = document.getElementById('sandbox-body');
const sandboxInput = document.getElementById('sandbox-input');

function appendSandbox(content) {
  const div = document.createElement('div');
  div.innerHTML = content;
  sandboxBody.appendChild(div);
  sandboxBody.scrollTop = sandboxBody.scrollHeight;
}

function runSandboxCommand(cmd) {
  if (!cmd.trim()) return;
  appendSandbox(`<span class="sandbox-line-prompt">$</span> ${escapeHtml(cmd)}`);
  const result = sandbox.execute(cmd);
  if (result !== null && result !== '') {
    appendSandbox(result);
  }
}

sandboxInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const cmd = sandboxInput.value;
    sandboxInput.value = '';
    runSandboxCommand(cmd);
  }
});

// Quick buttons
document.querySelectorAll('.sandbox-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const cmd = btn.dataset.cmd;
    sandboxInput.value = cmd;
    sandboxInput.focus();
  });
});

// Focus sandbox khi vào trang
document.querySelector('[data-page="sandbox"]').addEventListener('click', () => {
  setTimeout(() => sandboxInput.focus(), 100);
});
