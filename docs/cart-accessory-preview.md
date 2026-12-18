# Shopify Cart Drawer — Accessory Preview

## Bối cảnh
Shopify theme hiện có 3–4 mẫu váy và 3–4 phụ kiện. Người dùng đã cấu hình metafields và metaobject trong Shopify Admin. Cần triển khai trên theme hiện tại, không tạo app/backend riêng.

## Yêu cầu nghiệp vụ
- Hiển thị danh sách phụ kiện tương thích bên dưới các sản phẩm váy trong cart drawer. Lấy hợp (union) danh sách phụ kiện của tất cả váy, loại trùng theo product ID.
- Phụ kiện là Shopify Product thật, có variant ID, giá, SKU và tồn kho riêng. Chọn phụ kiện phải thêm variant vào cart thật, bỏ chọn phải xóa dòng phụ kiện tương ứng. Shopify tính giá, giảm giá, tồn kho và checkout; không tự cộng giá bằng JS.
- Mỗi váy có ảnh phối phụ kiện được chuẩn bị sẵn. Khi cart thay đổi, tất cả váy tương thích cập nhật ảnh theo tổ hợp phụ kiện thực tế trong cart.

## Ghi chú để tiếp tục ở nhà

Đã phân tích theme Horizon và đề xuất kế hoạch. Chưa triển khai code. Cần chốt cách phân biệt màu trước khi duyệt kế hoạch. Có thể điền trực tiếp vào các dòng **Trả lời** bên dưới.

### Sáu quyết định đã chốt

| Câu hỏi | Quyết định |
|---|---|
| 1. Hai váy cùng tương thích với Bag thì mua mấy Bag? | Chọn một lần chỉ thêm và tính tiền 1 Bag. Cả hai váy đều cập nhật ảnh. |
| 2. Phụ kiện có nhiều variant không? | Hiện mỗi phụ kiện chỉ có một variant. Nếu sau này có nhiều variant, cần chốt cách chọn trước. |
| 3. Váy có nhiều màu không? | Có. Các màu là variant của cùng một sản phẩm váy. |
| 4. Hiển thị phụ kiện đã chọn ở đâu? | Phương án A. Giữ dòng sản phẩm trong giỏ với giá, số lượng và nút xóa. Card phụ kiện đồng thời hiển thị trạng thái đã chọn. |
| 5. Bỏ chọn Bag khi một dòng có số lượng 2 thì sao? | Phương án A. Xóa toàn bộ dòng đó bằng `item.key`, đưa số lượng về 0. Trường hợp có nhiều dòng riêng biệt xem câu 4 bên dưới. |
| 6. Khu vực phụ kiện có bố cục gì? | Phương án B. Card cuộn ngang dưới danh sách sản phẩm, trước phần tổng tiền. |

### Câu hỏi còn mở

#### 1. Có đồng ý thêm trường `color` vào metaobject `accessory_preview` không?

Đề xuất dùng trường **Color** với key `color`, kiểu Single line text. Giữ nguyên `combination_key`. Mỗi entry gắn với một màu và một tổ hợp phụ kiện. Đây là đề xuất chưa được duyệt, chưa thay đổi Shopify Admin.

Ví dụ hai entry của cùng một mẫu váy:

| Màu | Tổ hợp | Ảnh minh họa |
|---|---|---|
| Pink | `bag+crown` | `pink-bag-crown.webp` |
| White | `bag+crown` | `white-bag-crown.webp` |

Nếu đồng ý, cần điền màu cho cả các entry cũ. Khi chưa xác định được màu hoặc thiếu ảnh đúng màu và tổ hợp, giữ ảnh gốc của dòng váy.

**Trả lời** — Đồng ý / Muốn dùng cách khác (ghi rõ) …

#### 2. Tên option màu trong Shopify Admin là gì?

Ghi đúng tên option (ví dụ `Color`, `Colour`, `Màu sắc`) và một vài giá trị thực tế. Tất cả mẫu váy có dùng cùng tên option không? Nếu khác, ghi theo từng mẫu. Theme có thể đọc `item.options_with_values` mà không cần giả định màu luôn ở vị trí đầu tiên.

**Trả lời** — Tên mẫu váy … · Tên option … · Các giá trị màu …

#### 3. Các size cùng màu có dùng chung ảnh phối được không?

Ví dụ Pink / S và Pink / M cùng chọn Bag. Nếu hai size cần ảnh khác nhau, ghi rõ mẫu váy và size ngoại lệ để xem lại cách tra ảnh.

**Trả lời** — Dùng chung / Có ngoại lệ …

#### 4. Bỏ chọn thế nào khi cùng một phụ kiện nằm trên nhiều dòng?

Ví dụ có hai dòng Bag với nội dung cá nhân hóa khác nhau, mỗi dòng có một `item.key` riêng. Đề xuất giữ card ở trạng thái đã chọn khi còn ít nhất một dòng Bag và hướng khách xóa từng dòng bằng nút Remove hiện có. Tránh tự chọn một dòng hoặc xóa hết các dòng có cùng product ID.

**Trả lời** — Đồng ý / Quy tắc khác …

### Kiểm tra sau khi chốt

- [ ] Đối chiếu một mẫu váy thật có hai màu, tên option và các entry ảnh phối trong Shopify Admin.
- [ ] Thử cùng mẫu váy với hai màu trong giỏ và 1 Bag. Mỗi dòng phải hiện đúng màu. Nếu chỉ một màu có ảnh phối, dòng còn lại giữ ảnh gốc.
- [ ] Thử riêng hai trường hợp Bag số lượng 2 trên một dòng và Bag nằm trên hai dòng khác nhau.
- [ ] Khi triển khai carousel, kiểm tra khả năng tái sử dụng `snippets/roselune-rail.liquid` và `assets/roselune-carousel.js` sau khi drawer render lại.

## Schema đã cấu hình
| Owner | Namespace/key | Type |
|---|---|---|
| Product phụ kiện | custom.accessory_code | single_line_text_field |
| Product váy | custom.compatible_accessories | list.product_reference |
| Product váy | custom.accessory_previews | list.metaobject_reference |

Metaobject type: `accessory_preview` (Accessory Preview).
- `name`: single line text, tên quản trị.
- `combination_key`: single line text.
- `preview_image`: file reference, image.
- Entry phải Active nếu bật publishable status.

Accessory Code chỉ điền trên phụ kiện, ví dụ `bag`, `crown`, `necklace`, `gloves`. Mã duy nhất, viết thường, không khoảng trắng hoặc dấu +. Váy để trống. Compatible Accessories và Accessory Previews chỉ cấu hình trên váy. Kiểm tra tên/key thực tế trước khi code; không hardcode ID hoặc URL ảnh.

## Resolve ảnh
1. Đọc cart.items và product metafields bằng Liquid; Ajax cart JSON không mặc định chứa product metafields.
2. Với từng dòng váy, lấy các product ID phụ kiện tương thích và giao với các product ID phụ kiện đang có trong cart (quantity > 0).
3. Lấy accessory_code, loại trùng, sort alphabet, join '+'. Ví dụ Crown + Bag => `bag+crown`, không phụ thuộc thứ tự thêm. Số lượng không ảnh hưởng key.
4. Trong accessory_previews.value của váy, tìm entry có combination_key.value khớp chính xác và xác minh đúng màu của dòng váy trước khi dùng preview_image.value. Render bằng image_url/image_tag phù hợp theme.
5. Nếu không có phụ kiện, thiếu cấu hình hoặc không tìm thấy ảnh thì dùng ảnh gốc của cart line/variant. Không đổi variant, giá hay dữ liệu order.
6. Váy có nhiều màu. Schema hiện tại chưa phân biệt ảnh theo màu. Khi chưa xác minh được màu, giữ ảnh gốc. Xem các câu hỏi còn mở trước khi mở rộng schema.

## Kiến trúc ưu tiên
- Đọc source theme và AGENTS.md hiện có trước. Tìm cart drawer section/snippet, cart JS, event bus, cơ chế section rendering, price formatting và image markup hiện tại.
- Tận dụng Liquid để render danh sách phụ kiện, trạng thái selected và ảnh preview; JavaScript dùng cơ chế cart mutation sẵn có. Dùng Ajax Cart API locale-aware (`window.Shopify.routes.root`) và bundled section rendering nếu phù hợp theme. Add qua cart/add.js với variant ID; xóa qua cart/change.js bằng line item key (không dùng product ID làm line key).
- Cập nhật cart drawer, subtotal, cart count và các section liên quan từ response; xử lý trường hợp section HTML null bằng cơ chế refresh phù hợp. Không tạo hệ thống cart state song song, không lưu lựa chọn bằng localStorage.
- Giữ UI, CSS, accessibility, focus, drawer open state và luồng cart hiện tại. Chống click liên tục/race condition, xử lý lỗi API/hết hàng, không đổi preview nếu mutation thất bại. Dùng event delegation hoặc lifecycle của theme để event không mất sau render.
- Nếu phụ kiện có nhiều variant, xác nhận cách chọn variant trước; không âm thầm chọn sai màu/size. Nếu nhiều cart line cùng product, xác định rõ hành vi bỏ chọn để không xóa nhầm line có properties khác.
- Chỉ sửa file cần thiết, theo conventions hiện tại. Không sửa schema Shopify Admin, không deploy/push/commit khi chưa được yêu cầu.

## Acceptance criteria
- Thêm váy: hiện đúng phụ kiện tương thích, ảnh gốc nếu chưa chọn.
- Chọn Bag: thêm product thật, subtotal tăng theo Shopify, ảnh váy đổi sang entry bag.
- Chọn Crown: key bag+crown; tất cả váy tương thích cập nhật ảnh riêng.
- Bỏ Crown: key bag; xóa đúng dòng, subtotal cập nhật.
- Bỏ hết phụ kiện: ảnh gốc. Refresh/mở lại drawer: trạng thái đúng theo cart.
- Thêm váy thứ hai khi đã có phụ kiện: preview đúng; phụ kiện không tương thích không áp dụng; danh sách upsell không trùng.
- Tăng/giảm quantity: preview dựa trên sự hiện diện, không dựa trên số lượng. Hết hàng/lỗi API: thông báo và giữ trạng thái đúng.
- Thiếu entry: fallback ảnh gốc. Xóa hết váy: ẩn upsell, không tự xóa phụ kiện đã mua nếu chưa có yêu cầu.
- Checkout có đủ các sản phẩm và giá thực tế. Không ảnh hưởng luồng cart hiện có.

## Yêu cầu Codex khi bắt đầu
Đọc repository trước, báo cáo file liên quan, luồng cart hiện tại, cách tích hợp, danh sách file dự kiến sửa, rủi ro và câu hỏi còn thiếu. Chưa sửa code cho tới khi người dùng duyệt kế hoạch. Sau khi duyệt, triển khai và kiểm tra bằng công cụ sẵn có (ví dụ Shopify Theme Check nếu đã cài), báo cáo diff, test đã chạy và test chưa thể xác minh. Không tự deploy lên production.
