package se.lexicon.job_matcher.controller;
import jakarta.validation.Valid;
import lombok.Builder;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.http.codec.ServerSentEvent;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import reactor.core.publisher.Flux;
import se.lexicon.job_matcher.Exceptions.BackendErrorException;
import se.lexicon.job_matcher.service.JobMatcherService;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import se.lexicon.job_matcher.parser.helper;
@Slf4j
@RestController
@RequestMapping("/api/v1/ai")
@RequiredArgsConstructor
public class JobMatcherController {
    private final JobMatcherService jobMatcherService;

    @PostMapping("/match")
    public ResponseEntity matchApplicant(@RequestParam String resume, @RequestParam String job_requirements){
        try {
            return ResponseEntity.ok().body(jobMatcherService.match(resume, job_requirements));
        } catch (BackendErrorException e) {
            return ResponseEntity.internalServerError().body("Something is wrong with the backend");
        }

    }

    @PostMapping("/matchfromfile")
    public ResponseEntity handleFile(@RequestPart MultipartFile resume, @RequestPart MultipartFile jobRequirements){
        final Path uploadDir = Paths.get("uploads");
        if(resume.isEmpty() ||jobRequirements.isEmpty())
        {
            return ResponseEntity.badRequest().body("Both resume and jobRequirements-files are required");
        }
        try {
            Files.createDirectories(uploadDir);

            // First handle resume-file
            String resumeFile = Paths.get(resume.getOriginalFilename()).getFileName().toString();
            Path targetLocation = uploadDir.resolve(resumeFile);
            String requireMentFile = Paths.get(jobRequirements.getOriginalFilename()).getFileName().toString();
            try {
                String resumeText = helper.PDF2Text(new File(requireMentFile));
                String requirementText = helper.PDF2Text(new File(requireMentFile));
            } catch (Exception e) {
                throw new BackendErrorException(e.getMessage());
            }
        } catch (Exception e){
            return ResponseEntity.internalServerError().body("Something went wrong handling files.");
        }

        return ResponseEntity.ok().body("to be continued");
    }
}
