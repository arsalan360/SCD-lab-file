"""users.py - User hierarchy: User (abstract), Administrator, Candidate, Recruiter."""
import hashlib
import json
import os
from abc import ABC, abstractmethod
from typing import List, Optional

from models import Application, Job, Notification, Resume, Skill


class User(ABC):
    """Abstract base class - every account type shares this behaviour."""

    def __init__(
        self,
        user_id: int,
        name: str,
        email: str,
        password: str,
        role: str,
    ) -> None:
        self.__user_id = user_id
        self.name = name
        self.email = email
        self._password = self._hash(password)
        self.role = role
        self.is_blocked = False
        self.notifications: List[Notification] = []

    @staticmethod
    def _hash(password: str) -> str:
        return hashlib.sha256(password.encode("utf-8")).hexdigest()

    @property
    def user_id(self) -> int:
        return self.__user_id

    def login(self, email: str, password: str) -> bool:
        """True only for a non-blocked user with matching credentials."""
        if self.is_blocked:
            return False
        same_email = email.strip().lower() == self.email.lower()
        return same_email and self._hash(password) == self._password

    def add_notification(self, notification: Notification) -> None:
        self.notifications.append(notification)

    @abstractmethod
    def get_menu(self) -> List[str]:
        """Every subclass shows a different menu (polymorphism)."""

    def __str__(self) -> str:
        return f"{self.role}: {self.name} <{self.email}>"


class Administrator(User):
    def __init__(self, user_id: int, name: str, email: str, password: str) -> None:
        super().__init__(user_id, name, email, password, "Administrator")

    def block_user(self, user: User) -> str:
        if isinstance(user, Administrator):
            return "Action denied: an administrator cannot be blocked."
        user.is_blocked = True
        return f"User '{user.name}' has been blocked."

    def backup_database(
        self,
        users: List[User],
        jobs: List[Job],
        file_path: str,
    ) -> str:
        """Write users and jobs to a JSON file and report what was saved."""
        data = {
            "users": [
                {
                    "id": u.user_id,
                    "name": u.name,
                    "email": u.email,
                    "role": u.role,
                    "blocked": u.is_blocked,
                }
                for u in users
            ],
            "jobs": [
                {
                    "id": j.job_id,
                    "title": j.title,
                    "company": j.company,
                    "skills": j.get_skill_names(),
                }
                for j in jobs
            ],
        }
        folder = os.path.dirname(file_path)
        if folder:
            os.makedirs(folder, exist_ok=True)
        with open(file_path, "w", encoding="utf-8") as handle:
            json.dump(data, handle, indent=2)
        return f"Backup saved to {file_path}: {len(users)} users, {len(jobs)} jobs"

    def get_menu(self) -> List[str]:
        return ["Manage Users", "Block User", "Backup Database", "Logout"]


class Candidate(User):
    def __init__(self, user_id: int, name: str, email: str, password: str) -> None:
        super().__init__(user_id, name, email, password, "Candidate")
        self.resume: Optional[Resume] = None
        self.saved_jobs: List[Job] = []
        self.applications: List[Application] = []

    def upload_resume(self, resume: Resume) -> bool:
        """Attach a resume; empty resumes are rejected."""
        if not resume.raw_text.strip():
            return False
        self.resume = resume
        return True

    def save_job(self, job: Job) -> bool:
        if job in self.saved_jobs:
            return False
        self.saved_jobs.append(job)
        return True

    def apply_to_job(self, job: Job, match_score: int) -> Application:
        for application in self.applications:
            if application.job.job_id == job.job_id:
                raise ValueError(f"Already applied to '{job.title}'")
        application = Application(self.user_id, job, match_score)
        self.applications.append(application)
        return application

    def get_menu(self) -> List[str]:
        return [
            "Upload Resume",
            "Analyze Resume",
            "Find Jobs",
            "Saved Jobs",
            "My Applications",
            "Logout",
        ]


class Recruiter(User):
    def __init__(
        self,
        user_id: int,
        name: str,
        email: str,
        password: str,
        company: str,
    ) -> None:
        super().__init__(user_id, name, email, password, "Recruiter")
        self.company = company
        self.jobs: List[Job] = []

    def post_job(self, job: Job) -> Job:
        job.posted_by = self.user_id
        if job not in self.jobs:
            self.jobs.append(job)
        return job

    def add_required_skill(self, job: Job, skill: Skill) -> bool:
        """A recruiter may only edit the jobs he/she posted."""
        if job not in self.jobs:
            raise PermissionError("You can only edit your own job postings")
        return job.add_required_skill(skill)

    def get_menu(self) -> List[str]:
        return ["Post Job", "Manage Required Skills", "View Applicants", "Logout"]
