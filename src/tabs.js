/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const list = Array.isArray(tasks) ? tasks : [];
  const total = list.length;
  const done = list.filter((t) => t && t.done === true).length;
  const active = total - done;

  const mode = typeof current === 'string' ? current.trim().toLowerCase() : 'all';
  const selected = mode === 'active' ? 'active' : mode === 'done' ? 'done' : 'all';

  const allTab = selected === 'all' ? `[Tất cả (${total})]` : `Tất cả (${total})`;
  const activeTab = selected === 'active' ? `[Đang làm (${active})]` : `Đang làm (${active})`;
  const doneTab = selected === 'done' ? `[Đã xong (${done})]` : `Đã xong (${done})`;

  return `${allTab} · ${activeTab} · ${doneTab}`;
}

module.exports = { renderTabs };