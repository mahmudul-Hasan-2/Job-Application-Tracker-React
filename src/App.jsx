import { Suspense } from "react";
import "./App.css";
import MainPlayers from "./Components/MainJobs/MainJobs";

const fetchJobs = async () => {
  const res = await fetch("/jobs.json");
  return res.json();
};

function App() {
  const jobsPromise = fetchJobs();
  return (
    <>
      <Suspense>
        <MainPlayers jobsPromise={jobsPromise}></MainPlayers>
      </Suspense>
    </>
  );
}

export default App;
