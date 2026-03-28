import React, { Suspense, use, useState } from "react";
import AllJobs from "../AllJobs/AllJobs";
import Interviews from "../Interviews/Interviews";
import Rejected from "../Rejected/Rejected";

const MainPlayers = ({ jobsPromise }) => {
  const jobs = use(jobsPromise);
  const interviews = jobs.filter(j => j.status === 'interviewed');
  const rejected = jobs.filter(j => j.status === 'rejected');
  const [selectedType, setSelectedType] = useState("all");
  return (
    <div className="container w-11/12 mx-auto">
      <div className="flex items-center justify-between flex-col gap-5 sm:flex-row mt-10 mb-5">
        <div>
          <button
            className={`btn rounded-none w-full ${selectedType === "all" ? "bg-blue-500" : ""}`}
            onClick={() => setSelectedType("all")}
          >
            All
          </button>
          <button
            className={`btn rounded-none w-full ${selectedType === "interview" ? "bg-blue-500" : ""}`}
            onClick={() => setSelectedType("interview")}
          >
            Interview
          </button>
          <button
            className={`btn w-full rounded-none ${selectedType === "rejected" ? "bg-blue-500" : ""}`}
            onClick={() => setSelectedType("rejected")}
          >
            Rejected
          </button>
        </div>
        <div>
          {selectedType === "all" ? "All Jobs" : ""}
          {selectedType === "interview" ? `Interviewed (${interviews.length})` : ""}
          {selectedType === "rejected" ? `Rejected (${rejected.length})` : ""}
        </div>
      </div>
      {selectedType === "all" && <AllJobs jobs={jobs}></AllJobs>}
      {selectedType === "interview" && <Interviews jobs={jobs}></Interviews>}
      {selectedType === "rejected" && <Rejected jobs={jobs}></Rejected>}
    </div>
  );
};

export default MainPlayers;
