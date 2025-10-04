import React, { useState } from "react";

export default function App() {
  // Initial vouchers
  const [vouchers, setVouchers] = useState([
    { no:1770, name:"DRIL MACHIN", mobile:"0000000000", amount:2800,  date:"31/03/2022", account:"New Hardware Purchase", mode:"Online"},
    { no:1769, name:"TV WALL MOUNT", mobile:"0000000000", amount:2100,  date:"31/03/2022", account:"New Hardware Purchase", mode:"Online"}
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name:"", mobile:"", amount:"", date:"", account:"", mode:"Cash"
  });

  const filtered = vouchers.filter(v =>
    v.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = e => {
    e.preventDefault();
    const nextNo = vouchers.length ? Math.max(...vouchers.map(v=>v.no))+1 : 1;
    setVouchers([
      ...vouchers,
      { no: nextNo, ...form, amount: Number(form.amount) }
    ]);
    setForm({ name:"", mobile:"", amount:"", date:"", account:"", mode:"Cash" });
    setShowForm(false);
  };

  return (
    <>
      <style>{`
        * { margin:0; padding:0; box-sizing:border-box; font-family:"Segoe UI",sans-serif; }
        .app { display:flex; min-height:100vh; background:#f8f9fa; }
        .sidebar {
          width:220px; background:#1f1f1f; color:#fff; padding:20px 0; flex-shrink:0;
        }
        .logo { text-align:center; font-size:20px; font-weight:bold; margin-bottom:30px; }
        .sidebar nav ul { list-style:none; }
        .sidebar nav ul li { padding:12px 20px; cursor:pointer; transition:background .2s; }
        .sidebar nav ul li:hover, .sidebar nav ul li.active { background:#333; }
        .sub-menu { list-style:none; padding-left:15px; background:#2c2c2c; }
        .sub-menu li { padding:8px 15px; }
        .main { flex:1; padding:20px; position:relative; }
        .header h2 { font-size:20px; margin-bottom:20px; }
        .controls { display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin-bottom:20px; }
        .btn { background:#4a90e2; color:#fff; border:none; padding:8px 14px; border-radius:4px; cursor:pointer; }
        .btn:hover { background:#357ac8; }
        .search-box { padding:6px 10px; border:1px solid #ccc; border-radius:4px; }
        .table-wrap { overflow-x:auto; background:#fff; border-radius:6px; box-shadow:0 1px 3px rgba(0,0,0,.1); }
        table { width:100%; border-collapse:collapse; min-width:800px; }
        thead { background:#f0f0f0; }
        th, td { padding:12px 15px; text-align:left; border-bottom:1px solid #ddd; white-space:nowrap; }

        /* Modal styles */
        .modal {
          position:fixed; top:0; left:0; right:0; bottom:0;
          background:rgba(0,0,0,0.4);
          display:flex; justify-content:center; align-items:center;
        }
        .modal-content {
          background:#fff; padding:20px; border-radius:8px; width:90%; max-width:400px;
          box-shadow:0 2px 10px rgba(0,0,0,0.3);
        }
        .modal-content h3 { margin-bottom:15px; }
        .modal-content label { display:block; margin:8px 0 4px; font-weight:600; }
        .modal-content input, .modal-content select {
          width:100%; padding:6px 8px; border:1px solid #ccc; border-radius:4px;
        }
        .modal-actions { margin-top:15px; display:flex; justify-content:flex-end; gap:10px; }
        .cancel-btn { background:#ccc; }
        @media(max-width:768px){
          .sidebar { width:60px; }
          .sidebar nav ul li { font-size:0; position:relative; }
          .sidebar nav ul li::before { content:"•"; font-size:18px; position:absolute; left:20px; }
          .controls { flex-direction:column; align-items:flex-start; }
        }
      `}</style>

      <div className="app">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="logo">Technokraft</div>
          <nav>
            <ul>
              <li>Dashboard</li>
              <li>Student manager</li>
              <li className="active">
                Accounts
                <ul className="sub-menu">
                  <li>Fees manager</li>
                  <li>Receipt</li>
                  <li className="active">Expense</li>
                  <li>Cheque manager</li>
                </ul>
              </li>
              <li>Printing</li>
              <li>Master</li>
            </ul>
          </nav>
        </aside>

        {/* Main */}
        <main className="main">
          <div className="header"><h2>Expense Vouchers</h2></div>

          <div className="controls">
            <button className="btn" onClick={() => setShowForm(true)}>+ New expense voucher</button>
            <input
              type="text"
              placeholder="Search by Name"
              className="search-box"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>VOUCHER NO.</th>
                  <th>NAME</th>
                  <th>MOBILE NO.</th>
                  <th>AMOUNT</th>
                  <th>DATE</th>
                  <th>ACCOUNT</th>
                  <th>PAYMENT MODE</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length ? filtered.map(v=>(
                  <tr key={v.no}>
                    <td>{v.no}</td><td>{v.name}</td><td>{v.mobile}</td>
                    <td>{v.amount}</td><td>{v.date}</td>
                    <td>{v.account}</td><td>{v.mode}</td>
                  </tr>
                )) : (
                  <tr><td colSpan="7" style={{textAlign:"center",color:"#888"}}>No matching vouchers</td></tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Modal for new voucher */}
          {showForm && (
            <div className="modal">
              <form className="modal-content" onSubmit={handleSubmit}>
                <h3>New Expense Voucher</h3>
                <label>Name</label>
                <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/>
                <label>Mobile</label>
                <input value={form.mobile} onChange={e=>setForm({...form,mobile:e.target.value})} required/>
                <label>Amount</label>
                <input type="number" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} required/>
                <label>Date</label>
                <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required/>
                <label>Account</label>
                <input value={form.account} onChange={e=>setForm({...form,account:e.target.value})} required/>
                <label>Payment Mode</label>
                <select value={form.mode} onChange={e=>setForm({...form,mode:e.target.value})}>
                  <option>Cash</option>
                  <option>Online</option>
                  <option>Cheque</option>
                </select>
                <div className="modal-actions">
                  <button type="button" className="btn cancel-btn" onClick={()=>setShowForm(false)}>Cancel</button>
                  <button type="submit" className="btn">Save</button>
                </div>
              </form>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
