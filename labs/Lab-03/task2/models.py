"""models.py - Domain classes of the Resume Analyzer and Job Matcher."""
from datetime import date
from itertools import count
from typing import List, Optional


class Skill:
    """A single skill such as Python (Programming Language)."""

    def __init__(self, skill_id: int, name: str, category: str) -> None:
        self.__skill_id = skill_id
        self.name = name
        self.category = category

    @property
    def skill_id(self) -> int:
        return self.__skill_id

    def __str__(self) -> str:
        return f"{self.name} ({self.category})"

    def __eq__(self, other: object) -> bool:
        return isinstance(other, Skill) and self.name.lower() == other.name.lower()

    def __hash__(self) -> int:
        return hash(self.name.lower())


class Notification:
    """A message delivered to a user (job alerts, status changes ...)."""

    def __init__(
        self,
        notif_id: int,
        user_id: int,
        message: str,
        kind: str = "info",
        created_on: Optional[str] = None,
    ) -> None:
        self.__notif_id = notif_id
        self.__user_id = user_id
        self.message = message
        self.kind = kind
        self.is_read = False
        self.created_on = created_on or date.today().isoformat()

    @property
    def notif_id(self) -> int:
        return self.__notif_id

    @property
    def user_id(self) -> int:
        return self.__user_id

    def send(self) -> str:
        """Return the text that is shown to the user."""
        return f"[{self.kind.upper()}] To user {self.__user_id}: {self.message}"

    def mark_read(self) -> None:
        self.is_read = True


class Resume:
    """A candidate's CV text plus everything the analyzer extracts from it."""

    def __init__(
        self,
        resume_id: int,
        candidate_id: int,
        file_name: str,
        raw_text: str,
    ) -> None:
        self.__resume_id = resume_id
        self.__candidate_id = candidate_id
        self.file_name = file_name
        self.raw_text = raw_text
        self.skills: List[Skill] = []
        self.education = ""
        self.experience_years = 0.0
        self.score = 0
        self.tips: List[str] = []

    @property
    def resume_id(self) -> int:
        return self.__resume_id

    @property
    def candidate_id(self) -> int:
        return self.__candidate_id

    def get_skill_names(self) -> List[str]:
        return [skill.name for skill in self.skills]


class Job:
    """A job posting created by a recruiter."""

    def __init__(
        self,
        job_id: int,
        title: str,
        company: str,
        location: str,
        job_type: str,
        deadline: str,
        posted_by: int = 0,
        required_skills: Optional[List[Skill]] = None,
    ) -> None:
        self.__job_id = job_id
        self.title = title
        self.company = company
        self.location = location
        self.job_type = job_type
        self.deadline = deadline
        self.posted_by = posted_by
        self.required_skills: List[Skill] = list(required_skills or [])

    @property
    def job_id(self) -> int:
        return self.__job_id

    def add_required_skill(self, skill: Skill) -> bool:
        """Add a skill unless the job already requires it."""
        if skill in self.required_skills:
            return False
        self.required_skills.append(skill)
        return True

    def get_skill_names(self) -> List[str]:
        return [skill.name for skill in self.required_skills]


class Application:
    """A candidate's application for one job."""

    STATUSES = ("Applied", "Under Review", "Shortlisted", "Rejected", "Hired")
    _ids = count(1)

    def __init__(
        self,
        candidate_id: int,
        job: Job,
        match_score: int,
        date_applied: Optional[str] = None,
    ) -> None:
        self.__app_id = next(Application._ids)
        self.__candidate_id = candidate_id
        self.job = job
        self.match_score = match_score
        self.date_applied = date_applied or date.today().isoformat()
        self.status = "Applied"

    @property
    def app_id(self) -> int:
        return self.__app_id

    @property
    def candidate_id(self) -> int:
        return self.__candidate_id

    def update_status(self, new_status: str) -> bool:
        """Change the status; False if it is not an allowed value."""
        if new_status not in Application.STATUSES:
            return False
        self.status = new_status
        return True


class MatchResult:
    """The outcome of comparing one resume with one job."""

    def __init__(
        self,
        job: Job,
        score: int,
        matched_skills: List[str],
        missing_skills: List[str],
    ) -> None:
        self.job = job
        self.score = score
        self.matched_skills = matched_skills
        self.missing_skills = missing_skills

    def get_label(self) -> str:
        if self.score >= 80:
            return "Excellent Match"
        if self.score >= 60:
            return "Good Match"
        if self.score >= 40:
            return "Fair Match"
        return "Low Match"

    def get_suggestion(self) -> str:
        if not self.missing_skills:
            return "You meet every required skill - apply now!"
        missing = ", ".join(self.missing_skills)
        return f"Learn {missing} to improve your chances for {self.job.title}."
