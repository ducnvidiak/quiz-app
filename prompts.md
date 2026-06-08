1. Khởi tạo dự án
Tạo project ReactJS tên là "quiz-app" với cấu trúc thư mục chuẩn gồm các component:
- QuizApp (component chính, quản lý state)
- Question (hiển thị câu hỏi và các lựa chọn)
- Result (hiển thị kết quả cuối)
Sử dụng Bootstrap 5 cho giao diện.

2. Tạo Component
Tạo component Question.jsx trong ReactJS nhận các props:
- questionNumber: số thứ tự câu hỏi
- question: nội dung câu hỏi
- options: mảng các lựa chọn
- selectedAnswer: đáp án đang được chọn
- onSelectAnswer: hàm xử lý khi chọn đáp án
Dùng Bootstrap list-group để hiển thị danh sách lựa chọn.

Result
Tạo component Result.jsx nhận các props:
- score: điểm số người dùng đạt được
- onRestart: hàm xử lý khi nhấn chơi lại
Hiển thị "Quiz Ended" và "Your Score: X" theo style Bootstrap.

QuizApp
Tạo component QuizApp.jsx là component chính của ứng dụng Quiz với:
- State: currentQuestion, selectedAnswer, score, isFinished, feedback
- Logic: handleSelectAnswer, handleSubmit, handleNext, handleRestart
- Tích hợp component Question và Result
- Dùng Bootstrap container, alert, btn

Giao diện & Bootstrap
Cập nhật giao diện quiz-app sử dụng Bootstrap 5:
- Câu hỏi hiển thị dạng list-group với list-group-item-action
- Tiêu đề dùng fw-bold
- Feedback đúng/sai dùng alert-success / alert-danger
- Nút Submit dùng btn-primary, nút Next dùng btn-success
- Màn hình kết quả hiển thị điểm số to, rõ ràng ở giữa trang