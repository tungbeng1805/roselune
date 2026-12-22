# Shopify Cart Drawer — Accessory Preview

## Quyết định đã duyệt

- Váy và phụ kiện dùng option **Color** với giá trị màu thống nhất. Các size váy cùng màu dùng chung ảnh phối. Phụ kiện, kể cả giày, chỉ có option Color. Gán ảnh riêng cho từng variant phụ kiện.
- Drawer nhóm gợi ý theo màu, lấy hợp các phụ kiện tương thích và loại trùng theo variant ID. Hai váy đỏ dùng chung một túi đỏ. Túi đỏ không thay đổi ảnh váy trắng.
- Phương án B. Checkbox thêm một variant thật và bỏ chọn xóa toàn bộ dòng theo item.key, kể cả số lượng lớn hơn 1. Shopify tính giá, giảm giá, tồn kho và checkout.
- Chỉ ẩn dòng phụ kiện trong drawer khi checkbox quản lý được đúng một dòng. Giữ dòng trong DOM để bảo toàn chỉ số của quantity selector. Khi không còn váy tương thích, hiện lại dòng phụ kiện và không tự xóa. Nếu có nhiều dòng cùng variant, vô hiệu hóa checkbox và giữ nút xóa từng dòng.
- Chưa thay đổi Shopify Admin hoặc deploy. Cần thử trên theme preview với dữ liệu thật.

## Cấu hình Shopify Admin
| Owner | Namespace/key | Type |
|---|---|---|
| Product phụ kiện | custom.accessory_code | single_line_text_field |
| Product váy | custom.compatible_accessories | list.product_reference |
| Product váy | custom.accessory_previews | list.metaobject_reference |

Metaobject type: `accessory_preview` (Accessory Preview).
- `name`: single line text, tên quản trị.
- `color`: single line text, cần thêm trong Admin và điền cho cả entry cũ.
- `combination_key`: single line text.
- `preview_image`: file reference, image.
- Entry phải Active nếu bật publishable status.

Accessory Code chỉ điền trên phụ kiện, ví dụ `bag`, `crown`, `necklace`, `gloves`. Mã duy nhất, viết thường, không khoảng trắng hoặc dấu +. Váy để trống. Compatible Accessories và Accessory Previews chỉ cấu hình trên váy. Kiểm tra tên/key thực tế trước khi code; không hardcode ID hoặc URL ảnh.

## Ảnh phối

Với mỗi mẫu váy và mỗi màu, tạo 7 entry cho 3 phụ kiện có mã bag, crown, shoes.

| Color | combination_key |
|---|---|
| Red | bag |
| Red | crown |
| Red | shoes |
| Red | bag+crown |
| Red | bag+shoes |
| Red | crown+shoes |
| Red | bag+crown+shoes |

Gắn các entry vào custom.accessory_previews của váy. Dùng ảnh có cùng tỷ lệ với ảnh gốc. Chỉ dùng mã phụ kiện tương thích, cùng màu và đang có trong cart, loại trùng, sắp xếp alphabet rồi ghép bằng dấu +. Thiếu màu, tổ hợp hoặc ảnh thì giữ ảnh gốc.

## Kiến trúc

- snippets/cart-drawer.liquid đặt cart-accessories sau cart-products và trước cart-summary. assets/cart-accessories.css tạo hàng cuộn ngang.
- snippets/cart-line-color.liquid đọc Color theo tên. snippets/cart-accessories.liquid chọn variant và render trạng thái checkbox theo cart. snippets/cart-accessory-preview.liquid tạo khóa màu và tổ hợp để snippets/cart-products.liquid tìm ảnh.
- assets/cart-accessories.js dùng Theme.routes, CartLinesUpdateEvent và section rendering của Horizon. Không lưu lựa chọn riêng trong trình duyệt.

## Kiểm tra trên theme preview

- Thêm váy đỏ, kiểm tra ảnh và giá của 3 variant đỏ. Chọn từng tổ hợp, bỏ chọn, tải lại trang và kiểm tra subtotal, cart count và checkout.
- Thêm váy trắng và một váy đỏ khác. Kiểm tra nhóm màu, ảnh phối riêng từng mẫu và việc dùng chung phụ kiện đỏ.
- Thử phụ kiện hết hàng, thiếu ảnh phối, dòng số lượng 2 và nhiều dòng cùng variant. Xóa váy cuối cùng và kiểm tra có thể xóa phụ kiện còn lại.
- Kiểm tra thao tác bàn phím, cuộn trên điện thoại, lỗi mạng và mở lại drawer. Không deploy hoặc push khi chưa được yêu cầu.
