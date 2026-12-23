# Shopify Cart Drawer — Accessory Preview

## Giao diện đã chốt

Giữ nguyên header, dòng sản phẩm nhỏ, tên váy, màu, size, giá, nút chỉnh số lượng, Remove, mã giảm giá, tổng tiền và nút **Check out**. Ảnh phối thay thế thumbnail hiện có của váy, giữ nguyên kích thước. Không thêm ảnh lớn riêng.

Trong Cart Drawer, ẩn nhóm nút thanh toán nhanh của Shopify để bỏ nút PayPal. Điều kiện này cũng ẩn các ví khác trong cùng nhóm. Giữ nguyên trang giỏ hàng và phương thức thanh toán tại checkout.

Đặt **Complete your look** ngay dưới danh sách sản phẩm, trước phần tổng tiền.

- Hiển thị ba thẻ trên một hàng, ngăn cách bằng dấu `+`. Nếu có thêm phụ kiện, khách có thể cuộn ngang.
- Mỗi thẻ có ảnh đúng màu trên nền hồng nhạt bo góc, checkbox ở góc trên bên phải, tên và giá bên dưới. Khách có thể nhấn toàn bộ thẻ để chọn hoặc bỏ chọn.
- Thẻ đã chọn có viền Burgundy, checkbox nền Burgundy và dấu tích trắng.
- Với một màu, dùng tiêu đề **Complete your look**. Với nhiều màu, thêm tên màu vào từng tiêu đề, ví dụ **Complete your look — Burgundy**. Ẩn nhóm không có gợi ý.

## Cách chọn phụ kiện theo màu

1. Với mỗi dòng váy, đọc option `Color` theo tên, bất kể vị trí so với `Size`. Các size cùng mẫu và cùng màu dùng chung ảnh phối.
2. Lấy danh sách `custom.compatible_accessories` của từng váy. Phụ kiện, kể cả giày, chỉ có một option là `Color`. Mỗi variant cần có ảnh riêng.
3. Tìm variant có màu trùng với váy sau khi bỏ khoảng trắng hai đầu và chuyển về chữ thường. `Red` và `Burgundy` là hai màu khác nhau. Bỏ qua phụ kiện thiếu mã, sai cấu trúc option hoặc thiếu variant đúng màu.
4. Gộp gợi ý theo màu và loại trùng theo **variant ID**. Hai váy Burgundy cùng tương thích với một túi Burgundy chỉ hiện một thẻ túi. Chọn một lần thêm một túi và cập nhật ảnh cả hai váy. Váy White có nhóm riêng và không dùng túi Burgundy để tra ảnh.

## Chọn, bỏ chọn và tính tiền

Áp dụng **phương án B**. Shopify lưu phụ kiện như sản phẩm thật và tính giá, giảm giá, tồn kho, số lượng giỏ hàng và tổng tiền. Chỉ ẩn dòng phụ kiện trong drawer khi có một thẻ quản lý được chính xác dòng đó. Giữ dòng trong DOM để bảo toàn chỉ số của bộ chỉnh số lượng.

| Trạng thái | Hành vi |
|---|---|
| Chưa chọn và còn hàng | Thẻ hiển thị giá variant. Tích chọn thêm đúng variant với số lượng 1. |
| Có đúng một dòng | Thẻ đã tích, hiển thị giá cuối cùng của dòng và số lượng nếu lớn hơn 1. Bỏ tích xóa toàn bộ dòng bằng `item.key` với `quantity: 0`. |
| Cùng variant trên nhiều dòng riêng biệt | Giữ trạng thái đã tích, khóa checkbox và hiện các dòng để khách xóa riêng bằng Remove. Khi còn một dòng, checkbox quản lý dòng đó. |
| Hết hàng | Khóa thẻ chưa chọn và báo hết hàng. Nếu đã có trong giỏ, khách vẫn có thể bỏ chọn. |
| Xóa váy tương thích cuối cùng | Ẩn gợi ý tương ứng, giữ phụ kiện đã mua và hiện lại dòng để khách quản lý. |
| Đang gửi yêu cầu hoặc Shopify từ chối | Chặn thao tác lặp trong lúc chờ. Khi bị từ chối, báo lỗi và giữ trạng thái trước đó. |

Sau mỗi thay đổi, lấy giỏ Shopify làm nguồn dữ liệu để cập nhật ảnh, checkbox, số lượng và tổng tiền. Khi mở lại drawer hoặc tải lại trang, lựa chọn được xác định từ các dòng thực tế trong giỏ.

**Ví dụ minh họa** với một váy Burgundy giá $99.99, mỗi món có số lượng 1 và chưa có giảm giá. Giá trong bảng chỉ dùng để kiểm tra, không ghi cố định vào theme.

| Lựa chọn | Thumbnail của váy | Số món | Tổng tiền |
|---|---|---:|---:|
| Chưa chọn | Ảnh gốc | 1 | $99.99 |
| Túi $20 | Váy + túi | 2 | $119.99 |
| Thêm vương miện $15 | Váy + túi + vương miện | 3 | $134.99 |
| Thêm giày $30 | Váy + cả ba phụ kiện | 4 | $164.99 |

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

### Thử nhanh với Rosabelle Princess Dress và một túi

| Trường trên Product | Rosabelle Princess Dress | Bag |
|---|---|---|
| Option của variant | `Color = Burgundy`, `Size = 1` | Chỉ `Color = Burgundy` |
| Accessory Code | Để trống | `bag` |
| Compatible Accessories | Chọn sản phẩm Bag | Để trống |
| Accessory Previews | Chọn entry ảnh phối ở bước 3 | Để trống |

1. Tạo Bag có giá, còn hàng, hiển thị trên Online Store và gán ảnh túi cho variant Burgundy. Dùng option `Color` ngay cả khi chỉ thử một màu. Metafield `Color Custom` không thay thế option này.
2. Trên váy, chọn Bag trong Compatible Accessories và lưu. Có thể để trống Accessory Previews để thử trước. Thêm váy Burgundy vào giỏ, kiểm tra thẻ Bag, tích và bỏ tích để kiểm tra số món và tổng tiền. Ảnh váy vẫn là ảnh gốc.
3. Tạo một entry `accessory_preview` với `name = Rosabelle Burgundy Bag`, `color = Burgundy`, `combination_key = bag` và `preview_image` là ảnh váy phối túi. Gắn entry vào Accessory Previews của váy và lưu. Tích Bag để kiểm tra thumbnail đổi sang ảnh phối, bỏ tích để kiểm tra ảnh gốc.
4. Khi thử đủ ba thẻ, tạo thêm Tiara (mã `crown`) và Shoes (mã `shoes`) rồi chọn cả ba sản phẩm trên váy theo thứ tự muốn hiển thị. Bổ sung các ảnh phối còn lại theo bảng dưới.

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

Gắn các entry vào `custom.accessory_previews` của từng mẫu váy. Với màu Burgundy, tạo bộ tương tự và điền `Burgundy` vào trường `color`. Dùng ảnh có cùng tỷ lệ với ảnh gốc.

Với từng dòng váy, lấy mã các phụ kiện tương thích, cùng màu và đang có trong giỏ. Loại trùng, sắp xếp theo thứ tự chữ cái rồi ghép bằng dấu `+`. Số lượng và thứ tự thêm không ảnh hưởng đến khóa. Tìm entry khớp cả `color` và `combination_key`. Nếu chưa chọn, thiếu màu, thiếu tổ hợp hoặc thiếu ảnh, giữ ảnh gốc của dòng váy. Việc thay thumbnail không đổi variant hay giá váy.

## Kiến trúc

- snippets/cart-drawer.liquid đặt cart-accessories sau cart-products và trước cart-summary. assets/cart-accessories.css tạo hàng cuộn ngang.
- snippets/cart-summary.liquid dùng `in_drawer` để giới hạn việc ẩn nhóm thanh toán nhanh trong drawer.
- snippets/cart-line-color.liquid đọc Color theo tên. snippets/cart-accessories.liquid chọn variant và render trạng thái checkbox theo cart. snippets/cart-accessory-preview.liquid tạo khóa màu và tổ hợp để snippets/cart-products.liquid tìm ảnh.
- assets/cart-accessories.js dùng Theme.routes, CartLinesUpdateEvent và section rendering của Horizon. Không lưu lựa chọn riêng trong trình duyệt.

## Kiểm tra trên theme preview

Đã thử logic với dữ liệu giả lập và kiểm tra bố cục thẻ ở các chiều rộng 272, 327, 375 và 430 px. Chưa xác minh trên Shopify với dữ liệu thật. Chưa chỉnh Shopify Admin hoặc deploy.

- Kiểm tra thumbnail vẫn nhỏ, thẻ nằm ngay dưới danh sách, nhấn vào ảnh hoặc tên đều đổi lựa chọn. Drawer chỉ còn nút Check out trong khu vực thanh toán.
- Thêm váy đỏ, kiểm tra ảnh và giá của 3 variant đỏ. Chọn từng tổ hợp, bỏ chọn, tải lại trang và kiểm tra subtotal, cart count và checkout.
- Thêm váy trắng và một váy đỏ khác. Kiểm tra nhóm màu, ảnh phối riêng từng mẫu và việc dùng chung phụ kiện đỏ.
- Thử phụ kiện hết hàng, thiếu ảnh phối, dòng số lượng 2 và nhiều dòng cùng variant. Xóa váy cuối cùng và kiểm tra có thể xóa phụ kiện còn lại.
- Kiểm tra thao tác bàn phím, cuộn trên điện thoại, lỗi mạng và mở lại drawer. Không deploy hoặc push khi chưa được yêu cầu.
