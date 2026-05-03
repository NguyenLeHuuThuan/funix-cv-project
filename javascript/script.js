// Lấy các phần tử từ DOM
const formContainer = document.getElementById('form-container');
const infoContainer = document.getElementById('info-container');
const emailInput = document.getElementById('email-input');
const submitBtn = document.getElementById('submit-btn');
const emailError = document.getElementById('email-error');

// Hàm kiểm tra định dạng email
function isValidEmail(email) {
    const regex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return regex.test(email);
}

// Bắt sự kiện khi click vào nút Submit
submitBtn.addEventListener('click', function() {
    // Lấy giá trị người dùng nhập vào và loại bỏ khoảng trắng ở 2 đầu
    const emailValue = emailInput.value.trim();

    // Kiểm tra các trường hợp
    if (emailValue === "") {
        // Trường hợp nhập chuỗi rỗng
        emailError.textContent = "Vui lòng nhập email của bạn!";
        emailError.classList.remove('hide');
    } else if (!isValidEmail(emailValue)) {
        // Trường hợp sai định dạng
        emailError.textContent = "Định dạng email không hợp lệ!";
        emailError.classList.remove('hide');
    } else {
        // Dữ liệu hợp lệ: Ẩn lỗi (nếu đang hiện), ẩn form, hiện thông tin
        emailError.classList.add('hide');
        formContainer.classList.add('hide');
        infoContainer.classList.remove('hide');
    }
});


// CHỨC NĂNG VIEW MORE 


// Lấy tất cả các nút View More trên trang
const viewMoreBtns = document.querySelectorAll('.btn-view-more');

// Duyệt qua từng nút và gắn sự kiện click
viewMoreBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
        // DOM Traverse: 
        // 1. Tìm thẻ cha chứa toàn bộ khối card (closest)
        const parentCard = this.closest('.resume-card');
        
        // 2. Từ thẻ cha đó, tìm xuống phần nội dung bị ẩn (querySelector)
        const content = parentCard.querySelector('.card-content');
        
        // Toggle class 'hide' (Nếu có thì xóa, nếu không có thì thêm vào)
        content.classList.toggle('hide');
        
        // Kiểm tra xem phần nội dung đang ẩn hay hiện để đổi chữ trên nút
        if (content.classList.contains('hide')) {
            this.textContent = 'View More';
        } else {
            this.textContent = 'View Less';
        }
    });
});