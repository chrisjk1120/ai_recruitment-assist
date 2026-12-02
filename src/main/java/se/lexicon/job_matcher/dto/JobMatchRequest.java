package se.lexicon.job_matcher.dto;

import jakarta.validation.constraints.NotNull;
import org.hibernate.validator.constraints.Length;
import org.springframework.web.multipart.MultipartFile;

public record JobMatchRequest(
        @NotNull(message="Resume cannot be null")
        @Length(min=200, max=2000)
        String resume,
        @NotNull(message="Jobdescription cannot be null")
        @Length(min=200, max=2000)
        String job_description
) {
}

