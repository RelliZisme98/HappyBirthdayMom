# Web chúc mừng sinh nhật Mẹ

Trang web tĩnh (HTML/CSS/JS thuần), không cần cài đặt gì, tối ưu cho điện thoại.

## Cấu trúc
```
sinh-nhat-me/
├── index.html
├── style.css
├── script.js      <- sửa lời chúc, chú thích ảnh ở đầu file (CONFIG)
├── music.mp3      <- (tuỳ chọn) nhạc nền, ví dụ bài "Happy Birthday"
└── images/
    ├── anh1.jpg   <- ảnh mẹ với chậu lan
    ├── anh2.jpg   <- ảnh tốt nghiệp
    └── anh3.jpg   <- ảnh chân dung
```

## Các bước
1. Chép 3 ảnh vào `images/` và đổi tên thành `anh1.jpg`, `anh2.jpg`, `anh3.jpg`.
2. (Tuỳ chọn) Thêm `music.mp3`.
3. Xem thử trên máy: `cd sinh-nhat-me && python3 -m http.server 8000` rồi mở http://localhost:8000
   (Xem trên điện thoại cùng wifi: http://<IP-máy-tính>:8000)
4. Đưa lên mạng để gửi link cho mẹ (miễn phí, nhanh nhất):
   - **Netlify Drop**: vào https://app.netlify.com/drop rồi kéo thả cả folder `sinh-nhat-me`.
   - Hoặc **Cloudflare Pages**: `npx wrangler pages deploy sinh-nhat-me --project-name=sinh-nhat-me`
5. Gửi link qua Zalo/Messenger cho mẹ. Mẹ chỉ cần bấm link rồi chạm nút.
# HappyBirthdayMom
