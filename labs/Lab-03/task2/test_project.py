"""test_project.py - unit tests for the Resume Analyzer and Job Matcher."""
import unittest

from analyzer import ResumeAnalyzer
from matcher import JobMatcher
from models import Application, Job, MatchResult, Notification, Resume, Skill
from users import Administrator, Candidate, Recruiter, User

PYTHON = Skill(1, "Python", "Language")
SQL = Skill(2, "SQL", "Database")
GIT = Skill(3, "Git", "Tool")
CV = (
    "EDUCATION\nBS Software Engineering\nSKILLS\nPython, MySQL, Git\n"
    "EXPERIENCE\n1 year at ABC, 6 months at XYZ\nPROJECTS\nBlog"
)


class ModelTests(unittest.TestCase):
    def test_skill_equality_ignores_case(self):
        self.assertEqual(Skill(9, "python", "x"), PYTHON)

    def test_job_rejects_duplicate_skill(self):
        job = Job(1, "Dev", "ABC", "Karachi", "Full-time", "2026-12-01")
        self.assertTrue(job.add_required_skill(PYTHON))
        self.assertFalse(job.add_required_skill(Skill(7, "PYTHON", "x")))

    def test_application_status_validation(self):
        job = Job(1, "Dev", "ABC", "Karachi", "Full-time", "2026-12-01")
        app = Application(4, job, 80)
        self.assertTrue(app.update_status("Hired"))
        self.assertFalse(app.update_status("Maybe"))
        self.assertEqual(app.status, "Hired")

    def test_match_result_labels(self):
        job = Job(1, "Dev", "ABC", "Karachi", "Full-time", "2026-12-01")
        self.assertEqual(MatchResult(job, 85, [], []).get_label(), "Excellent Match")
        self.assertEqual(MatchResult(job, 30, [], ["Git"]).get_label(), "Low Match")

    def test_notification_flow(self):
        note = Notification(1, 4, "Hello", "info")
        self.assertEqual(note.send(), "[INFO] To user 4: Hello")
        note.mark_read()
        self.assertTrue(note.is_read)


class UserTests(unittest.TestCase):
    def test_user_is_abstract(self):
        with self.assertRaises(TypeError):
            User(1, "A", "a@x.com", "pw", "Candidate")

    def test_login_and_block(self):
        admin = Administrator(1, "Admin", "admin@x.com", "pw")
        user = Candidate(2, "Ali", "ali@x.com", "secret")
        self.assertTrue(user.login("ALI@x.com", "secret"))
        self.assertFalse(user.login("ali@x.com", "wrong"))
        admin.block_user(user)
        self.assertFalse(user.login("ali@x.com", "secret"))

    def test_admin_cannot_be_blocked(self):
        admin = Administrator(1, "Admin", "admin@x.com", "pw")
        self.assertIn("denied", admin.block_user(admin))

    def test_candidate_duplicate_application(self):
        user = Candidate(2, "Ali", "ali@x.com", "pw")
        job = Job(1, "Dev", "ABC", "Karachi", "Full-time", "2026-12-01")
        user.apply_to_job(job, 70)
        with self.assertRaises(ValueError):
            user.apply_to_job(job, 70)

    def test_recruiter_owns_only_own_jobs(self):
        boss, other = (
            Recruiter(3, "A", "a@x.com", "pw", "ABC"),
            Recruiter(4, "B", "b@x.com", "pw", "XYZ"),
        )
        job = boss.post_job(Job(1, "Dev", "ABC", "Karachi", "Full-time", "-"))
        self.assertTrue(boss.add_required_skill(job, PYTHON))
        with self.assertRaises(PermissionError):
            other.add_required_skill(job, PYTHON)


class AnalyzerAndMatcherTests(unittest.TestCase):
    def setUp(self):
        self.analyzer = ResumeAnalyzer([PYTHON, SQL, GIT])
        self.resume = self.analyzer.analyze(Resume(1, 4, "cv.txt", CV))

    def test_whole_word_skill_matching(self):
        names = self.resume.get_skill_names()
        self.assertEqual(names, ["Python", "Git"])  # MySQL != SQL

    def test_education_and_experience(self):
        self.assertEqual(self.resume.education, "Bachelor's")
        self.assertEqual(self.resume.experience_years, 1.5)

    def test_score_is_sum_of_parts(self):
        parts = self.analyzer.calculate_score(self.resume)
        self.assertEqual(parts["total"], 8 + 14 + 7 + 15)

    def test_matcher_score_and_ranking(self):
        job1 = Job(1, "A", "X", "K", "F", "-", 0, [PYTHON, SQL])
        job2 = Job(2, "B", "X", "K", "F", "-", 0, [PYTHON, GIT])
        result = JobMatcher().match(self.resume, job1)
        self.assertEqual((result.score, result.missing_skills), (50, ["SQL"]))
        best = JobMatcher().suggest_jobs(self.resume, [job1, job2], 1)
        self.assertEqual(best[0].job.title, "B")


if __name__ == "__main__":
    unittest.main(verbosity=2)
