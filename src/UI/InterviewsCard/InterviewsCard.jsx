import React from "react";

const InterviewsCard = ({ i }) => {
  return (
    <div className="bg-gradient-to-br from-white to-gray-50 shadow-lg rounded-[2rem] px-4 sm:px-8 py-10 border-t-4 border-green-500  hover:scale-[1.02] duration-300 text-black space-y-4">
      <img src={i.company_logo} className="w-25 h-25 object-contain " alt="" />
      <div>
        <h2 className="text-2xl font-bold">{i.company_name}</h2>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base sm:text-lg text-gray-500">{i.job_title}</h2>
        </div>
        <h2 className="badge badge-outline badge-success rounded-full">
          {i.job_type}
        </h2>
      </div>

      <div>
        <h2>{i.location}</h2>
      </div>

      <div>
        <h2 className="font-bold">${i.yearly_salary} / Year</h2>
      </div>

      <div>
        <span>
          {i.experience_level} {i.experience_level > 1 ? "Years" : "Year"}{" "}
          experience needed
        </span>
      </div>

      <div>
        <button className="btn btn-outline btn-success">{i.status}</button>
      </div>
    </div>
  );
};

export default InterviewsCard;
