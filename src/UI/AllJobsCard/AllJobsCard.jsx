import React from "react";

const AllJobsCard = ({ job }) => {
  return (
    <div className={`bg-gradient-to-br from-white to-gray-50 shadow-lg rounded-[2rem] px-6 sm:px-8 py-10 border-t-4 ${job.status === 'interviewed' ? 'border-green-500' : 'border-purple-500'} hover:scale-[1.02] duration-300 text-black space-y-4`}>
      <img
        src={job.company_logo}
        className="w-25 h-25 object-contain "
        alt=""
      />
      <div>
        <h2 className="text-2xl font-bold">{job.company_name}</h2>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-lg text-gray-500">{job.job_title}</h2>
        <h2 className="badge badge-outline badge-success rounded-full">
          {job.job_type}
        </h2>
      </div>

      <div>
        <h2>{job.location}</h2>
      </div>

      <div>
        <h2 className="font-bold">${job.yearly_salary} / Year</h2>
      </div>

      <div>
        <span>
          {job.experience_level} {job.experience_level > 1 ? "Years" : "Year"}{" "}
          experience needed
        </span>
      </div>

      <div>
        <button
          className={`${job.status === "interviewed" ? "btn btn-outline btn-success" : "btn btn-outline btn-error"}`}
        >
          {job.status}
        </button>
      </div>
    </div>
  );
};

export default AllJobsCard;
