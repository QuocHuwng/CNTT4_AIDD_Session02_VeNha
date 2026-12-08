# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | f3039df | Hỏi trước khi sửa | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Lọc đúng trạng thái `'done'`, `'active'`, chuẩn hóa status (`' Done '`), trả mảng mới không đổi dữ liệu gốc; git status chỉ đổi `src/filters.js`, `npm.cmd test` pass 7/14 (3 test phần A đạt), `node -e` trả `[ { id: '1', done: true } ] true true`. |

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