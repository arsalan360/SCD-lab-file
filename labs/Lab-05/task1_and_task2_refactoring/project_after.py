"""Refactored Resume Analyzer and Job Matcher (Lab 05 Tasks 1 & 2)."""

from dataclasses import dataclass
from typing import Any, Dict, List, Optional, Tuple

PERCENT = 100.0
SCORE_DECIMALS = 2
SKILL_WEIGHT = 0.8
EXPERIENCE_WEIGHT = 0.2

USERS: List[Dict[str, Any]] = [
    {
        "user_id": 1,
        "name": "M. Anas",
        "email": "m.anas@mail.com",
        "role": "seeker",
    },
    {
        "user_id": 2,
        "name": "Sara Malik",
        "email": "sara@technova.pk",
        "role": "recruiter",
    },
]
RESUMES: List[Dict[str, Any]] = [
    {
        "resume_id": 1,
        "owner_id": 1,
        "skills": ["Python", "SQL", "Git"],
        "experience_years": 2,
        "education": "BSSE",
    },
]
JOBS: List[Dict[str, Any]] = [
    {
        "job_id": 101,
        "title": "Junior Python Dev",
        "required_skills": ["Python", "SQL", "Flask"],
        "min_experience": 1,
    },
]


@dataclass
class Resume:
    """A job seeker's resume."""

    resume_id: int
    skills: List[str]
    experience_years: int
    education: str

    def __post_init__(self) -> None:
        self.skills = [skill.lower() for skill in self.skills]

    def has_skill(self, skill: str) -> bool:
        """Return True if the resume contains the given skill."""
        return skill.lower() in self.skills


@dataclass
class JobPosting:
    """A job posted by a recruiter."""

    job_id: int
    title: str
    required_skills: List[str]
    min_experience: int

    def __post_init__(self) -> None:
        self.required_skills = [skill.lower() for skill in self.required_skills]


@dataclass
class MatchResult:
    """Result of scoring a resume against a job posting."""

    job_title: str
    score: float


class JobSeeker:
    """Represents a candidate searching for jobs."""

    def __init__(self, user_id: int, name: str, email: str) -> None:
        self.user_id = user_id
        self.name = name
        self.email = email
        self.resume: Optional[Resume] = None

    def add_resume(self, resume: Resume) -> None:
        """Attach a resume to this job seeker."""
        self.resume = resume


class Recruiter:
    """Represents a recruiter managing job postings."""

    def __init__(self, user_id: int, name: str, email: str) -> None:
        self.user_id = user_id
        self.name = name
        self.email = email


class Matcher:
    """Base interface for resume-to-job matching strategies."""

    def compute_score(self, resume: Resume, job: JobPosting) -> float:
        """Compute a compatibility score between 0 and 100."""
        raise NotImplementedError


class KeywordMatcher(Matcher):
    """Score based on required skill keyword overlap."""

    def compute_score(self, resume: Resume, job: JobPosting) -> float:
        if not job.required_skills:
            return 0.0
        matched = sum(1 for skill in job.required_skills if resume.has_skill(skill))
        ratio = matched / len(job.required_skills)
        return round(ratio * PERCENT, SCORE_DECIMALS)


class WeightedMatcher(Matcher):
    """Combine skill overlap and minimum experience requirements."""

    def __init__(self) -> None:
        self._keyword_matcher = KeywordMatcher()

    def compute_score(self, resume: Resume, job: JobPosting) -> float:
        skill_score = self._keyword_matcher.compute_score(resume, job)
        has_enough_experience = resume.experience_years >= job.min_experience
        experience_score = PERCENT if has_enough_experience else 0.0
        weighted = (
            skill_score * SKILL_WEIGHT
            + experience_score * EXPERIENCE_WEIGHT
        )
        return round(weighted, SCORE_DECIMALS)


def build_seekers() -> Dict[int, JobSeeker]:
    """Create job seekers and attach their resumes."""
    seekers: Dict[int, JobSeeker] = {
        user["user_id"]: JobSeeker(
            user["user_id"], user["name"], user["email"]
        )
        for user in USERS
        if user["role"] == "seeker"
    }
    for data in RESUMES:
        resume = Resume(
            data["resume_id"],
            data["skills"],
            data["experience_years"],
            data["education"],
        )
        seekers[data["owner_id"]].add_resume(resume)
    return seekers


def build_jobs() -> List[JobPosting]:
    """Create job posting objects from the sample dataset."""
    return [
        JobPosting(
            data["job_id"],
            data["title"],
            data["required_skills"],
            data["min_experience"],
        )
        for data in JOBS
    ]


def run_matching(
    seekers: Dict[int, JobSeeker],
    jobs: List[JobPosting],
    matcher: Matcher,
) -> List[Tuple[str, MatchResult]]:
    """Score every seeker with a resume against every job posting."""
    results: List[Tuple[str, MatchResult]] = []
    for job in jobs:
        for seeker in seekers.values():
            if seeker.resume is not None:
                score = matcher.compute_score(seeker.resume, job)
                results.append((seeker.name, MatchResult(job.title, score)))
    return results


def main() -> None:
    """Run the refactored job matching demo."""
    seekers = build_seekers()
    jobs = build_jobs()
    matcher = WeightedMatcher()
    for seeker_name, result in run_matching(seekers, jobs, matcher):
        print(f"{seeker_name} -> {result.job_title}: {result.score}%")


if __name__ == "__main__":
    main()
