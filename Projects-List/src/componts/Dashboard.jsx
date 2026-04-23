import axios from 'axios'
import React, { useEffect, useState, useMemo } from 'react'
import List from './List'

const Dashboard = () => {
  const [projects, setProjects] = useState([])

  // Search & filter state
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('')

  async function fetchData() {
    const res = await axios.get("https://674e84f1635bad45618eebc1.mockapi.io/api/v1/projects")
    setProjects(res.data)
  }

  useEffect(() => {
    fetchData()
  }, [])

  // Filter projects based on search + dropdowns
  const filteredProjects = useMemo(() => {
    const q = search.toLowerCase()
    return projects.filter((p) => {
      const matchSearch = !q || p.ProjectName?.toLowerCase().includes(q)
      const matchStatus = !statusFilter || p.status === statusFilter
      const matchPriority = !priorityFilter || p.priority === priorityFilter
      return matchSearch && matchStatus && matchPriority
    })
  }, [projects, search, statusFilter, priorityFilter])

  // Get unique values from API data for dropdowns (auto-populated)
  const statuses = [...new Set(projects.map((p) => p.status).filter(Boolean))]
  const priorities = [...new Set(projects.map((p) => p.priority).filter(Boolean))]

  return (
    <>
      <div className='container'>
        <h1 className='text-center'>Project-List</h1>

        {/* Search & Filter Bar */}
        <div className='d-flex gap-2 mb-3 flex-wrap'>
          <input
            type='text'
            className='form-control w-auto flex-grow-1'
            placeholder='Search by project name...'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className='form-select w-auto'
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value=''>All Status</option>
            {statuses.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select
            className='form-select w-auto'
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value=''>All Priority</option>
            {priorities.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>

          {/* Clear button — only shows when a filter is active */}
          {(search || statusFilter || priorityFilter) && (
            <button
              className='btn btn-outline-secondary'
              onClick={() => { setSearch(''); setStatusFilter(''); setPriorityFilter('') }}
            >
              Clear
            </button>
          )}
        </div>

        <p className='text-secondary'>
          Showing {filteredProjects.length} of {projects.length} projects
        </p>

        <table className="table table-dark table-striped">
          <thead>
            <tr>
              <th scope="col">Sr</th>
              <th scope="col">Project Name</th>
              <th scope="col">Start Date</th>
              <th scope="col">End Date</th>
              <th scope="col">Priority</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            <List project={filteredProjects} />
          </tbody>
        </table>
      </div>
    </>
  )
}

export default Dashboard