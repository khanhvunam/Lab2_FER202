function Footer() {
  const student = {
    name: 'Vu Nam Khanh',
    studentId: 'HE205101',
    className: 'NodeJS_B5_FA26',
    email: 'khanhvn@gmail.com',
  }

  return (
    <footer>
      <div style={{marginTop: 20}}>
        <div>
          <p>
            <span style={{fontWeight: "bold"}}>Student name:</span> {student.name}
          </p>
          <p>
            <span style={{fontWeight: "bold"}}>Student ID:</span> {student.studentId}
          </p>
          <p>
            <span style={{fontWeight: "bold"}}>Class:</span> {student.className}
          </p>
          <p>
            <span style={{fontWeight: "bold"}}>Email:</span> {student.email}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
