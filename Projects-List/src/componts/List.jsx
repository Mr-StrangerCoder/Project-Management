import React from 'react'

const List = ({project}) => {
  return (
    <>
    {project.map((project, i) => (
            <tr key={project.id}>
              <th>{i+1}</th>
              <td>{project.ProjectName}</td>
              <td>{project.startDate}</td>
              <td>{project.EndDate}</td>
              <td>{project.priority}</td>
              <td>{project.status}</td>
            </tr>
          ))}
    </>
  )
}

export default List