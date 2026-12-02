package se.lexicon.job_matcher;

import java.util.List;

public record ApplicantData(
        List<String> actionable_insights,
        String match_level,
        List<Skill> strong_relevant_skills,
        List<Skill> weak_skills,
        String applicant_summary,
        List<String> interview_questions
) {
}
