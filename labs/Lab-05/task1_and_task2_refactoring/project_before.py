USERS = [
    {"user_id": 1, "name": "M. Anas", "email": "m.anas@mail.com", "role": "seeker"},
    {"user_id": 2, "name": "Sara Malik", "email": "sara@technova.pk", "role": "recruiter"},
]
RESUMES = [
    {"resume_id": 1, "owner_id": 1, "skills": ["Python", "SQL", "Git"], "experience_years": 2, "education": "BSSE"},
]
JOBS = [
    {"job_id": 101, "title": "Junior Python Dev", "required_skills": ["Python", "SQL", "Flask"], "min_experience": 1},
]


class Resume:
    def __init__(self, resume_id, skills, experience_years, education):
        self.resume_id = resume_id
        self.skills = [s.lower() for s in skills]
        self.experience_years = experience_years
        self.education = education

    def has_skill(self, skill):
        return skill.lower() in self.skills


class JobPosting:
    def __init__(self, job_id, title, required_skills, min_experience):
        self.job_id = job_id
        self.title = title
        self.required_skills = [s.lower() for s in required_skills]
        self.min_experience = min_experience


class MatchResult:
    def __init__(self, job_title, score):
        self.job_title = job_title
        self.score = score


class JobSeeker:
    def __init__(self, user_id, name, email):
        self.user_id = user_id
        self.name = name
        self.email = email
        self.resume = None

    def add_resume(self, resume):
        self.resume = resume


class Recruiter:
    def __init__(self, user_id, name, email):
        self.user_id = user_id
        self.name = name
        self.email = email


class Matcher:
    def compute_score(self, resume, job):
        raise NotImplementedError


class KeywordMatcher(Matcher):
    def compute_score(self, resume, job):
        if not job.required_skills:
            return 0.0
        matched = sum(1 for s in job.required_skills if resume.has_skill(s))
        return round((matched / len(job.required_skills)) * 100, 2)


class WeightedMatcher(Matcher):
    def compute_score(self, resume, job):
        skill_part = KeywordMatcher().compute_score(resume, job)
        exp_part = 100.0 if resume.experience_years >= job.min_experience else 0.0
        return round(skill_part * 0.8 + exp_part * 0.2, 2)


if __name__ == "__main__":
    seekers = {}
    for u in USERS:
        if u["role"] == "seeker":
            seekers[u["user_id"]] = JobSeeker(u["user_id"], u["name"], u["email"])
    for r in RESUMES:
        seekers[r["owner_id"]].add_resume(Resume(r["resume_id"], r["skills"], r["experience_years"], r["education"]))
    matcher = WeightedMatcher()
    for j in JOBS:
        job = JobPosting(j["job_id"], j["title"], j["required_skills"], j["min_experience"])
        for seeker in seekers.values():
            result = MatchResult(job.title, matcher.compute_score(seeker.resume, job))
            print(f"{seeker.name} -> {result.job_title}: {result.score}%")
