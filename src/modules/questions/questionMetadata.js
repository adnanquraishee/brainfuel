import { buildAcademicProfile } from "./academicProfile";
import { detectChapter, detectSubject, detectTopic, estimateDifficulty } from "@/modules/subjects";

export function buildQuestionMetadata(questionText = "") {
  const subject = detectSubject(questionText);
  const topic = detectTopic(questionText, subject);
  const chapter = detectChapter(questionText, subject);
  const difficulty = estimateDifficulty(questionText);
  const academicProfile = buildAcademicProfile(questionText, subject);

  return {
    subject,
    topic,
    chapter,
    difficulty,
    ...academicProfile,
  };
}
