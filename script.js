// Đợi trang web tải toàn bộ cấu trúc HTML xong mới chạy code
document.addEventListener('DOMContentLoaded', function() {
    
    // Tìm tất cả các nút đáp án A, B, C, D trên trang
    const options = document.querySelectorAll('.mcq-option');
    
    // Gắn sự kiện "click" cho từng nút
    options.forEach(option => {
        option.addEventListener('click', function() {
            // Tìm khung chứa của câu hỏi hiện tại mà người dùng đang làm
            const container = this.closest('.mcq-container');
            const allOptionsInQuestion = container.querySelectorAll('.mcq-option');
            
            // Kiểm tra xem nút vừa bấm có chứa thuộc tính data-correct="true" không
            const isCorrect = this.getAttribute('data-correct') === 'true';
            
            if (isCorrect) {
                // Nếu đúng: Thêm class màu xanh lá
                this.classList.add('correct-answer'); 
            } else {
                // Nếu sai: Thêm class màu đỏ
                this.classList.add('wrong-answer'); 
                
                // Đồng thời tự động bôi xanh đáp án đúng để người học biết
                allOptionsInQuestion.forEach(opt => {
                    if(opt.getAttribute('data-correct') === 'true') {
                        opt.classList.add('correct-answer');
                    }
                });
            }
            
            // Khóa tất cả 4 đáp án của câu đó lại, ngăn việc bấm chọn lại lần 2
            allOptionsInQuestion.forEach(opt => {
                opt.classList.add('disabled');
            });
            
            // Hiện phần giải thích bên dưới lên
            const explanation = container.querySelector('.mcq-explanation');
            if (explanation) {
                explanation.style.display = 'block';
            }
        });
    });
});