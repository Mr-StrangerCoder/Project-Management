import axios from 'axios'
import React, { useEffect, useState } from 'react'
import List from './List'


const Dashboard = () => {

  const [project, setprojects] = useState([])



  async function fethchdata() {

    const res = await axios.get("https://674e84f1635bad45618eebc1.mockapi.io/api/v1/projects")

    setprojects(res.data)
  }
  useEffect(() => {
    fethchdata()
  }, [])



  return(
<>

      <table className="table table-dark table-striped">
        <thead>
          <tr>
            <th scope="col">sr</th>
            <th scope="col">Project Name</th>
            <th scope="col">Start Date</th>
            <th scope="col">End Date</th>
            <th scope="col">Priority</th>
            <th scope="col">status</th>
          </tr>
        </thead>
        <tbody>
          <List project={project}/>
          </tbody>
        </table>
        </>
)}

        export default Dashboard