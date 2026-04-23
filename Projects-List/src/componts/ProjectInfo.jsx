import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ProjectInfo = () => {
  const [project, setProject] = useState({})

  const { ID } = useParams()

  async function fetchData() {

    const res = await axios.get(
      'https://674e84f1635bad45618eebc1.mockapi.io/api/v1/projects'
    )
    const singleProject = res.data.find(item => item.id === ID)
    setProject(singleProject)
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <>
    <div className='conatiner-fluid w-50 mx-auto text-center'>
        <h2 className='mb-5 bg-dark text-white '>Project Details</h2>
        <div className='text-center'>
          <h2 className='fw-bold'>Project Name: {project.ProjectName}</h2>
          <h5 >Details: {project.Details}</h5>
          <h5>priority: {project.priority}</h5>
          <h5>Department: {project.Department}</h5>
        </div>

    </div>
      
    </>
  )
}

export default ProjectInfo
