package se.lexicon.job_matcher.dto;

import jakarta.validation.constraints.NotNull;
import org.springframework.web.multipart.MultipartFile;

public record FileMatchRequest(
        @NotNull(message="Resume file is requred")
        MultipartFile resume,
        @NotNull(message="Job application-file is required")
        MultipartFile job_requirements) {
}