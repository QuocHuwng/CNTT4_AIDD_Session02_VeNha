# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | f3039df | Hỏi trước khi sửa | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Lọc đúng trạng thái `'done'`, `'active'`, chuẩn hóa status (`' Done '`), trả mảng mới không đổi dữ liệu gốc; git status chỉ đổi `src/filters.js`, `npm.cmd test` pass 7/14 (3 test phần A đạt), `node -e` trả `[ { id: '1', done: true } ] true true`. |
| 2 | B | e19c2e9 | Hỏi trước khi sửa | src/report.js | tests 14, pass 9, fail 5 | Giữ | Kiểm tra `now` hợp lệ, tính ngày theo giờ máy (`getFullYear`, `getMonth()+1`, `getDate` + `padStart`), bỏ qua việc đã xong/hạn trống/hạn hôm nay, gán `'Chưa giao'` khi thiếu người phụ trách, không đổi dữ liệu gốc; `node -e` ra `{ Nam: 2, 'Chưa giao': 1 }`, `{ Nam: 2, Linh: 1, 'Chưa giao': 1 }` và `Thời điểm không hợp lệ`. |
| 3 | C | 66ffa38 | Hỏi trước khi sửa | src/tasks.js | tests 14, pass 12, fail 2 | Giữ | Kiểm tra tiêu đề rỗng/`> 60` ký tự, ném đúng lỗi khi không tìm thấy `id`, trả mảng mới với `title` đã `trim()` và giữ nguyên `tasks` gốc; `node -e` in đúng `Tiêu đề phải là chuỗi khác rỗng`, `Không có việc T9` và `Moi Họp nhóm`; `npm.cmd test` đạt 12/14 (3 test phần C đạt). |
| - | D | ed6b716 | Không dùng agent | src/tabs.js | tests 14, pass 14, fail 0 | Giữ | Tự cài đặt `renderTabs` đếm đúng `total`, `active`, `done`, chuẩn hóa `current`, bọc `[...]` quanh thẻ đang chọn và nối bằng `' · '`, không đổi `tasks`; `npm.cmd test` đạt 14/14. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Chỉ sửa tệp src/filters.js để cài đặt hàm filterByStatus(tasks, status) theo chuẩn CommonJS (giữ nguyên các phần khác trong tệp). Yêu cầu nghiệp vụ:
1. Một việc được tính là đã xong khi và chỉ khi t.done === true; mọi giá trị khác (false, không có trường done, chuỗi 'false', số 1) đều là chưa xong.
2. Chuẩn hóa status: nếu là chuỗi thì bỏ khoảng trắng hai đầu và chuyển về chữ thường (' Done ' coi như 'done').
  - 'all': trả về mọi việc.
  - 'active': trả về các việc chưa xong.
  - 'done': trả về các việc đã xong.
  - Mọi giá trị khác (không truyền, undefined, null, số, chuỗi lạ): trả về mọi việc, không báo lỗi.
3. Luôn trả về một mảng mới, giữ nguyên thứ tự gốc, không làm biến đổi mảng tasks hay các object bên trong.
Không sửa, thêm hay xóa bất kỳ tệp nào khác.

### Lượt 2

Chỉ sửa tệp src/report.js để cài đặt hàm countOverdueByAssignee(tasks, now) theo chuẩn CommonJS (giữ nguyên các phần khác trong tệp). Yêu cầu nghiệp vụ:
1. Nếu now không phải ngày giờ hợp lệ (ví dụ !(now instanceof Date) || Number.isNaN(now.getTime())), ném lỗi new Error('Thời điểm không hợp lệ').
2. Tính ngày hiện tại dạng YYYY-MM-DD theo giờ máy từ now (dùng getFullYear(), getMonth() + 1, getDate() với padStart(2, '0'); không dùng toISOString()).
3. Việc quá hạn là việc chưa xong (t.done !== true) và có trường due (chuỗi YYYY-MM-DD hợp lệ) nhỏ hơn ngày hiện tại theo giờ máy (t.due < todayStr). Hạn đúng bằng ngày hôm nay chưa quá hạn; hạn trống (null, rỗng, không có due) bỏ qua.
4. Tên người phụ trách: trim hai đầu; nếu thiếu, null, rỗng hoặc không phải chuỗi thì dùng 'Chưa giao'.
5. Trả về object { [assignee]: count }, chỉ gồm người có count >= 1; không có ai quá hạn thì trả về {}. Không làm biến đổi mảng tasks hay các object bên trong.
Không sửa, thêm hay xóa bất kỳ tệp nào khác.

### Lượt 3

Chỉ sửa tệp src/tasks.js để cài đặt hàm renameTask(list, id, newTitle) theo chuẩn CommonJS (giữ nguyên dữ liệu mẫu và mọi hàm khác đã có trong tệp). Yêu cầu nghiệp vụ:
1. Kiểm tra newTitle:
  - Nếu typeof newTitle !== 'string' hoặc newTitle.trim().length === 0, ném new Error('Tiêu đề phải là chuỗi khác rỗng').
  - Nếu newTitle.trim().length > 60, ném new Error('Tiêu đề tối đa 60 ký tự').
2. Tìm việc có t.id === id trong list:
  - Nếu không tìm thấy, ném new Error(`Không có việc ${id}`).
3. Nếu hợp lệ, trả về một mảng mới trong đó phần tử có t.id === id được thay bằng object mới có title: newTitle.trim() và giữ nguyên tất cả các trường còn lại; các phần tử khác trong mảng giữ nguyên thứ tự và nội dung. Không được làm biến đổi mảng list gốc hay bất kỳ object việc nào bên trong.
Không sửa, thêm hay xóa bất kỳ tệp nào khác.