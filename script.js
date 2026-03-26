let cart = [];
let total = 0;

// 1. TAMPILAN MENU
function loadDisplayMenus() {
  const container = document.getElementById("main-menu-container");
  if (!container) return;

  const storedMenus = JSON.parse(localStorage.getItem("mie_gacor_menus")) || [];

  if (storedMenus.length === 0) {
    container.innerHTML = `<p class="col-span-full text-center text-slate-400 py-10 italic">Menu belum tersedia.</p>`;
    return;
  }

  container.innerHTML = storedMenus
    .map(
      (m) => `
    <div class="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100 p-3 md:p-4 flex flex-col justify-between">
        <div>
            <img src="${m.image}" class="w-full h-32 md:h-48 object-cover rounded-xl mb-3 shadow-sm" onerror="this.src='https://placehold.co/400x300?text=Mie+Gacor'"/>
            <h3 class="text-sm md:text-lg font-black leading-tight mb-1 text-slate-800 uppercase">${m.name}</h3>
            <p class="text-red-600 font-black text-sm md:text-xl">Rp ${m.price.toLocaleString()}</p>
        </div>
        <button onclick="addToCart('${m.name}', ${m.price})" class="mt-4 w-full bg-slate-800 text-white py-2 rounded-xl text-xs md:text-sm font-bold hover:bg-red-600 transition">
            + Tambah
        </button>
    </div>
  `,
    )
    .join("");
}

// 2. KERANJANG
function addToCart(name, price) {
  const existingItem = cart.find((item) => item.name === name);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  updateUI();
  // Tidak otomatis openCheckout() di mobile agar tidak mengganggu saat pilih menu lain
  if (window.innerWidth > 768) openCheckout();
}

function updateUI() {
  total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const count = cart.reduce((acc, item) => acc + item.qty, 0);

  document.getElementById("cart-count").innerText = count;
  document.getElementById("total-checkout").innerText =
    `Rp ${total.toLocaleString()}`;
  renderCheckoutList();
}

function renderCheckoutList() {
  const list = document.getElementById("checkout-list");
  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = `<div class="text-center py-10 text-slate-400 italic">Keranjang kosong</div>`;
    return;
  }

  list.innerHTML = cart
    .map(
      (item, index) => `
    <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
        <div class="flex-grow">
            <h4 class="font-bold text-xs md:text-sm text-slate-800">${item.name}</h4>
            <p class="text-[10px] md:text-xs text-red-600 font-bold">@Rp ${item.price.toLocaleString()}</p>
        </div>
        <div class="flex items-center gap-3">
            <button onclick="changeQty(${index}, -1)" class="text-slate-400 hover:text-red-500"><i class="fas fa-minus-circle"></i></button>
            <span class="font-bold text-sm">${item.qty}</span>
            <button onclick="changeQty(${index}, 1)" class="text-slate-400 hover:text-green-500"><i class="fas fa-plus-circle"></i></button>
        </div>
    </div>
  `,
    )
    .join("");
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  updateUI();
}

// 3. UI CONTROL
function openCheckout() {
  document.getElementById("checkout-page").classList.add("cart-open");
  document.getElementById("cart-overlay").style.display = "block";
  document.body.style.overflow = "hidden"; // Kunci scroll latar belakang
}

function closeCheckout() {
  document.getElementById("checkout-page").classList.remove("cart-open");
  document.getElementById("cart-overlay").style.display = "none";
  document.body.style.overflow = "auto"; // Aktifkan scroll kembali
}

function payNow() {
  if (cart.length === 0) return alert("Keranjang masih kosong!");
  let text = "Halo Admin Mie Gacor! Saya mau pesan:%0A%0A";
  cart.forEach((item, i) => {
    text += `${i + 1}. ${item.name} (${item.qty}x) = Rp ${(item.price * item.qty).toLocaleString()}%0A`;
  });
  text += `%0A*TOTAL BAYAR: Rp ${total.toLocaleString()}*`;
  window.open(`https://wa.me/628123456789?text=${text}`, "_blank");
}

document.addEventListener("DOMContentLoaded", loadDisplayMenus);
