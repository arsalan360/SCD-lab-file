"""main.py - Demo of the Resume Analyzer and Job Matcher (Lab 03, Task 2)."""
import json
import os
from typing import Dict, List

from analyzer import ResumeAnalyzer
from matcher import JobMatcher
from models import Job, Notification, Resume, Skill
from users import Administrator, Candidate, Recruiter, User


def load_dataset(path: str) -> Dict:
    """Read the LLM generated dataset and build every object from it."""
    with open(path, "r", encoding="utf-8") as handle:
        data = json.load(handle)

    skills = [Skill(s["skill_id"], s["name"], s["category"]) for s in data["skills"]]
    by_name = {skill.name: skill for skill in skills}

    users: List[User] = []
    for u in data["users"]:
        if u["role"] == "Administrator":
            users.append(
                Administrator(u["user_id"], u["name"], u["email"], u["password"])
            )
        elif u["role"] == "Recruiter":
            users.append(
                Recruiter(
                    u["user_id"], u["name"], u["email"], u["password"], u["company"]
                )
            )
        else:
            users.append(Candidate(u["user_id"], u["name"], u["email"], u["password"]))

    jobs = [
        Job(
            j["job_id"],
            j["title"],
            j["company"],
            j["location"],
            j["job_type"],
            j["deadline"],
            j["posted_by"],
            [by_name[name] for name in j["required_skills"]],
        )
        for j in data["jobs"]
    ]

    resumes = [
        Resume(
            r["resume_id"],
            r["candidate_id"],
            r["file_name"],
            "\n".join(r["raw_text"]),
        )
        for r in data["resumes"]
    ]
    return {"skills": skills, "users": users, "jobs": jobs, "resumes": resumes}


def heading(title: str) -> None:
    print("\n" + "=" * 70)
    print(title)
    print("=" * 70)


def main() -> None:
    base_dir = os.path.dirname(os.path.abspath(__file__))
    data = load_dataset(os.path.join(base_dir, "data", "dataset.json"))
    users, jobs = data["users"], data["jobs"]
    admin, sara, kamran = users[0], users[1], users[2]
    candidates = {u.user_id: u for u in users if isinstance(u, Candidate)}

    heading("1. DATASET LOADED")
    print(
        f"Skills: {len(data['skills'])} | Users: {len(users)} | "
        f"Jobs: {len(jobs)} | Resumes: {len(data['resumes'])}"
    )
    for user in (admin, sara, kamran, candidates[4]):
        print(
            f"  {user.role:<14}{user.name:<16}first menu item: {user.get_menu()[0]}"
        )

    heading("2. RESUME ANALYSIS")
    analyzer = ResumeAnalyzer(data["skills"])
    print(
        f"{'Candidate':<14}{'Education':<14}{'Exp(yrs)':<10}{'Skills':<8}{'Score':<6}"
    )
    for resume in data["resumes"]:
        analyzer.analyze(resume)
        candidate = candidates[resume.candidate_id]
        candidate.upload_resume(resume)
        print(
            f"{candidate.name:<14}{resume.education:<14}"
            f"{resume.experience_years:<10}{len(resume.skills):<8}{resume.score:<6}"
        )

    hamza = candidates[4]
    resume = hamza.resume
    print(f"\nDetails for {hamza.name}:")
    print("  Skills  :", ", ".join(resume.get_skill_names()))
    parts = analyzer.calculate_score(resume)
    print(
        f"  Score   : skills {parts['skills']} + education "
        f"{parts['education']} + experience {parts['experience']} + "
        f"completeness {parts['completeness']} = {parts['total']}"
    )
    print("  Tips    :", resume.tips or "none")
    print("Fatima's tips:", *candidates[7].resume.tips, sep="\n  - ")

    heading("3. JOB MATCHING")
    matcher = JobMatcher()
    print(f"Top 3 jobs for {hamza.name}:")
    for result in matcher.suggest_jobs(resume, jobs, top_n=3):
        print(
            f"  {result.score:>3}%  {result.job.title:<28} {result.get_label()}"
        )
    best = matcher.suggest_jobs(resume, jobs, top_n=1)[0]
    print("Matched:", best.matched_skills, "| Missing:", best.missing_skills)
    print("Advice :", best.get_suggestion())

    heading("4. CANDIDATE WORKFLOW")
    print("Login OK        :", hamza.login("HAMZA.ALI@example.com", "hamza@123"))
    print("Login wrong pwd :", hamza.login("hamza.ali@example.com", "abc"))
    print(
        "Save job 103    :",
        hamza.save_job(jobs[2]),
        "| again:",
        hamza.save_job(jobs[2]),
    )
    application = hamza.apply_to_job(best.job, best.score)
    print(
        f"Applied: #{application.app_id} {application.job.title} "
        f"({application.match_score}%) on {application.date_applied}"
    )
    try:
        hamza.apply_to_job(best.job, best.score)
    except ValueError as error:
        print("Duplicate apply ->", error)

    heading("5. RECRUITER WORKFLOW")
    print(
        "Update status   :",
        application.update_status("Shortlisted"),
        "->",
        application.status,
    )
    print("Invalid status  :", application.update_status("Maybe"))
    note = Notification(
        1,
        hamza.user_id,
        f"You are shortlisted for {best.job.title}.",
        "status",
    )
    hamza.add_notification(note)
    print(note.send())
    note.mark_read()
    print("Notification read :", note.is_read)

    new_job = sara.post_job(
        Job(
            107,
            "QA Engineer",
            "TechNova Solutions",
            "Karachi",
            "Full-time",
            "2027-01-31",
        )
    )
    print("Posted job      :", new_job.title, "by user", new_job.posted_by)
    skill_git = data["skills"][16]
    print("Add skill (own job):", sara.add_required_skill(new_job, skill_git))
    print("Add again          :", sara.add_required_skill(new_job, skill_git))
    try:
        kamran.add_required_skill(new_job, skill_git)
    except PermissionError as error:
        print("Other recruiter ->", error)

    heading("6. ADMINISTRATOR WORKFLOW")
    print(admin.block_user(candidates[7]))
    print(admin.block_user(admin))
    print(
        "Blocked user login :",
        candidates[7].login("fatima.noor@example.com", "fatima@123"),
    )
    backup_path = os.path.join(base_dir, "backup", "database_backup.json")
    print(admin.backup_database(users, jobs + [new_job], backup_path))


if __name__ == "__main__":
    main()
