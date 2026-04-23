import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const List = ({ project }) => {

  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 10 

  const totalPages = Math.ceil(project.length / pageSize)
  const startIndex = (currentPage - 1) * pageSize
  const endIndex = startIndex + pageSize

  const currentProjects = project.slice(startIndex, endIndex)

  return (
    <>
      {currentProjects.map((project, i) => (
        <tr key={project.id}>
          <th>{startIndex + i + 1}</th>
          <td>
            <Link
              style={{ textDecoration: 'none', color: 'white' }}
              to={`/project/${project.id}`}
            >
              {project.ProjectName}
            </Link>
          </td>
          <td>{project.startDate}</td>
          <td>{project.EndDate}</td>
          <td>{project.priority}</td>
          <td>{project.status}</td>
        </tr>
      ))}

      <tr>
        <td colSpan="6" style={{ textAlign: "center" }}>
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          <span style={{ margin: "0 10px" }}>
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </td>
      </tr>
    </>
  )
}

export default List