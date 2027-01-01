"""matcher.py - JobMatcher: compares resumes with job postings."""
from typing import List

from models import Job, MatchResult, Resume


class JobMatcher:
    """Scores how well a resume fits a job using the required skills."""

    def match(self, resume: Resume, job: Job) -> MatchResult:
        """score = matched required skills / total required skills * 100."""
        have = {name.lower() for name in resume.get_skill_names()}
        matched, missing = [], []
        for name in job.get_skill_names():
            (matched if name.lower() in have else missing).append(name)
        total = len(job.required_skills)
        score = round(len(matched) * 100 / total) if total else 0
        return MatchResult(job, score, matched, missing)

    def suggest_jobs(
        self,
        resume: Resume,
        jobs: List[Job],
        top_n: int = 3,
    ) -> List[MatchResult]:
        """The `top_n` best matches, highest score first."""
        if top_n < 1:
            raise ValueError("top_n must be at least 1")
        results = [self.match(resume, job) for job in jobs]
        results.sort(key=lambda r: (-r.score, r.job.title))
        return results[:top_n]
