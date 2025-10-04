import React, { useState, useEffect } from 'react';
import { Search, Plus, Eye, Edit, Trash2, Copy, FileSpreadsheet, FileText, Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const downloadPDF = (courses) => {
  if (!courses || courses.length === 0) {
    alert("No courses to download!");
    return;
  }

  const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
  doc.setFont("helvetica"); 
  doc.setFontSize(18);
  doc.text("TECHNOSKILLS COURSE CATALOG", 40, 40);
  doc.setFontSize(12);
  doc.text(Generated on: ${new Date().toLocaleDateString()}, 40, 60);

  const columns = ["S.No", "Course ID", "Course Name", "Category", "Fees (₹)"];
  const rows = courses.map((course, index) => [
    index + 1,
    course.id,
    course.name,
    course.category,
    course.fees,
  ]);

  autoTable(doc, {
    head: [columns],
    body: rows,
    startY: 80,
    styles: { font: "helvetica", fontSize: 10 },
    headStyles: { fillColor: [22, 160, 133] },
    alternateRowStyles: { fillColor: [240, 240, 240] },
  });

  doc.save("courses_report.pdf");
};



const CoursePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchBy, setSearchBy] = useState('name');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [courseToDelete, setCourseToDelete] = useState(null);
  const [courseToEdit, setCourseToEdit] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(25);
  const [hoveredCard, setHoveredCard] = useState(null);
  
  // Form states
  const [newCourse, setNewCourse] = useState({
    name: '',
    fees: '',
    category: 'Database'
  });

  const [courses, setCourses] = useState([
    { id: 1, image: "/Images/angular", name: "Angular.js", fees: 4000 },
    { id: 2, image: "/Images/autocad", name: "AutoCad", fees: 5000 },
    { id: 3, image: "/Images/aws", name: "AWS", fees: 6000 },
    { id: 4, image: "/Images/azure", name: "Azure", fees: 4500 },
    { id: 5, image: "/Images/business analytics", name: "Business Analytics", fees: 4000 },
    { id: 6, image: "/Images/bootstrap", name: "BootStrap", fees: 7000 },
    { id: 7, image: "/Images/css", name: "CSS", fees: 3500 },
    { id: 8, image: "/Images/c", name: "C/C++", fees: 5000 },
    { id: 9, image: "/Images/ccna", name: "CCNA", fees: 3000 },
    { id: 10, image: "/Images/ccnp", name: "CCNP", fees: 4000 },
    { id: 11, image: "/Images/cyber", name: "Cyber Security", fees: 6000 },
    { id: 12, image: "/Images/data analytics", name: "Data Analytics", fees: 4500 },
    { id: 13, image: "/Images/data engineering", name: "Data Engineering", fees: 5500 },
    { id: 14, image: "/Images/data science", name: "Data Science", fees: 5000 },
    { id: 15, image: "/Images/ds in c++", name: "Data Structure Using C++", fees: 6000 },
    { id: 16, image: "/Images/ds and algorithm", name: "Data Structure Using Algorithm (DSA)", fees: 3000 },
    { id: 17, image: "/Images/devops", name: "DevOps", fees: 4500 },
    { id: 18, image: "/Images/django", name: "Django", fees: 4000 },
    { id: 19, image: "/Images/net", name: "DotNet (dotnet MVC)", fees: 3500 },
    { id: 20, image: "/Images/excel", name: "Excel (Basic + Advance)", fees: 3000 },
    { id: 21, image: "/Images/express", name: "ExpressJS", fees: 5000 },
    { id: 22, image: "/Images/ethical hacking", name: "Ethical Hacking", fees: 5500 },
    { id: 23, image: "/Images/flutter", name: "Flutter", fees: 6000 },
    { id: 24, image: "/Images/front end", name: "Full Stack FrontEnd Development", fees: 6500 },
    { id: 25, image: "/Images/back end", name: "FullStack BackEnd Development", fees: 5000 },
    { id: 26, image: "/Images/full stack java", name: "Full Stack Java Development", fees: 6000 },
    { id: 27, image: "/Images/full stack javascript", name: "Full Stack JavaScript Development", fees: 4500 },
    { id: 28, image: "/Images/full stack php", name: "Full Stack PHP Development", fees: 4000 },
    { id: 29, image: "/Images/full stack python", name: "Full Stack PYTHON Development", fees: 5000 },
    { id: 30, image: "/Images/html", name: "HTML", fees: 3500 },
    { id: 31, image: "/Images/jquery", name: "jQuery", fees: 4500 },
    { id: 32, image: "/Images/core java", name: "Java (Core)", fees: 5000 },
    { id: 33, image: "/Images/advanced java", name: "Java (Advance)", fees: 5500 },
    { id: 34, image: "/Images/core & advance java", name: "Java (Core & Advance)", fees: 6000 },
    { id: 35, image: "/Images/js", name: "JavaScript", fees: 4000 },
    { id: 36, image: "/Images/jira", name: "Jira Software", fees: 4500 },
    { id: 37, image: "/Images/laravel", name: "Laravel", fees: 4000 },
    { id: 38, image: "/Images/ml", name: "Machine Learning", fees: 5000 },
    { id: 39, image: "/Images/mean", name: "MEAN Stack", fees: 4500 },
    { id: 40, image: "/Images/mern", name: "MERN Stack", fees: 4000 },
    { id: 41, image: "/Images/mongo", name: "Mongo", fees: 5000 },
    { id: 42, image: "/ImagesMYSQL", name: "Mysql", fees: 4500 },
    { id: 43, image: "/Images/node js", name: "Node JS", fees: 4000 },
    { id: 44, image: "/Images/oracle", name: "Oracle", fees: 5000 },
    { id: 45, image: "/Images/paloalto", name: "Paloalto", fees: 4500 },
    { id: 46, image: "/Images/powerbi", name: "Power BI", fees: 4000 },
    { id: 47, image: "/Images/tableau", name: "Power BI & Tableau", fees: 5000 },
    { id: 48, image: "/Images/python", name: "Python", fees: 4500 },
    { id: 49, image: "/Images/php", name: "PHP", fees: 4000 },
    { id: 50, image: "/Images/react js", name: "React JS", fees: 5000 },
    { id: 51, image: "/Images/redhat linux", name: "RedHat Linux", fees: 4500 },
    { id: 52, image: "/Images/sap mm", name: "SAP MM", fees: 4000 },
    { id: 53, image: "/Images/sap fico", name: "SAP FICO", fees: 5000 },
    { id: 54, image: "/Images/software testing", name: "Software Testing", fees: 4500 },
    { id: 55, image: "/Images/sql", name: "SQL Database", fees: 4000 },
    { id: 56, image: "/Images/tableau1", name: "Tableau", fees: 5000 },
    { id: 57, image: "/Images/vm ware", name: "VMware", fees: 4500 },
    { id: 58, image: "/Images/web design", name: "Web Designing", fees: 4000 },
    { id: 59, image: "/Images/web design with framework", name: "Web Designing (with one framework)", fees: 5000 },
    { id: 60, image: "/Images/web de& dev", name: "Web Designing & Development", fees: 4500 },
    { id: 61, image: "/Images/wordpress", name: "WordPress", fees: 4500 },


  ]);



  // Filter courses based on search
  const filteredCourses = courses.filter(course => {
    if (searchBy === 'name') {
      return course.name.toLowerCase().includes(searchTerm.toLowerCase());
    } else if (searchBy === 'fees') {
      return course.fees.toString().includes(searchTerm);
    } else if (searchBy === 'category') {
      return course.category.toLowerCase().includes(searchTerm.toLowerCase());
    }
    return true;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredCourses.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = startIndex + entriesPerPage;
  const currentCourses = filteredCourses.slice(startIndex, endIndex);

  // Reset to first page when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, searchBy, entriesPerPage]);

  // Generate unique ID
  const generateId = () => {
    return Math.max(...courses.map(c => c.id), 0) + 1;
  };

  // Generate image placeholder
  const generateImage = (name, category) => {
    const images = {
      'Database': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'AI/ML': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'Skills': 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'Networking': 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'Programming': 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'Design': 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    };
    return images[category] || images['Programming'];
  };

  // Add new course
  const handleAddCourse = () => {
    if (newCourse.name && newCourse.fees) {
      const course = {
        id: generateId(),
        name: newCourse.name,
        fees: parseInt(newCourse.fees),
        category: newCourse.category,
        image: generateImage(newCourse.name, newCourse.category)
      };
      setCourses([...courses, course]);
      setNewCourse({ name: '', fees: '', category: 'Database' });
      setShowAddModal(false);
    }
  };

  // Edit course
  const handleEditCourse = () => {
    if (courseToEdit && courseToEdit.name && courseToEdit.fees) {
      setCourses(courses.map(course => 
        course.id === courseToEdit.id 
          ? { ...courseToEdit, fees: parseInt(courseToEdit.fees) }
          : course
      ));
      setShowEditModal(false);
      setCourseToEdit(null);
    }
  };

  // Delete course
  const handleDelete = (course) => {
    setCourseToDelete(course);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setCourses(courses.filter(course => course.id !== courseToDelete.id));
    setShowDeleteModal(false);
    setCourseToDelete(null);
  };

  // Copy functionality
  const handleCopy = () => {
    const courseData = courses.map(course => 
      Name: ${course.name}, Category: ${course.category}, Fees: ₹${course.fees}
    ).join('\n');
    
    navigator.clipboard.writeText(courseData).then(() => {
      alert('Course data copied to clipboard!');
    });
  };

  // Download functionality
  const downloadCSV = () => {
    const headers = ['Name', 'Category', 'Fees'];
    const csvContent = [
      headers.join(','),
      ...courses.map(course => [course.name, course.category, course.fees].join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'courses.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const downloadExcel = () => {
    const headers = ['Name', 'Category', 'Fees'];
    const data = courses.map(course => [course.name, course.category, course.fees]);
    
    let csvContent = headers.join('\t') + '\n';
    data.forEach(row => {
      csvContent += row.join('\t') + '\n';
    });
    
    const blob = new Blob([csvContent], { type: 'application/vnd.ms-excel' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'courses.xls';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // const downloadPDF = () => {
  //   generatePDFContent(filteredCourses);
  // };

  return (
    <div className="course-page" style={styles.coursePage}>
      {/* Mobile Menu Overlay */}
      {sidebarOpen && <div className="mobile-overlay" style={styles.overlay} onClick={() => setSidebarOpen(false)} />}
      

      {/* Main Content */}
      <main className="main-content" style={{
        ...styles.mainContent,
        marginLeft: sidebarOpen ? '0' : '0'
      }}>
        <div className="content-header" style={styles.contentHeader}>
          
          <h1 className="page-title" style={styles.pageTitle}>COURSES</h1>
        </div>

        <div className="content-body" style={styles.contentBody}>
          {/* Controls Section */}
          <div className="controls-section" style={styles.controlsSection}>
            <button className="add-btn" style={styles.addBtn} onClick={() => setShowAddModal(true)}>
              <Plus size={16} />
              Add new course
            </button>
            
            <div className="search-controls" style={styles.searchControls}>
              <select 
                value={searchBy} 
                onChange={(e) => setSearchBy(e.target.value)}
                style={styles.searchSelect}
              >
                <option value="name">Search Using Name</option>
                <option value="fees">Search Using Fees</option>
                
              </select>
              
              <div className="search-input-container" style={styles.searchInputContainer}>
                <Search style={styles.searchIcon} size={16} />
                <input
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={styles.searchInput}
                />
              </div>
            </div>

            <div className="export-controls" style={styles.exportControls}>
              <button onClick={handleCopy} style={styles.exportBtn}>
                <Copy size={14} />
                Copy
              </button>
              <button onClick={downloadExcel} style={styles.exportBtn}>
                <FileSpreadsheet size={14} />
                Excel
              </button>
              <button onClick={downloadCSV} style={styles.exportBtn}>
                <FileText size={14} />
                CSV
              </button>
             <button onClick={() => downloadPDF(filteredCourses)} style={styles.exportBtn}>
                <FileText size={14} /> PDF
              </button>

            </div>
          </div>

          {/* Show entries and pagination controls */}
          <div style={styles.paginationHeader}>
            <div style={styles.showEntries}>
              <span>Show </span>
              <select 
                value={entriesPerPage} 
                onChange={(e) => setEntriesPerPage(Number(e.target.value))}
                style={styles.entriesSelect}
              >
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
              <span> entries</span>
            </div>
            <div style={styles.resultsInfo}>
              Showing {startIndex + 1} to {Math.min(endIndex, filteredCourses.length)} of {filteredCourses.length} courses
            </div>
          </div>

          {/* Course Grid */}
          <div className="course-grid" style={styles.courseGrid}>
            {currentCourses.map((course) => (
              <div 
                key={course.id} 
                className="course-card" 
                style={{
                  ...styles.courseCard,
                  transform: hoveredCard === course.id ? 'translateY(-8px)' : 'translateY(0)'
                }}
                onMouseEnter={() => setHoveredCard(course.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="course-image" style={styles.courseImage}>
                  <img src={course.image} alt={course.name} style={styles.courseImg} />
                  <div 
                    className="course-overlay" 
                    style={{
                      ...styles.courseOverlay,
                      opacity: hoveredCard === course.id ? 1 : 0
                    }}
                  >
                    <div className="course-actions" style={styles.courseActions}>
                      <button 
                        style={{...styles.actionBtn, ...styles.editBtn}} 
                        title="Edit"
                        onClick={() => {
                          setCourseToEdit({...course});
                          setShowEditModal(true);
                        }}
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        style={{...styles.actionBtn, ...styles.deleteBtn}} 
                        title="Delete"
                        onClick={() => handleDelete(course)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="course-info" style={styles.courseInfo}>
                  <h3 className="course-name" style={styles.courseName}>{course.name}</h3>
                  <div className="course-meta" style={styles.courseMeta}>
                    <span className="course-category" style={styles.courseCategory}>{course.category}</span>
                    <span className="course-fees" style={styles.courseFees}>₹{course.fees}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div style={styles.noResults}>
              <div style={styles.noResultsIcon}>🔍</div>
              <h3>No courses found</h3>
              <p>Try adjusting your search criteria</p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={styles.pagination}>
              <button 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                style={{...styles.paginationBtn, ...(currentPage === 1 ? styles.disabled : {})}}
              >
                <ChevronLeft size={16} />
                Previous
              </button>
              
              <div style={styles.pageNumbers}>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    style={{
                      ...styles.pageBtn, 
                      ...(page === currentPage ? styles.activePage : {})
                    }}
                  >
                    {page}
                  </button>
                ))}
              </div>
              
              <button 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                style={{...styles.paginationBtn, ...(currentPage === totalPages ? styles.disabled : {})}}
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Add Course Modal */}
      {showAddModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3>Add New Course</h3>
            <div style={styles.formGroup}>
              <label style={styles.label}>Course Name</label>
              <input
                type="text"
                value={newCourse.name}
                onChange={(e) => setNewCourse({...newCourse, name: e.target.value})}
                style={styles.input}
                placeholder="Enter course name"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Fees</label>
              <input
                type="number"
                value={newCourse.fees}
                onChange={(e) => setNewCourse({...newCourse, fees: e.target.value})}
                style={styles.input}
                placeholder="Enter fees"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Category</label>
              <select
                value={newCourse.category}
                onChange={(e) => setNewCourse({...newCourse, category: e.target.value})}
                style={styles.input}
              >
                <option value="Database">Database</option>
                <option value="AI/ML">AI/ML</option>
                <option value="Skills">Skills</option>
                <option value="Networking">Networking</option>
                <option value="Programming">Programming</option>
                <option value="Design">Design</option>
              </select>
            </div>
            <div style={styles.modalActions}>
              <button 
                style={styles.btnSecondary} 
                onClick={() => {
                  setShowAddModal(false);
                  setNewCourse({ name: '', fees: '', category: 'Database' });
                }}
              >
                Cancel
              </button>
              <button style={styles.btnPrimary} onClick={handleAddCourse}>
                Add Course
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Course Modal */}
      {showEditModal && courseToEdit && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3>Edit Course</h3>
            <div style={styles.formGroup}>
              <label style={styles.label}>Course Name</label>
              <input
                type="text"
                value={courseToEdit.name}
                onChange={(e) => setCourseToEdit({...courseToEdit, name: e.target.value})}
                style={styles.input}
                placeholder="Enter course name"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Fees</label>
              <input
                type="number"
                value={courseToEdit.fees}
                onChange={(e) => setCourseToEdit({...courseToEdit, fees: e.target.value})}
                style={styles.input}
                placeholder="Enter fees"
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Category</label>
              <select
                value={courseToEdit.category}
                onChange={(e) => setCourseToEdit({...courseToEdit, category: e.target.value})}
                style={styles.input}
              >
                <option value="Database">Database</option>
                <option value="AI/ML">AI/ML</option>
                <option value="Skills">Skills</option>
                <option value="Networking">Networking</option>
                <option value="Programming">Programming</option>
                <option value="Design">Design</option>
              </select>
            </div>
            <div style={styles.modalActions}>
              <button 
                style={styles.btnSecondary} 
                onClick={() => {
                  setShowEditModal(false);
                  setCourseToEdit(null);
                }}
              >
                Cancel
              </button>
              <button style={styles.btnPrimary} onClick={handleEditCourse}>
                Update Course
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete "{courseToDelete?.name}"?</p>
            <div style={styles.modalActions}>
              <button 
                style={styles.btnSecondary} 
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </button>
              <button style={styles.btnDanger} onClick={confirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  coursePage: {
    display: 'flex',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.5)',
    zIndex: 999,
  },
  sidebar: {
    width: '280px',
    background: 'linear-gradient(180deg, #2c3e50 0%, #34495e 100%)',
    color: 'white',
    position: 'fixed',
    height: '100vh',
    left: 0,
    top: 0,
    transform: 'translateX(-100%)',
    transition: 'transform 0.3s ease',
    zIndex: 1000,
    boxShadow: '4px 0 20px rgba(0, 0, 0, 0.1)',
  },
  sidebarHeader: {
    padding: '20px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoIcon: {
    width: '40px',
    height: '40px',
    background: 'linear-gradient(45deg, #e74c3c, #f39c12)',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '18px',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    padding: '8px',
    borderRadius: '4px',
  },
  nav: {
    padding: '20px 0',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 20px',
    textDecoration: 'none',
    color: 'rgba(255, 255, 255, 0.8)',
    transition: 'all 0.3s ease',
  },
  navItemActive: {
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
  },
  navIcon: {
    marginRight: '12px',
    fontSize: '16px',
    width: '20px',
    textAlign: 'center',
  },
  submenu: {
    marginTop: '8px',
    marginLeft: '32px',
  },
  submenuItem: {
    display: 'block',
    padding: '8px 12px',
    color: 'rgba(255, 255, 255, 0.6)',
    textDecoration: 'none',
    borderRadius: '4px',
    fontSize: '14px',
  },
  submenuItemActive: {
    background: 'linear-gradient(45deg, #e74c3c, #c0392b)',
    color: 'white',
  },
  mainContent: {
    flex: 1,
    marginLeft: 0,
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  contentHeader: {
    background: 'white',
    padding: '20px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  menuBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '8px',
    borderRadius: '8px',
    color: '#2c3e50',
  },
  pageTitle: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#2c3e50',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  contentBody: {
    flex: 1,
    padding: '24px',
  },
  controlsSection: {
    background: 'white',
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
    marginBottom: '24px',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  addBtn: {
    background: 'linear-gradient(45deg, #27ae60, #2ecc71)',
    color: 'white',
    border: 'none',
    padding: '12px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'all 0.3s',
  },
  searchControls: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
  },
  searchSelect: {
    padding: '10px 16px',
    border: '2px solid #e9ecef',
    borderRadius: '8px',
    background: 'white',
    cursor: 'pointer',
    fontSize: '14px',
  },
  searchInputContainer: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: '12px',
    color: '#adb5bd',
    zIndex: 1,
  },
  searchInput: {
    padding: '10px 16px 10px 40px',
    border: '2px solid #e9ecef',
    borderRadius: '8px',
    minWidth: '200px',
    fontSize: '14px',
  },
  exportControls: {
    display: 'flex',
    gap: '8px',
  },
  exportBtn: {
    background: '#f8f9fa',
    border: '1px solid #dee2e6',
    color: '#495057',
    padding: '8px 12px',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12px',
    fontWeight: '500',
  },
  paginationHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    flexWrap: 'wrap',
    gap: '16px',
  },
  showEntries: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    color: '#6c757d',
  },
  entriesSelect: {
    padding: '4px 8px',
    border: '1px solid #dee2e6',
    borderRadius: '4px',
    fontSize: '14px',
  },
  resultsInfo: {
    color: '#6c757d',
    fontSize: '14px',
  },
  courseGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '24px',
    marginBottom: '32px',
  },
  courseCard: {
    background: 'white',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.4s ease',
    position: 'relative',
  },
  courseImage: {
    position: 'relative',
    height: '160px',
    overflow: 'hidden',
  },
  courseImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  courseOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
    transition: 'opacity 0.3s',
  },
  courseActions: {
    display: 'flex',
    gap: '12px',
  },
  actionBtn: {
    width: '40px',
    height: '40px',
    border: 'none',
    borderRadius: '50%',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s',
    color: 'white',
  },
  editBtn: {
    background: 'rgba(241, 196, 15, 0.9)',
  },
  deleteBtn: {
    background: 'rgba(231, 76, 60, 0.9)',
  },
  courseInfo: {
    padding: '20px',
  },
  courseName: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: '12px',
    lineHeight: '1.4',
  },
  courseMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  courseCategory: {
    background: 'linear-gradient(45deg, #667eea, #764ba2)',
    color: 'white',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '500',
  },
  courseFees: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#27ae60',
  },
  noResults: {
    textAlign: 'center',
    padding: '60px 20px',
    color: '#6c757d',
  },
  noResultsIcon: {
    fontSize: '48px',
    marginBottom: '16px',
    opacity: 0.5,
  },
  pagination: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    marginTop: '32px',
  },
  paginationBtn: {
    background: 'white',
    border: '1px solid #dee2e6',
    color: '#495057',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s',
  },
  disabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
  pageNumbers: {
    display: 'flex',
    gap: '4px',
  },
  pageBtn: {
    background: 'white',
    border: '1px solid #dee2e6',
    color: '#495057',
    padding: '8px 12px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'all 0.2s',
  },
  activePage: {
    background: 'linear-gradient(45deg, #3498db, #2980b9)',
    color: 'white',
    borderColor: '#3498db',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2000,
  },
  modal: {
    background: 'white',
    borderRadius: '12px',
    padding: '32px',
    maxWidth: '400px',
    width: '90%',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
  },
  formGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '500',
    color: '#2c3e50',
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    border: '2px solid #e9ecef',
    borderRadius: '6px',
    fontSize: '14px',
    boxSizing: 'border-box',
  },
  modalActions: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'flex-end',
    marginTop: '24px',
  },
  btnSecondary: {
    background: '#f8f9fa',
    border: '1px solid #dee2e6',
    color: '#495057',
    padding: '10px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '500',
  },
  btnPrimary: {
    background: 'linear-gradient(45deg, #3498db, #2980b9)',
    border: 'none',
    color: 'white',
    padding: '10px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '500',
  },
  btnDanger: {
    background: 'linear-gradient(45deg, #e74c3c, #c0392b)',
    border: 'none',
    color: 'white',
    padding: '10px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '500',
  },
};

export default CoursePage;