const income = document.getElementById('totalIncome');
const expense = document.getElementById('totalExpense');
const totalBalance = document.getElementById('totalBalance');
const addBtn = document.getElementById('addTransaction');
const transactionList = document.getElementById('transactionList');
;
let transactions = JSON.parse(localStorage.getItem("transaksiData")) || [];


function tambahTransaksi() {
    const itemName = document.getElementById('itemName');
    const itemAmount = document.getElementById('itemAmount');
    const itemType = document.getElementById('itemType');
    let tanggal = new Date();
    const formatIndonesia = tanggal.toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
        });
    let transaction = {
        id : formatIndonesia,
        name: itemName.value,
        amount: Number(itemAmount.value),
        type : itemType.value
    }
    
    if (transaction.name == "" || transaction.amount <= 0) {
        alert("Nama dan jumlah harus diisi")
        return
    }

    transactions.push(transaction);
    localStorage.setItem("transaksiData", JSON.stringify(transactions));
    renderTransaksi();
    itemName.value = "";
    itemAmount.value = "";
}

function renderTransaksi() {
    transactionList.innerHTML = "";
    transactions.forEach(t => {
        const li = document.createElement('li');
        li.classList.add('grid', 'grid-cols-4', 'items-center', 'border-b', 'p-3', 'rounded-xl', 'gap-5', 'text-sm');
        li.innerHTML = `<span>${t.id}</span> <span>${t.type}</span> ${t.name} <span>Rp ${t.amount.toLocaleString('id-ID')}</span>`;

        if (t.type == "expense") {
            li.classList.add('bg-red-100' , 'text-red-900');
            li.classList.remove('bg-green-100','text-green-900');
        } else{
            li.classList.add('bg-green-100', 'text-green-900');
            li.classList.remove('bg-red-100', 'text-red-900');
        }
        transactionList.appendChild(li);
    })
}

function resetTransaksi() {
    if (confirm("Reset catatan keuangan anda?")) {
        localStorage.removeItem("transaksiData");
        transactions = []
    }
    renderTransaksi();
    hitungTotal();
}


function hitungTotal() {
    let pemasukan = transactions.filter(t => t.type == "income").reduce((a, b) => a + b.amount, 0);
    let pengeluaran = transactions.filter(t => t.type == "expense").reduce((a, b) => a + b.amount, 0);
    

    let saldo = pemasukan - pengeluaran;
    income.innerText = `Rp ${pemasukan.toLocaleString('id-ID')}`;
    expense.innerText = `Rp ${pengeluaran.toLocaleString('id-ID')}`;
    totalBalance.innerText = `Rp ${saldo.toLocaleString('id-ID')}`;
}

addBtn.addEventListener("click", () => {
    tambahTransaksi();
})

hitungTotal();
renderTransaksi();