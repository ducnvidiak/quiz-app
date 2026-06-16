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


Design Quiz Component (Lab 4)
- Import React, useState, useEffect, useContext từ 'react'
- Khởi tạo state: currentQuestion, selectedAnswer, score, isFinished, feedback
- Define questions: { question, answers: [], correctAnswer }

User Input Functionality (Lab 4)
- Tạo form nhập câu hỏi, đáp án, chọn đáp án đúng
- useState để quản lý input: question, answers, correctAnswer
- Validate trước khi add question vào quiz data
- Reset form sau khi add thành công

Display Questions with useEffect (Lab 4)
- Dùng useEffect để sync displayQuestions khi quiz data thay đổi
- Render câu hỏi: questions[currentQuestion].question
- Render đáp án: map qua questions[currentQuestion].answers
- Hiển thị "Question {number}"

Check Answer with useContext (Lab 4)
- Tạo QuizContext để chia sẻ selectedAnswer
- useContext trong Question component lấy selectedAnswer
- So sánh: selectedAnswer === questions[currentQuestion].correctAnswer
- Hiển thị feedback: "Correct!" hoặc "Wrong! Answer is: X"
- Update score nếu đúng

Custom Hook & Provider (Lab 4)
- Tạo useQuizContext custom hook với error handling
- Tạo QuizProvider component để quản lý selectedAnswer
- Question component dùng useQuizContext thay vì useContext trực tiếp

Quiz Flow (Lab 4)
- Submit: Check answer, show feedback, update score
- Next: Move to next question, reset selectedAnswer
- Restart: Reset all state to initial
- Finish: Show Result with final score