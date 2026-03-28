import React from "react";

const RejectedCard = ({ r }) => {
  return (
    <div className="bg-gradient-to-br from-white to-gray-50 shadow-lg rounded-[2rem] px-4 sm:px-8 py-10 border-t-4 border-green-500  hover:scale-[1.02] duration-300 text-black space-y-4">
      <img src={r.company_logo} className="w-25 h-25 object-contain " alt="" />
      <div>
        <h2 className="text-2xl font-bold">{r.company_name}</h2>
      </div>

      <div className="flex items-center gap-2">
        <h2 className="sm:text-lg text-gray-500">{r.job_title}</h2>
        <h2 className="badge badge-outline badge-success rounded-full">
          {r.job_type}
        </h2>
      </div>

      <div>
        <h2>{r.location}</h2>
      </div>

      <div>
        <h2 className="font-bold">${r.yearly_salary} / Year</h2>
      </div>

      <div>
        <span>
          {r.experience_level} {r.experience_level > 1 ? "Years" : "Year"}{" "}
          experience needed
        </span>
      </div>

      <div>
        <button className="btn btn-outline btn-success">{r.status}</button>
      </div>
    </div>
  );
};

export default RejectedCard;
