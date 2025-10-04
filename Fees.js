import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams } from "react-router-dom";

const students = [
  { reg: 7113, name: "GAURAV NITIN KAPADNIS", mob: "7666346056", totalFees: 13000, feesDue: 0, paid: 13000, dueDate: "NA", refund: 0, status: "Clear", course: ["CISCO CERTIFIED NETWORK ASSOCIATE", "REDHAT (RHCSA & RHCE)"] },
  { reg: 7112, name: "RAKSHIT DILIP GUJARATHI", mob: "7972260897", totalFees: 17000, feesDue: 0, paid: 17000, dueDate: "NA", refund: 0, status: "Clear", course: ["DATA ANALYTICS"] },
  { reg: 7111, name: "YASH SANJAYKUMAR GAIDHANI", mob: "9156136857", totalFees: 32000, feesDue: 0, paid: 32000, dueDate: "NA", refund: 0, status: "Clear", course: ["SAP FICO"] },
  { reg: 7110, name: "AAKANKSHA ARVIND BHOJ", mob: "8010226793", totalFees: 23000, feesDue: 0, paid: 23000, dueDate: "NA", refund: 0, status: "Clear", course: ["MEDICAL CODING"] },
  { reg: 7109, name: "YASH PRAVINKUMAR IMALE", mob: "7972927147", totalFees: 50000, feesDue: 38000, paid: 12000, dueDate: "24/10/2025", refund: 0, status: "Pending", course: ["ARTIFICIAL INTELLIGENCE"] },
  { reg: 7108, name: "PRASHANT SUDARSHAN NIGAL", mob: "7219338598", totalFees: 18000, feesDue: 8000, paid: 10000, dueDate: "29/10/2025", refund: 0, status: "Pending", course: ["DATA ANALYTICS"] },
  { reg: 7107, name: "MAYURI YOGESH TARLE", mob: "8830764267", totalFees: 38000, feesDue: 30000, paid: 8000, dueDate: "24/10/2025", refund: 0, status: "Pending", course: ["FULL STACK JavaScript DEVELOPMENT"] }
];

// ================= Table =================
function FeeTable() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <style>{`
        body { font-family: Arial, sans-serif; background: #fafafa; }
        .container { padding: 20px; }
        h2 { font-size: 18px; font-weight: bold; border-left: 4px solid #000; padding-left: 8px; margin-bottom: 15px; }
        table { border-collapse: collapse; width: 100%; font-size: 14px; background: white; }
        th, td { border: 1px solid #ddd; padding: 10px; text-align: center; }
        th { background: #f9f9f9; font-weight: bold; }
        .status-clear { background: #2ecc71; color: white; padding: 4px 10px; border-radius: 20px; font-size: 12px; }
        .status-pending { background: #f39c12; color: white; padding: 4px 10px; border-radius: 20px; font-size: 12px; }
        .course-tag { background: #3498db; color: white; border-radius: 12px; padding: 3px 8px; margin: 2px; display: inline-block; font-size: 12px; }
        .actions button { margin: 0 2px; border: none; background: none; cursor: pointer; font-size: 16px; }
        .actions button:hover { color: #2980b9; }
      `}</style>

      <h2>FEES STATUS</h2>
      <table>
        <thead>
          <tr>
            <th>REG. NO.</th>
            <th>STUDENT NAME</th>
            <th>MOB NO.</th>
            <th>TOTAL FEES</th>
            <th>FEES DUE</th>
            <th>TOTAL PAID</th>
            <th>DUE DATE</th>
            <th>FEES REFUND</th>
            <th>STATUS</th>
            <th>COURSE</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.reg}>
              <td>{s.reg}</td>
              <td>{s.name}</td>
              <td>{s.mob}</td>
              <td>{s.totalFees}</td>
              <td>{s.feesDue}</td>
              <td>{s.paid}</td>
              <td>{s.dueDate}</td>
              <td>{s.refund}</td>
              <td>
                <span className={s.status === "Clear" ? "status-clear" : "status-pending"}>
                  {s.status}
                </span>
              </td>
              <td>{s.course.map((c, i) => <div key={i} className="course-tag">{c}</div>)}</td>
              <td className="actions">
                <button onClick={() => navigate(`/new-receipt/${s.reg}`)}>➕</button>
                <button onClick={() => navigate(`/view-receipt/${s.reg}`)}>📑</button>
                <button onClick={() => navigate(`/refund/${s.reg}`)}>💸</button>
                <button onClick={() => navigate(`/update/${s.reg}`)}>✏️</button>
                <button onClick={() => navigate(`/installment/${s.reg}`)}>✔️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ================= New Fee Receipt Form =================
function NewFeeReceipt() {
  const { reg } = useParams();
  const student = students.find((s) => s.reg.toString() === reg);

  return (
    <div className="container">
      <style>{`
        .form-container { background: white; padding: 20px; border-radius: 6px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
        h2 { font-size: 18px; font-weight: bold; border-left: 4px solid #000; padding-left: 8px; margin-bottom: 20px; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
        label { display: block; margin-bottom: 5px; font-weight: bold; }
        input, select, textarea { width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; }
        .tooltip { position: relative; display: inline-block; cursor: pointer; }
        .tooltip .tooltiptext { visibility: hidden; width: max-content; background-color: #333; color: #fff; text-align: center; border-radius: 6px; padding: 5px; position: absolute; z-index: 1; bottom: 125%; left: 0; opacity: 0; transition: opacity 0.3s; }
        .tooltip:hover .tooltiptext { visibility: visible; opacity: 1; }
        .buttons { margin-top: 20px; text-align: right; }
        .btn { padding: 8px 16px; margin-left: 10px; border: none; border-radius: 4px; cursor: pointer; }
        .save { background: #3498db; color: white; }
        .cancel { background: #555; color: white; }
      `}</style>

      <div className="form-container">
        <h2>FEES RECEIPT</h2>
        <div className="form-grid">
          <div>
            <label>Student Name</label>
            <div className="tooltip">
              <input type="text" value={student?.name || ""} readOnly />
              <span className="tooltiptext">{student?.name}</span>
            </div>
          </div>
          <div>
            <label>Date</label>
            <input type="date" />
          </div>
          <div>
            <label>Total Fees</label>
            <input type="text" value={student?.totalFees || ""} readOnly />
          </div>
          <div>
            <label>Received Fees</label>
            <input type="text" value={student?.paid || ""} readOnly />
          </div>
          <div>
            <label>Pending Fees</label>
            <input type="text" value={student?.feesDue || ""} readOnly />
          </div>
          <div>
            <label>Now Receiving *</label>
            <input type="text" placeholder="Now paying" />
          </div>
          <div>
            <label>Enable GST</label>
            <input type="checkbox" />
          </div>
          <div>
            <label>Next Due Date *</label>
            <input type="date" />
          </div>
          <div>
            <label>Payment Mode</label>
            <select>
              <option>Cash</option>
              <option>Online Transfer</option>
              <option>Cheque</option>
            </select>
          </div>
          <div>
            <label>Notes</label>
            <textarea placeholder="If any..." />
          </div>
        </div>
        <div className="buttons">
          <button className="btn save">Save Changes</button>
          <button className="btn cancel" onClick={() => window.history.back()}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

// ================= Router =================
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FeeTable />} />
        <Route path="/new-receipt/:reg" element={<NewFeeReceipt />} />
      </Routes>
    </Router>
  );
}

export default App;
