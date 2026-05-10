const income = document.getElementById('totalIncome');
const expense = document.getElementById('totalExpense');
const totalBalance = document.getElementById('totalBalance');
const addBtn = document.getElementById('addTransaction');
const transactionList = document.getElementById('transactionList');

const parseTransaksi = JSON.parse(localStorage.getItem("transaksi"));
let transactions = [];

function tambahTransaksi() {
    const itemName = document.getElementById('itemName');
    const itemAmount = document.getElementById('itemAmount');
    const itemType = document.getElementById('itemType');
    let transaction = {
        name: itemName.value,
        amount: Number(itemAmount.value),
        type : itemType.value
    }
    
    if (transaction.name == "" || transaction.amount <= 0) {
        alert("Nama dan jumlah harus diisi")
        return
    }

    localStorage.setItem("transaksi", JSON.stringify(transaction));
    transactions.push(parseTransaksi);
    renderTransaksi();
    itemName.value = "";
    itemAmount.value = "";
}

function renderTransaksi() {
    transactionList.innerHTML = "";
    transactions.forEach(t => {
        const li = document.createElement('li');
        li.classList.add('flex', 'justify-between', 'border-b', 'p-2');
        li.innerHTML = `<span>${t.type}</span> ${t.name} <span>${t.amount}</span>`;
        transactionList.appendChild(li);
    })
}

function hitungTotal() {
    
}

addBtn.addEventListener("click", () => {
    tambahTransaksi();
})
