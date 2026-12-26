var man = [
  {
    id: 1,
    name: "The Cosmo (Đen) Quần short khaki",
    code: "TC1025011BA",
    price: "250.000",
    image: "image1.png"
  },
  {
    id: 2,
    name: "Quần baggy đen sang trọng QQ",
    code: "TC1025011BA",
    price: "398.000",
    image: "image2.png"
  },
  {
    id: 3,
    name: "The Cosmo (Đen) Quần short khaki",
    code: "TC1025011BA",
    price: "300.000",
    image: "image3.png"
  },
  {
    id: 4,
    name: "The Cosmo (Đen) Quần short khaki",
    code: "TC1025011BA",
    price: "300.000",
    image: "image4.png"
  }
];

var woment = [
  {
    id: 1,
    name: "Váy Fashion",
    code: "TC1025011BA",
    price: "250.000",
    image: "image5.png"
  },
  {
    id: 2,
    name: "Áo thun phối váy ngắn",
    code: "TC1025011BA",
    price: "398.000",
    image: "image6.png"
  },
  {
    id: 3,
    name: "Áo khoác",
    code: "TC1025011BA",
    price: "300.000",
    image: "image7.png"
  },
  {
    id: 4,
    name: "Áo thun",
    code: "TC1025011BA",
    price: "300.000",
    image: "image7.png"
  }
];

function showList(list, containerId) {
  var demo = "";
  for (let i = 0; i <= list.length - 1; i++) {
    demo += '<div class="col-3 mb-3">';
    demo += '<div class="card" style="width: 18rem;">';
    demo += '<img src="' + list[i].image + '" class="card-img-top" style="height:400px;">';
    demo += '<div class="card-body">';
    demo += '<h5 class="card-title">' + list[i].name + "</h5>";
    demo += '<p class="card-text">' + list[i].price + "</p>";
    demo += '<a href="#" class="btn btn-primary" onclick="order()">Đặt mua</a>';
    demo += "</div>";
    demo += "</div>";
    demo += "</div>";
  }
  document.getElementById(containerId).innerHTML += demo;
}

function listProducts() {
  showList(man, "men");
  showList(woment, "woment");
}

function order() {
  alert("thank you your order ");
}