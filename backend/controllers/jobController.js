import axios from "axios";

const normalizeAdzunaJobs = (jobs = []) => jobs.slice(0, 5).map((job) => ({
  title: job.title || "Job Opening",
  company: job.company?.display_name || "Company not specified",
  location: job.location?.display_name || "Location not specified",
  applyLink: job.redirect_url || "#",
  source: "Adzuna"
}));

const normalizeJSearchJobs = (jobs = []) => jobs.slice(0, 5).map((job) => ({
  title: job.job_title || "Job Opening",
  company: job.employer_name || "Company not specified",
  location: job.job_city || job.job_country || job.job_location || "Location not specified",
  applyLink: job.job_apply_link || job.job_google_link || "#",
  source: "JSearch"
}));

const fallbackJobs = (role, location) => ([
  {
    title: `${role} Intern`,
    company: "Configure Job API Key",
    location,
    applyLink: "https://www.linkedin.com/jobs/search/",
    source: "Fallback"
  },
  {
    title: `Junior ${role}`,
    company: "Configure Adzuna or JSearch",
    location,
    applyLink: "https://www.naukri.com/",
    source: "Fallback"
  }
]);

export const getJobs = async (req, res) => {
  const role = req.body?.targetRole || req.query?.targetRole || "Full Stack Developer";
  const location = req.body?.location || req.query?.location || "India";

  try {
    if (process.env.ADZUNA_APP_ID && process.env.ADZUNA_APP_KEY) {
      const params = {
        app_id: process.env.ADZUNA_APP_ID,
        app_key: process.env.ADZUNA_APP_KEY,
        results_per_page: 5,
        what: role,
        where: location,
        sort_by: "date"
      };

      const response = await axios.get("https://api.adzuna.com/v1/api/jobs/in/search/1", { params });
      return res.json({ jobs: normalizeAdzunaJobs(response.data?.results), source: "Adzuna" });
    }

    if (process.env.JOB_API_KEY) {
      const response = await axios.get("https://jsearch.p.rapidapi.com/search", {
        params: { query: `${role} in ${location}`, num_pages: "1" },
        headers: {
          "X-RapidAPI-Key": process.env.JOB_API_KEY,
          "X-RapidAPI-Host": "jsearch.p.rapidapi.com"
        }
      });

      return res.json({ jobs: normalizeJSearchJobs(response.data?.data), source: "JSearch" });
    }

    return res.json({
      message: "Job API key is missing. Showing fallback job search links.",
      jobs: fallbackJobs(role, location),
      source: "Fallback"
    });
  } catch (err) {
    return res.status(206).json({
      message: "External job API failed. Showing fallback job search links.",
      jobs: fallbackJobs(role, location),
      source: "Fallback"
    });
  }
};
