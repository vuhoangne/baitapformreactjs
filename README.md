# Ứng dụng Quản lý Sinh viên

Ứng dụng React form quản lý thông tin sinh viên với validation và chức năng tìm kiếm, sử dụng Redux để quản lý state.

## Tính năng

### 📝 Form nhập thông tin sinh viên
- **Mã SV**: Bắt buộc nhập
- **Họ tên**: Bắt buộc nhập  
- **Số điện thoại**: Bắt buộc, phải có 10-11 chữ số
- **Email**: Bắt buộc, đúng định dạng email

### ✅ Validation form
- Kiểm tra các trường bắt buộc
- Validation số điện thoại (10-11 số)
- Validation định dạng email
- Hiển thị lỗi real-time khi nhập sai
- Xóa lỗi khi người dùng bắt đầu sửa

### 🔍 Chức năng tìm kiếm
- Tìm kiếm theo tên sinh viên
- Tìm kiếm theo mã sinh viên
- Tìm kiếm theo số điện thoại
- Tìm kiếm theo email
- Kết quả hiển thị real-time

### 📊 Bảng hiển thị danh sách
- Hiển thị danh sách sinh viên dạng bảng
- Dữ liệu mẫu có sẵn
- Responsive design

## Công nghệ sử dụng

- **React 18**: Framework chính
- **Redux Toolkit**: Quản lý state
- **React-Redux**: Kết nối React với Redux
- **CSS3**: Styling và responsive design

## Cài đặt và chạy ứng dụng

### Yêu cầu hệ thống
- Node.js (phiên bản 14 trở lên)
- npm hoặc yarn

### Các bước cài đặt

1. **Clone hoặc tải project**
```bash
# Nếu có git repository
git clone <repository-url>
cd student-management-form
```

2. **Cài đặt dependencies**
```bash
npm install
```

3. **Chạy ứng dụng**
```bash
npm start
```

4. **Mở trình duyệt**
   - Truy cập: http://localhost:3000
   - Ứng dụng sẽ tự động reload khi có thay đổi code

## Cấu trúc project

```
src/
├── components/
│   ├── StudentForm.js      # Form nhập thông tin sinh viên
│   ├── StudentTable.js     # Bảng hiển thị danh sách
│   └── SearchBar.js        # Thanh tìm kiếm
├── store/
│   ├── store.js           # Cấu hình Redux store
│   └── studentSlice.js    # Redux slice cho sinh viên
├── App.js                 # Component chính
├── index.js              # Entry point
└── index.css             # Styling chính
```

## Hướng dẫn sử dụng

### 1. Thêm sinh viên mới
- Điền đầy đủ thông tin vào form
- Nhấn nút "Thêm sinh viên"
- Sinh viên mới sẽ xuất hiện trong bảng

### 2. Tìm kiếm sinh viên
- Nhập từ khóa vào ô tìm kiếm
- Kết quả sẽ hiển thị ngay lập tức
- Có thể tìm theo tên, mã SV, SĐT hoặc email

### 3. Validation
- Các trường bắt buộc sẽ hiển thị lỗi nếu để trống
- Số điện thoại phải đúng định dạng (10-11 số)
- Email phải đúng định dạng

## Scripts có sẵn

```bash
# Chạy ứng dụng ở chế độ development
npm start

# Build ứng dụng cho production
npm run build

# Chạy tests
npm test

# Eject cấu hình (không khuyến khích)
npm run eject
```

## Dữ liệu mẫu

Ứng dụng có sẵn 2 sinh viên mẫu:
- **Nguyễn Văn A** - Mã SV: 1 - SĐT: 0981111111 - Email: nguyenvana@gmail.com
- **Nguyễn Văn B** - Mã SV: 2 - SĐT: 0982222222 - Email: nguyenvanb@gmail.com

## Tính năng nâng cao có thể mở rộng

- [ ] Chỉnh sửa thông tin sinh viên
- [ ] Xóa sinh viên
- [ ] Sắp xếp theo cột
- [ ] Phân trang
- [ ] Export dữ liệu
- [ ] Import từ file Excel
- [ ] Lưu dữ liệu vào localStorage/database

## Troubleshooting

### Lỗi thường gặp

**1. Port 3000 đã được sử dụng**
```bash
# Thay đổi port
PORT=3001 npm start
```

**2. Lỗi npm install**
```bash
# Xóa node_modules và cài lại
rm -rf node_modules package-lock.json
npm install
```

**3. Lỗi build**
```bash
# Kiểm tra syntax và dependencies
npm run build
```

## Liên hệ

Nếu có vấn đề hoặc góp ý, vui lòng tạo issue hoặc liên hệ trực tiếp.

---

**Phiên bản**: 1.0.0  
**Ngày cập nhật**: 11/08/2025
