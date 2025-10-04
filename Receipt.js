import React, { useState } from "react";

export default function FeesStatus() {
  const [page, setPage] = useState("table"); // table or form
  const [paymentMode, setPaymentMode] = useState("Cash");
  const [editMode, setEditMode] = useState(false);

  const [vouchers, setVouchers] = useState([
    {
      voucherNo: 43,
      name: "BHALCHANDRA ISHWAR PATIL",
      mobile: "9371044426",
      amount: 500,
      date: "2019-12-03",
      account: "PREVIOUS COLLECTION",
      paymentMode: "Online",
      email: "patil@example.com",
      notes: "",
    },
    {
      voucherNo: 42,
      name: "VILAS ANIL GUNJAL",
      mobile: "9371044426",
      amount: 2000,
      date: "2019-11-05",
      account: "PREVIOUS COLLECTION",
      paymentMode: "Cash",
      email: "vilas@example.com",
      notes: "",
    },
    {
      voucherNo: 41,
      name: "RAHUL RAMESH",
      mobile: "9876543210",
      amount: 1000,
      date: "2019-11-05",
      account: "PREVIOUS COLLECTION",
      paymentMode: "Online",
      email: "rahul@example.com",
      notes: "",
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
    ifscCode: "",
    transactionId: "",
    onlinePaymentMode: "",
    accountHead: "",
    notes: "",
  });

  // 🔹 Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "paymentMode") {
      setPaymentMode(value);
    }
  };

  // 🔹 Save or Update Voucher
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
  };

  const handleSavePrint = () => {
    alert("Saved and Printing...");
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
      ifscCode: "",
      transactionId: "",
      onlinePaymentMode: "",
      accountHead: "",
      notes: "",
    });
    setPaymentMode("Cash");
    setEditMode(false);
    setPage("form");
  };

  // 🔹 Action Bar Handlers
   // 🖨️ PRINT FUNCTION
  const handlePrint = (voucherNo) => {
    const v = vouchers.find((x) => x.voucherNo === voucherNo);
    if (!v) return alert("Voucher not found!");

    const printContent = `
      <html>
        <head>
          <title>Receipt Voucher #${voucherNo}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h2 { text-align: center; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            td { padding: 8px; border: 1px solid #ccc; }
            th { text-align: left; background: #f3f3f3; padding: 8px; }
          </style>
        </head>
        <body>
          <h2>Receipt Voucher</h2>
          <table>
            <tr><th>Voucher No.</th><td>${v.voucherNo}</td></tr>
            <tr><th>Name</th><td>${v.name}</td></tr>
            <tr><th>Mobile</th><td>${v.mobile}</td></tr>
            <tr><th>Email</th><td>${v.email || "-"}</td></tr>
            <tr><th>Amount</th><td>₹${v.amount}</td></tr>
            <tr><th>Date</th><td>${v.date}</td></tr>
            <tr><th>Payment Mode</th><td>${v.paymentMode}</td></tr>
            <tr><th>Account</th><td>${v.account}</td></tr>
            <tr><th>Notes</th><td>${v.notes || "-"}</td></tr>
          </table>
          <p style="text-align:center; margin-top:30px;">Thank you for your payment!</p>
        </body>
      </html>
    `;
    const printWindow = window.open("", "_blank");
    printWindow.document.open();
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
  };
  const handleEdit = (voucher) => {
    setFormData({ ...voucher });
    setPaymentMode(voucher.paymentMode || "Cash");
    setEditMode(true);
    setPage("form");
  };

  const handleDelete = (voucherNo) => {
    if (window.confirm(`Are you sure to delete voucher #${voucherNo}?`)) {
      setVouchers((prev) => prev.filter((v) => v.voucherNo !== voucherNo));
      alert("Voucher deleted!");
    }
  };

  // ===================== FORM PAGE =====================
  if (page === "form") {
    return (
      <div className="voucher-container">
        <div className="voucher-card">
          <h3 className="voucher-title">
            {editMode ? "EDIT RECEIPT VOUCHER" : "NEW RECEIPT VOUCHER"}
          </h3>

          <div className="voucher-grid">
            {/* LEFT COLUMN */}
            <div>
              <div className="form-group">
                <label>Voucher No.</label>
                <input type="text" value={formData.voucherNo} readOnly />
              </div>

              <div className="form-group">
                <label>
                  Name<span className="required">*</span>
                </label>
                <input
                  name="name"
                  placeholder="Enter name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>E-Mail Id</label>
                <input
                  name="email"
                  placeholder="Enter email-id"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>
                  Payment Mode<span className="required">*</span>
                </label>
                <select
                  name="paymentMode"
                  value={formData.paymentMode}
                  onChange={handleChange}
                >
                  <option>Cash</option>
                  <option>Cheque</option>
                  <option>Online transfer</option>
                </select>
              </div>

              {(paymentMode === "Cheque" || paymentMode === "Online transfer") && (
                <div className="form-group">
                  <label>
                    Bank<span className="required">*</span>
                  </label>
                  <select
                    name="bank"
                    value={formData.bank}
                    onChange={handleChange}
                  >
                    <option>--Select--</option>
                    <option>HDFC</option>
                    <option>ICICI</option>
                    <option>SBI</option>
                  </select>
                </div>
              )}

              <div className="form-group">
                <label>Notes</label>
                <textarea
                  name="notes"
                  placeholder="Notes.."
                  value={formData.notes}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div>
              <div className="form-group">
                <label>
                  Date<span className="required">*</span>
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>
                  Mobile No.<span className="required">*</span>
                </label>
                <input
                  name="mobile"
                  placeholder="Enter mobile no."
                  value={formData.mobile}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>
                  Amount<span className="required">*</span>
                </label>
                <input
                  name="amount"
                  placeholder="Enter amount"
                  value={formData.amount}
                  onChange={handleChange}
                />
              </div>

              {/* CHEQUE FIELDS */}
              {paymentMode === "Cheque" && (
                <>
                  <div className="form-group">
                    <label>Cheque No.</label>
                    <input
                      name="chequeNo"
                      placeholder="Enter cheque no."
                      value={formData.chequeNo}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Cheque Date</label>
                    <input
                      type="date"
                      name="chequeDate"
                      value={formData.chequeDate}
                      onChange={handleChange}
                    />
                  </div>
                </>
              )}

              {/* ONLINE TRANSFER FIELDS */}
              {paymentMode === "Online transfer" && (
                <>
                  <div className="form-group">
                    <label>Transaction Id</label>
                    <input
                      name="transactionId"
                      placeholder="Enter transaction Id"
                      value={formData.transactionId}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Online Payment Mode</label>
                    <select
                      name="onlinePaymentMode"
                      value={formData.onlinePaymentMode}
                      onChange={handleChange}
                    >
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
                <select
                  name="accountHead"
                  value={formData.accountHead}
                  onChange={handleChange}
                >
                  <option>--select--</option>
                  <option>Tuition Fees</option>
                  <option>Transport Fees</option>
                </select>
              </div>
            </div>
          </div>

          <div className="btn-row">
            <button className="btn primary" onClick={handleSave}>
              {editMode ? "Update Changes" : "Save Changes"}
            </button>
            <button className="btn print" onClick={handleSavePrint}>
              Save & Print 🖨️
            </button>
            <button className="btn cancel" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>

        {/* ✅ Styles for Form Page */}
        <style>{`
          .voucher-container {
            background: #f7f7f7;
            min-height: 100vh;
            padding: 40px;
          }
          .voucher-card {
            background: #fff;
            padding: 30px;
            border-radius: 6px;
            box-shadow: 0 1px 5px rgba(0,0,0,0.1);
            max-width: 1200px;
            margin: 0 auto;
          }
          .voucher-title {
            border-left: 4px solid #000;
            padding-left: 10px;
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 25px;
          }
          .voucher-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px 60px;
          }
          .form-group { margin-bottom: 15px; }
          label { display: block; font-weight: 600; margin-bottom: 5px; }
          input, select, textarea {
            width: 100%;
            padding: 8px 10px;
            border: 1px solid #ccc;
            border-radius: 3px;
          }
          textarea { resize: none; height: 60px; }
          .required { color: red; margin-left: 4px; }
          .btn-row { margin-top: 20px; display: flex; gap: 10px; }
          .btn { padding: 8px 16px; border: none; border-radius: 4px; color: white; cursor: pointer; }
          .btn.primary { background: #007bff; }
          .btn.print { background: #4a90e2; }
          .btn.cancel { background: #333; }
        `}</style>
      </div>
    );
  }

  // ===================== TABLE PAGE =====================
  return (
    <div className="table-container">
      <h3 className="header-title">RECEIPT VOUCHERS</h3>

      <div className="toolbar">
        <button className="new-btn" onClick={handleNewVoucher}>
          + New Receipt Voucher
        </button>

        <div className="export-buttons">
          <button>Copy</button>
          <button>Excel</button>
          <button>CSV</button>
          <button>PDF</button>
        </div>
      </div>

      <div className="filters">
        <select>
          <option>Search Using</option>
          <option>Name</option>
          <option>Mobile</option>
        </select>
        <input type="text" placeholder="Search..." />
        <select>
          <option>25</option>
          <option>50</option>
          <option>100</option>
        </select>
      </div>

      <table className="voucher-table">
        <thead>
          <tr>
            <th>VOUCHER NO.</th>
            <th>NAME</th>
            <th>MOBILE NO.</th>
            <th>AMOUNT</th>
            <th>DATE</th>
            <th>ACCOUNT</th>
            <th>PAYMENT MODE</th>
            <th>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {vouchers.map((v) => (
            <tr key={v.voucherNo}>
              <td>{v.voucherNo}</td>
              <td>{v.name}</td>
              <td>{v.mobile}</td>
              <td>{v.amount}</td>
              <td>{v.date}</td>
              <td>{v.account}</td>
              <td>{v.paymentMode}</td>
              <td>
                <button
                  className="icon-btn"
                  onClick={() => handlePrint(v.voucherNo)}
                >
                  🖨️
                </button>
                <button className="icon-btn" onClick={() => handleEdit(v)}>
                  ✏️
                </button>
                <button
                  className="icon-btn"
                  onClick={() => handleDelete(v.voucherNo)}
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ Styles for Table Page */}
      <style>{`
        .table-container {
          padding: 30px;
          background: #f7f7f7;
          min-height: 100vh;
        }
        .header-title {
          border-left: 4px solid #000;
          padding-left: 10px;
          font-weight: 600;
          margin-bottom: 20px;
        }
        .toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #eee;
          padding: 15px;
          border-radius: 6px;
        }
        .new-btn {
          background: #007bff;
          color: #fff;
          border: none;
          padding: 8px 16px;
          border-radius: 4px;
          cursor: pointer;
        }
        .export-buttons button {
          background: #888;
          color: white;
          border: none;
          padding: 6px 12px;
          margin-left: 5px;
          border-radius: 4px;
          cursor: pointer;
        }
        .filters {
          display: flex;
          gap: 10px;
          margin: 15px 0;
        }
        .filters select, .filters input {
          padding: 8px 10px;
          border: 1px solid #ccc;
          border-radius: 4px;
        }
        .voucher-table {
          width: 100%;
          border-collapse: collapse;
          background: white;
        }
        .voucher-table th, .voucher-table td {
          border: 1px solid #ddd;
          padding: 10px;
          text-align: left;
        }
        .voucher-table th {
          background: #f3f3f3;
        }
        .icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          margin-right: 6px;
          font-size: 16px;
        }
        .icon-btn:hover {
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
}
