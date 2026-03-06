import React from "react";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

function Home() {
  let [jobs, setJobs] = useState(null)
  const role = localStorage.getItem("role");

  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: ""
  });

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post("http://localhost:8000/api/post-job", job, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("user")}`
        }
      });

      alert("Job posted successfully");

      setJob({
        title: "",
        company: "",
        location: "",
        salary: "",
        description: ""
      });

    } catch (error) {
      console.log(error);
      alert("Error posting job");
    }
  };

   async function readJonbs(){
    let res = await axios.get("http://localhost:8000/api/get-job")
    console.log(res);
    
    setJobs(res.data.jobs)
   }

  useEffect(()=>{
    readJonbs()
  },[])
  console.log(jobs);
  

  return (
    <div>

      {role == 'undefined' && (
        <>
          <div className="bg-primary text-white text-center p-5">
            <h1 className="display-4 fw-bold">Find Your Dream Job</h1>
            <p className="lead">Search thousands of jobs from top companies</p>

            <div className="container mt-4">
              <div className="row justify-content-center">

                <div className="col-md-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Job title"
                  />
                </div>

                <div className="col-md-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Location"
                  />
                </div>

                <div className="col-md-2">
                  <button className="btn btn-dark w-100">
                    Search
                  </button>
                </div>

              </div>
            </div>
          </div>

          <div className="container mt-5">

            <h2 className="text-center mb-4">Featured Jobs</h2>

<div className="row">
  {jobs && jobs.map((job) => (
    <div className="col-md-4" key={job._id}>
      <div className="card shadow-sm mb-4">
        <div className="card-body">

          <h5 className="card-title">{job.title}</h5>
          <p className="text-muted">{job.company}</p>
          <p>{job.location}</p>

          <button className="btn btn-primary">
            Apply Now
          </button>

        </div>
      </div>
    </div>
  ))}
</div>

          </div>

          <footer className="bg-dark text-white text-center p-3 mt-5">
            <p>© 2026 Job Portal. All Rights Reserved.</p>
          </footer>
        </>
      )}

      {role == 'recruiter' && (
        <>
          <h2 className="text-center mb-4">Post a Job</h2>

      <form onSubmit={handleSubmit} className="card p-4 shadow">

        <div className="mb-3">
          <label className="form-label">Job Title</label>
          <input
            type="text"
            className="form-control"
            name="title"
            value={job.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Company Name</label>
          <input
            type="text"
            className="form-control"
            name="company"
            value={job.company}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Location</label>
          <input
            type="text"
            className="form-control"
            name="location"
            value={job.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Salary</label>
          <input
            type="text"
            className="form-control"
            name="salary"
            value={job.salary}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Job Description</label>
          <textarea
            className="form-control"
            rows="4"
            name="description"
            value={job.description}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <button className="btn btn-primary">
          Post Job
        </button>

      </form>
        </>
      )}
    </div>
  );
}

export default Home;