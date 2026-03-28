import React from "react";
import InterviewsCard from "../../UI/InterviewsCard/InterviewsCard";

const Interviews = ({ jobs }) => {
  const interviews = jobs.filter((job) => job.status === "interviewed");
  console.log(interviews);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {interviews.map((i) => (
        <InterviewsCard key={i.id} i={i}></InterviewsCard>
      ))}
    </div>
  );
};

export default Interviews;
