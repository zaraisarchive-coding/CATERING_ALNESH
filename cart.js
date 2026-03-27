let cart = JSON.parse(localStorage.getItem("cart")) || [];
let tbody = document.getElementById("cart-body");

// 🔹 TAMPILKAN CART
function tampilkanCart() {
  tbody.innerHTML = "";

  cart.forEach((item, index) => {
    let row = `
      <tr>
        <td><img src="${item.gambar}" width="80"></td>
        <td>${item.nama}</td>
        <td>Rp ${item.harga.toLocaleString("id-ID")}</td>
        <td>
          <button onclick="kurang(${index})">-</button>
          <span class="qty">${item.qty}</span>
          <button onclick="tambah(${index})">+</button>
        </td>
        <td>Rp ${(item.harga * item.qty).toLocaleString("id-ID")}</td>
        <td><button onclick="hapus(${index})">🗑</button></td>
      </tr>
    `;
    tbody.innerHTML += row;
  });

  hitungTotal();
}

// 🔹 TAMBAH QTY
function tambah(index) {
  cart[index].qty++;
  updateCart();
}

// 🔹 KURANG QTY
function kurang(index) {
  if (cart[index].qty > 1) {
    cart[index].qty--;
  }
  updateCart();
}

// 🔹 HAPUS ITEM
function hapus(index) {
  cart.splice(index, 1);
  updateCart();
}

// 🔹 UPDATE CART
function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  tampilkanCart();
}

// 🔹 HITUNG TOTAL
function hitungTotal() {
  let total = 0;

  cart.forEach(item => {
    total += item.harga * item.qty;
  });

  document.getElementById("total-harga").innerText =
    "Rp " + total.toLocaleString("id-ID");
}

// 🔥 LOAD SAAT HALAMAN DIBUKA
tampilkanCart();