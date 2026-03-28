import React from "react";
import RejectedCard from "../../UI/RejectedCard/RejectedCard";

const Rejected = ({ jobs }) => {
  const rejected = jobs.filter((job) => job.status === "rejected");
  console.log(rejected);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {rejected.map((r) => (
        <RejectedCard key={r.id} r={r}></RejectedCard>
      ))}
    </div>
  );
};

export default Rejected;
