import React, { useState } from "react";

export default function Test() {
  const [page, setPage] = useState("table");
  const [paymentMode, setPaymentMode] = useState("Cash");
  const [editMode, setEditMode] = useState(false);
  const [searchField, setSearchField] = useState("Name");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Initial data
  const [vouchers, setVouchers] = useState([
    {
      voucherNo: 43,
      name: "BHALCHANDRA ISHWAR PATIL",
      mobile: "9371044426",
      amount: 4000,
      date: "2025-10-01",
      account: "CISCO CERTIFIED NETWORK ASSOCIATE",
      paymentMode: "Online transfer",
      email: "patil@example.com",
      notes: "RHCSA & RHCE, AMAZON WEB SERVICES",
      bank: "HDFC BANK LTD",
      transactionId: "TXN001",
      dueDate: "2025-10-06",
      dueFees: 16000,
    },
  ]);

  const [formData, setFormData] = useState({
    voucherNo: 44,
    name: "",
    email: "",
    mobile: "",
    date: new Date().toISOString().split("T")[0],
    amount: "",
    paymentMode: "Cash",
    bank: "",
    chequeNo: "",
    chequeDate: "",
    transactionId: "",
    onlinePaymentMode: "",
    accountHead: "",
    notes: "",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "paymentMode") setPaymentMode(value);
  };

  // Save / Update
  const handleSave = () => {
    if (editMode) {
      setVouchers((prev) =>
        prev.map((v) =>
          v.voucherNo === formData.voucherNo ? { ...formData } : v
        )
      );
      alert("Voucher updated successfully!");
    } else {
      setVouchers((prev) => [...prev, { ...formData }]);
      alert("New voucher saved!");
    }
    setPage("table");
    setEditMode(false);
  };

  const handleCancel = () => {
    setPage("table");
    setEditMode(false);
  };

  const handleNewVoucher = () => {
    setFormData({
      voucherNo: vouchers.length
        ? Math.max(...vouchers.map((v) => v.voucherNo)) + 1
        : 1,
      name: "",
      email: "",
      mobile: "",
      date: new Date().toISOString().split("T")[0],
      amount: "",
      paymentMode: "Cash",
      bank: "",
      chequeNo: "",
      chequeDate: "",
      transactionId: "",
      onlinePaymentMode: "",
      accountHead: "",
      notes: "",
    });
    setPaymentMode("Cash");
    setEditMode(false);
    setPage("form");
  };
const handlePrint = (voucherNo) => {
  const v = vouchers.find((x) => x.voucherNo === voucherNo);
  if (!v) return alert("Voucher not found!");

  const amountInWords = (num) => {
    const a = [
      "", "one", "two", "three", "four", "five", "six",
      "seven", "eight", "nine", "ten", "eleven", "twelve",
      "thirteen", "fourteen", "fifteen", "sixteen", "seventeen",
      "eighteen", "nineteen",
    ];
    const b = [
      "", "", "twenty", "thirty", "forty", "fifty",
      "sixty", "seventy", "eighty", "ninety",
    ];
    if (num === 0) return "zero only";
    if (num < 20) return a[num] + " only";
    if (num < 100)
      return b[Math.floor(num / 10)] + " " + a[num % 10] + " only";
    if (num < 1000)
      return (
        a[Math.floor(num / 100)] +
        " hundred " +
        (num % 100 === 0 ? "only" : amountInWords(num % 100))
      );
    if (num < 100000)
      return (
        amountInWords(Math.floor(num / 1000)) +
        " thousand " +
        amountInWords(num % 1000)
      );
    return num + " only";
  };

  const logoPath = `${window.location.origin}/Images/tts.png`;

  const win = window.open("", "_blank");
  win.document.write(`
    <html>
    <head>
      <title>Fees Receipt #${voucherNo}</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        .header { display:flex; align-items:center; justify-content:space-between; }
        .header img { height:60px; }
        .header h2 { text-align:center; flex:1; margin:0; }
        .details, .terms { width:100%; border-collapse:collapse; margin-top:15px; }
        .details td, .details th { border:1px solid #000; padding:6px; font-size:14px; }
        .bold { font-weight:bold; }
        .center { text-align:center; }
        .terms { margin-top:20px; font-size:13px; }
        .small { font-size:13px; }
        .top-info { display:flex; justify-content:space-between; margin-top:8px; font-size:14px; }
      </style>
    </head>
    <body>
      <h2 class="center bold">FEES RECEIPT</h2>

      <div class="header">
        <div style="flex:1;">
          <img src="${logoPath}" alt="Logo" />
        </div>
        <div style="flex:3;">
          <h3>TechnoKraft Training & Solutions</h3>
          <p class="small">
            1st Floor, Kanchwala Avenue,<br/>
            Above Viju’s Dabeli, College Road, Nashik<br/>
            E-mail: info@tts.net.in<br/>
            Mobile No: 02532312447
          </p>
        </div>
        <div style="flex:3;">
          <p><b>${v.name}</b></p>
          <p>Address : - </p>
          <p>Contact No. : ${v.mobile}</p>
          <p>E-mail : ${v.email || "-"}</p>
        </div>
      </div>

      <table class="details">
        <tr>
          <td class="bold">Receipt Date :</td>
          <td>${v.date}</td>
          <td class="bold">Receipt No. :</td>
          <td>${v.voucherNo}</td>
        </tr>
        <tr>
          <td class="bold">Courses :</td>
          <td colspan="3">${v.account || "-"}</td>
        </tr>
        <tr>
          <td class="bold">Amount received :</td>
          <td>${v.amount}</td>
          <td class="bold">Amount received (in words) :</td>
          <td>${amountInWords(Number(v.amount))}</td>
        </tr>
        <tr>
          <td class="bold">Payment mode :</td>
          <td>${v.paymentMode}</td>
          <td class="bold">Cheque No. :</td>
          <td>${v.chequeNo || "NA"}</td>
        </tr>
        <tr>
          <td class="bold">Cheque Dated :</td>
          <td>${v.chequeDate || "NA"}</td>
          <td class="bold">Bank Name :</td>
          <td>${v.bank || "NA"}</td>
        </tr>
        <tr>
          <td class="bold">Online Tranx. No. :</td>
          <td>${v.transactionId || "00"}</td>
          <td class="bold">IFSC Code :</td>
          <td>${v.ifsc || "NA"}</td>
        </tr>
        <tr>
          <td class="bold">Due Date :</td>
          <td>${v.dueDate || "-"}</td>
          <td class="bold">Due Fees :</td>
          <td>${v.dueFees || "-"}</td>
        </tr>
      </table>

      <div class="terms">
        <p class="bold">Terms and Conditions:</p>
        <ul>
          <li>This receipt of fees is an acknowledgement of the payment made to.</li>
          <li>Present this receipt of fees whenever demanded.</li>
          <li>Fees once paid is neither refundable nor transferable under any circumstances.</li>
          <li>This is a computer generated voucher, signature is not required.</li>
        </ul>
      </div>
    </body>
    </html>
  `);

  win.document.close();
  win.print();
};

  const handleEdit = (voucher) => {
    setFormData({ ...voucher });
    setPaymentMode(voucher.paymentMode || "Cash");
    setEditMode(true);
    setPage("form");
  };

  const handleDelete = (voucherNo) => {
    if (window.confirm(`Delete voucher #${voucherNo}?`)) {
      setVouchers((prev) => prev.filter((v) => v.voucherNo !== voucherNo));
      alert("Voucher deleted!");
    }
  };

  // Search + pagination
  const filteredVouchers = vouchers
    .filter((v) => {
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      switch (searchField) {
        case "Name":
          return v.name.toLowerCase().includes(q);
        case "Mobile":
          return v.mobile.includes(q);
        case "Date":
          return v.date.includes(q);
        case "Payment Mode":
          return v.paymentMode.toLowerCase().includes(q);
        default:
          return true;
      }
    })
    .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const totalPages = Math.ceil(vouchers.length / itemsPerPage);
  const nextPage = () => setCurrentPage((p) => Math.min(p + 1, totalPages));
  const prevPage = () => setCurrentPage((p) => Math.max(p - 1, 1));

  // ========== TABLE PAGE ==========
  if (page === "table") {
    return (
      <div className="table-container">
        <style>{`
          .table-container {
            max-width: 1000px;
            margin: 30px auto;
            background: #fff;
            padding: 25px;
            border-radius: 8px;
            box-shadow: 0 0 10px #ccc;
          }
          .header-title { text-align:center; margin-bottom:10px; }
          .toolbar { display:flex; justify-content:space-between; margin:15px 0; }
          .new-btn {
            background:#1976d2; color:white; border:none;
            padding:8px 16px; border-radius:5px; cursor:pointer;
          }
          .export-buttons button {
            margin-left:10px; background:#444; color:white;
            border:none; padding:6px 10px; border-radius:4px; cursor:pointer;
          }
          .filters { display:flex; gap:8px; margin-bottom:10px; }
          .voucher-table { width:100%; border-collapse:collapse; }
          .voucher-table th, .voucher-table td {
            border:1px solid #ddd; padding:8px; text-align:left;
          }
          .voucher-table th { background:#1976d2; color:white; }
          .icon-btn { background:none; border:none; cursor:pointer; font-size:18px; margin-right:5px; }
          .pagination { margin-top:15px; text-align:center; }
          .pagination button { margin:0 5px; padding:5px 12px; cursor:pointer; }
        `}</style>

        <h3 className="header-title">RECEIPT VOUCHERS</h3>

        <div className="toolbar">
          <button className="new-btn" onClick={handleNewVoucher}>
            + New Receipt Voucher
          </button>
          <div className="export-buttons">
            <button>Excel</button>
            <button>CSV</button>
          </div>
        </div>

        <div className="filters">
          <select
            value={searchField}
            onChange={(e) => setSearchField(e.target.value)}
          >
            <option>Name</option>
            <option>Mobile</option>
            <option>Date</option>
            <option>Payment Mode</option>
          </select>
          <input
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <table className="voucher-table">
          <thead>
            <tr>
              <th>VOUCHER NO.</th>
              <th>NAME</th>
              <th>MOBILE</th>
              <th>AMOUNT</th>
              <th>DATE</th>
              <th>ACCOUNT</th>
              <th>PAYMENT MODE</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {filteredVouchers.length ? (
              filteredVouchers.map((v) => (
                <tr key={v.voucherNo}>
                  <td>{v.voucherNo}</td>
                  <td>{v.name}</td>
                  <td>{v.mobile}</td>
                  <td>{v.amount}</td>
                  <td>{v.date}</td>
                  <td>{v.account}</td>
                  <td>{v.paymentMode}</td>
                  <td>
                    <button className="icon-btn" onClick={() => handlePrint(v.voucherNo)}>🖨️</button>
                    <button className="icon-btn" onClick={() => handleEdit(v)}>✏️</button>
                    <button className="icon-btn" onClick={() => handleDelete(v.voucherNo)}>🗑️</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="8" style={{textAlign:"center"}}>No results</td></tr>
            )}
          </tbody>
        </table>

        <div className="pagination">
          <button onClick={prevPage} disabled={currentPage===1}>⬅ Prev</button>
          <span> Page {currentPage} of {totalPages} </span>
          <button onClick={nextPage} disabled={currentPage===totalPages}>Next ➡</button>
        </div>
      </div>
    );
  }

  // ========== FORM PAGE ==========
  return (
    <div className="voucher-container">
      <div className="voucher-card">
        <h3>{editMode ? "EDIT RECEIPT VOUCHER" : "NEW RECEIPT VOUCHER"}</h3>

        <div className="voucher-grid">
          <div>
            <div className="form-group">
              <label>Voucher No.</label>
              <input value={formData.voucherNo} readOnly />
            </div>

            <div className="form-group">
              <label>Name *</label>
              <input name="name" value={formData.name} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input name="email" value={formData.email} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Payment Mode *</label>
              <select name="paymentMode" value={formData.paymentMode} onChange={handleChange}>
                <option>Cash</option>
                <option>Cheque</option>
                <option>Online transfer</option>
              </select>
            </div>

            {(paymentMode === "Cheque" || paymentMode === "Online transfer") && (
              <div className="form-group">
                <label>Bank *</label>
                <select name="bank" value={formData.bank} onChange={handleChange}>
                  <option>--Select--</option>
                  <option>HDFC</option>
                  <option>ICICI</option>
                  <option>SBI</option>
                </select>
              </div>
            )}

            <div className="form-group">
              <label>Notes</label>
              <textarea name="notes" value={formData.notes} onChange={handleChange} />
            </div>
          </div>

          <div>
            <div className="form-group">
              <label>Date *</label>
              <input type="date" name="date" value={formData.date} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Mobile *</label>
              <input name="mobile" value={formData.mobile} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Amount *</label>
              <input name="amount" value={formData.amount} onChange={handleChange} />
            </div>

            {paymentMode === "Cheque" && (
              <>
                <div className="form-group">
                  <label>Cheque No.</label>
                  <input name="chequeNo" value={formData.chequeNo} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Cheque Date</label>
                  <input type="date" name="chequeDate" value={formData.chequeDate} onChange={handleChange} />
                </div>
              </>
            )}

            {paymentMode === "Online transfer" && (
              <>
                <div className="form-group">
                  <label>Transaction ID</label>
                  <input name="transactionId" value={formData.transactionId} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Online Payment Mode</label>
                  <select name="onlinePaymentMode" value={formData.onlinePaymentMode} onChange={handleChange}>
                    <option>--select--</option>
                    <option>Google Pay</option>
                    <option>PhonePe</option>
                    <option>NEFT</option>
                  </select>
                </div>
              </>
            )}

            <div className="form-group">
              <label>Account Head</label>
              <select name="accountHead" value={formData.accountHead} onChange={handleChange}>
                <option>--select--</option>
                <option>Tuition Fees</option>
                <option>Transport Fees</option>
              </select>
            </div>
          </div>
        </div>

        <div className="btn-row">
          <button className="btn primary" onClick={handleSave}>{editMode ? "Update" : "Save"}</button>
          <button className="btn cancel" onClick={handleCancel}>Cancel</button>
        </div>
      </div>

      <style>{`
        .voucher-container { background:#f7f7f7; min-height:100vh; padding:40px; }
        .voucher-card { background:white; padding:30px; border-radius:6px; max-width:1100px; margin:auto; box-shadow:0 0 10px #ccc; }
        .voucher-grid { display:grid; grid-template-columns:1fr 1fr; gap:20px 60px; }
        .form-group { margin-bottom:12px; }
        input, select, textarea { width:100%; padding:8px; border:1px solid #ccc; border-radius:4px; }
        .btn-row { margin-top:20px; display:flex; gap:10px; }
        .btn { border:none; padding:8px 16px; border-radius:4px; cursor:pointer; color:white; }
        .btn.primary { background:#1976d2; }
        .btn.cancel { background:#444; }
      `}</style>
    </div>
  );
}
