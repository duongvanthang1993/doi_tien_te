function tinh_tien() {
    let amout = document.getElementById("tinhtien").value;
    let from = document.getElementById("from_currency").value;
    let to = document.getElementById("to_currency").value;

    let hienthi = document.getElementById("tinh_tien");
    let result =0;


    if (from === "vietnam" && to === "VND") {
        result = amout;
    } else if (from ==="hoaky" && to ==="USA"){
        result =amout;
    }else if ( from === "vietnam" && to ==="USA"){
        result= amout/25000;
    }else if (from === "hoaky" && to ==="VND"){
        result =amout *25000;
    }
    hienthi.innerText ="Relsult:" + result + " " +to ;
}