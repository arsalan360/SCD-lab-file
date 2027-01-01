"""analyzer.py - ResumeAnalyzer: reads a CV, extracts data and scores it."""
import re
from typing import Dict, List

from models import Resume, Skill


class ResumeAnalyzer:
    """Extracts skills, education and experience, then scores the resume."""

    EDUCATION_PATTERNS = [
        ("PhD", r"\b(ph\.?d|doctorate)\b"),
        (
            "Master's",
            r"\b(master of|master's|masters in|msc|m\.sc|mba|mphil|"
            r"ms (cs|se|in|computer|software|data))\b",
        ),
        (
            "Bachelor's",
            r"\b(bachelor|bsc|b\.sc|btech|bscs|bsse|"
            r"bs (cs|se|in|computer|software|data|information))\b",
        ),
        ("Intermediate", r"\b(intermediate|fsc|hssc|a-levels?)\b"),
    ]
    EDUCATION_POINTS = {"PhD": 20, "Master's": 17, "Bachelor's": 14, "Intermediate": 8}

    def __init__(self, skill_catalog: List[Skill]) -> None:
        self.skill_catalog = skill_catalog

    def read_pdf(self, pdf_path: str) -> str:
        """Return the text of a .pdf (needs pypdf) or .txt resume file."""
        if pdf_path.lower().endswith(".txt"):
            with open(pdf_path, "r", encoding="utf-8") as handle:
                return handle.read()
        try:
            from pypdf import PdfReader
        except ImportError as error:
            raise RuntimeError("Install pypdf to read PDF files") from error
        reader = PdfReader(pdf_path)
        return "\n".join(page.extract_text() or "" for page in reader.pages)

    def extract_skills(self, text: str) -> List[Skill]:
        """Every catalog skill that appears in the text as a whole word."""
        found = []
        for skill in self.skill_catalog:
            pattern = (
                r"(?<![A-Za-z0-9+#])"
                + re.escape(skill.name)
                + r"(?![A-Za-z0-9+#])"
            )
            if re.search(pattern, text, re.IGNORECASE):
                found.append(skill)
        return found

    def extract_education(self, text: str) -> str:
        """Highest education level mentioned, or 'Not specified'."""
        for level, pattern in self.EDUCATION_PATTERNS:
            if re.search(pattern, text, re.IGNORECASE):
                return level
        return "Not specified"

    def extract_experience(self, text: str) -> float:
        """Total experience in years from phrases like '2 years'/'6 months'."""
        years = sum(
            float(n)
            for n in re.findall(
                r"(\d+(?:\.\d+)?)\s*\+?\s*(?:years?|yrs?)",
                text,
                re.IGNORECASE,
            )
        )
        months = sum(
            float(n) for n in re.findall(r"(\d+)\s*months?", text, re.IGNORECASE)
        )
        return round(years + months / 12, 1)

    def calculate_score(self, resume: Resume) -> Dict[str, int]:
        """Score out of 100 = skills 40 + education 20 + experience 25 + completeness 15."""
        skills = min(len(resume.skills), 10) * 4
        education = self.EDUCATION_POINTS.get(resume.education, 0)
        experience = min(int(resume.experience_years * 5), 25)
        lowered = resume.raw_text.lower()
        completeness = sum(
            5 for section in ("education", "experience", "skills") if section in lowered
        )
        total = min(skills + education + experience + completeness, 100)
        return {
            "skills": skills,
            "education": education,
            "experience": experience,
            "completeness": completeness,
            "total": total,
        }

    def analyze(self, resume: Resume) -> Resume:
        """Fill the resume's skills/education/experience/score/tips."""
        resume.skills = self.extract_skills(resume.raw_text)
        resume.education = self.extract_education(resume.raw_text)
        resume.experience_years = self.extract_experience(resume.raw_text)
        resume.score = self.calculate_score(resume)["total"]

        tips = []
        if len(resume.skills) < 5:
            tips.append("List at least 5 relevant technical skills.")
        if resume.experience_years == 0:
            tips.append("Add internships, freelance work or projects.")
        if resume.education == "Not specified":
            tips.append("Mention your degree and university clearly.")
        if "projects" not in resume.raw_text.lower():
            tips.append("Add a PROJECTS section with 2-3 projects.")
        resume.tips = tips
        return resume
