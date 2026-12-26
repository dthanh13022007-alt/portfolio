// ===== Dữ liệu chi tiết dự án =====
const duAn = {
  1: {
    ten: "Quản lý sách thư viện (Java)",
    baiToan: "Thư viện cần chương trình quản lý sách: thêm, xem, tìm, xóa, sửa và tính thành tiền theo từng loại sách.",
    chucNang: "Quản lý danh sách sách bằng ArrayList; sách giáo khoa và sách tham khảo kế thừa lớp Sach và tính thành tiền khác nhau; thống kê theo loại; báo lỗi khi dữ liệu sai hoặc không tìm thấy sách; đọc ghi file SACH.TXT.",
    dongGop: "Tự làm các bài thực hành theo từng tuần của môn Lập trình hướng đối tượng.",
    khoKhan: "Chuyển từ lưu mỗi sách bằng một chuỗi sang dùng lớp Sach và các lớp kế thừa. Mình xử lý bằng cách tách thuộc tính, getter/setter và constructor cho từng lớp.",
    ketQua: "Chương trình chạy được trên console với các chức năng ở trên."
  },
  2: {
    ten: "MyMeal: quản lý ăn uống và đi chợ",
    baiToan: "Cần một ứng dụng giúp lên thực đơn theo tuần, lập danh sách đi chợ và theo dõi chi tiêu ăn uống.",
    chucNang: "Thực đơn 7 ngày theo bữa, công thức kèm nguyên liệu, danh sách đi chợ tự tổng hợp, kho thực phẩm, theo dõi ngân sách, sao lưu và khôi phục bằng tệp JSON.",
    dongGop: "Tự đề ra ý tưởng và yêu cầu, thử nghiệm ứng dụng. Code được viết với sự hỗ trợ của AI.",
    khoKhan: "Windows không build được file cài cho iOS nên dùng GitHub Actions chạy trên máy macOS. Dữ liệu lưu trên thiết bị có thể mất nên thêm chức năng xuất và nhập bản sao lưu.",
    ketQua: "Bản web chạy ổn và lưu dữ liệu offline được. Phần đóng gói iOS đã cấu hình, đang chờ xác nhận build thành công và thử cài trên iPhone."
  },
  3: {
    ten: "Website Portfolio cá nhân",
    baiToan: "Cần một trang giới thiệu bản thân và các dự án, xem được trên máy tính và điện thoại.",
    chucNang: "Menu thu gọn trên điện thoại, lọc dự án theo nhóm, hộp chi tiết dự án, kiểm tra form liên hệ, chuyển giao diện sáng/tối và lưu bằng localStorage, nút về đầu trang.",
    dongGop: "Chọn nội dung và bố cục, kiểm tra từng chức năng, học cách giải thích code. Code được viết và rà soát với sự hỗ trợ của AI.",
    khoKhan: "Giữ code đơn giản đúng phạm vi bài học, và làm cho hộp chi tiết, kiểm tra form hoạt động bằng JavaScript.",
    ketQua: "Hoàn thành đủ các khu vực và chức năng mà đề cuối kỳ yêu cầu."
  }
};

// ===== 1. Menu trên điện thoại =====
const moMenu = () => {
  document.querySelector("nav").classList.toggle("mo");
};

// ===== 2. Lọc dự án theo nhóm =====
const locDuAn = nutDuocChon => {
  const nhom = nutDuocChon.dataset.nhom;

  document.querySelectorAll("button[data-nhom]").forEach(nut => nut.classList.remove("on"));
  nutDuocChon.classList.add("on");

  document.querySelectorAll("article").forEach(the => {
    the.hidden = !(nhom === "all" || the.dataset.nhom === nhom);
  });
};

// ===== 3. Mở và đóng chi tiết dự án =====
// Phím Escape do thẻ <dialog> tự đóng khi mở bằng showModal()
const hopThoai = document.querySelector("#hop-thoai");

const themMuc = (tieuDe, noiDung) => {
  const muc = document.createElement("p");
  muc.textContent = `${tieuDe}: ${noiDung}`;
  document.querySelector("#noi-dung-hop").append(muc);
};

const moChiTiet = id => {
  const thongTin = duAn[id];

  document.querySelector("#tieu-de-hop").textContent = thongTin.ten;
  document.querySelector("#noi-dung-hop").textContent = "";
  themMuc("Bài toán", thongTin.baiToan);
  themMuc("Chức năng chính", thongTin.chucNang);
  themMuc("Đóng góp cá nhân", thongTin.dongGop);
  themMuc("Khó khăn và cách xử lý", thongTin.khoKhan);
  themMuc("Kết quả", thongTin.ketQua);

  hopThoai.showModal();
};

// ===== 4. Kiểm tra biểu mẫu liên hệ =====
const baoLoi = (id, thongBao) => {
  document.querySelector(`#loi-${id}`).textContent = thongBao;
  return thongBao === "";
};

const kiemTraForm = event => {
  event.preventDefault();

  const ten = document.querySelector("#ten").value.trim();
  const email = document.querySelector("#email").value.trim();
  const chuDe = document.querySelector("#chu-de").value.trim();
  const noiDung = document.querySelector("#noi-dung").value.trim();
  const mauEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const tenHopLe = baoLoi("ten", ten === "" ? "Vui lòng nhập họ tên." : "");
  const emailHopLe = baoLoi("email", mauEmail.test(email) ? "" : "Email chưa đúng định dạng, ví dụ ten@gmail.com.");
  const chuDeHopLe = baoLoi("chu-de", chuDe.length >= 5 ? "" : "Chủ đề cần ít nhất 5 ký tự.");
  const noiDungHopLe = baoLoi("noi-dung", noiDung.length >= 20 ? "" : "Nội dung cần ít nhất 20 ký tự.");

  document.querySelector("#ket-qua-form").textContent =
    tenHopLe && emailHopLe && chuDeHopLe && noiDungHopLe
      ? "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi."
      : "";
};

// ===== 5. Chuyển giao diện sáng/tối, lưu bằng localStorage =====
const doiGiaoDien = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("dark", document.body.classList.contains("dark"));
};

if (localStorage.getItem("dark") === "true") {
  document.body.classList.add("dark");
}

// ===== 6. Về đầu trang và năm ở footer =====
const veDauTrang = () => {
  window.scrollTo(0, 0);
};

document.querySelector("#nam").textContent = new Date().getFullYear();

// ===== Gắn sự kiện =====
document.querySelector("#nut-menu").addEventListener("click", moMenu);
document.querySelectorAll("button[data-nhom]").forEach(nut => nut.addEventListener("click", () => locDuAn(nut)));
document.querySelectorAll("button[data-id]").forEach(nut => nut.addEventListener("click", () => moChiTiet(nut.dataset.id)));
document.querySelector("#nut-dong").addEventListener("click", () => hopThoai.close());
document.querySelector("#form-lien-he").addEventListener("submit", kiemTraForm);
document.querySelector("#nut-theme").addEventListener("click", doiGiaoDien);
document.querySelector("#nut-ve-dau").addEventListener("click", veDauTrang);
