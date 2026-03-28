import AllJobsCard from "../../UI/AllJobsCard/AllJobsCard";

const AllJobs = ({ jobs }) => {
  console.log(jobs);
  return (
    <div className="my-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
      {jobs.map((job) => (
        <AllJobsCard key={job.id} job={job} />
      ))}
    </div>
  );
};

export default AllJobs;
