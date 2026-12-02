package se.lexicon.job_matcher.controller;
import jakarta.validation.Valid;
import lombok.Builder;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.http.MediaType;
import org.springframework.http.codec.ServerSentEvent;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import reactor.core.publisher.Flux;
import se.lexicon.job_matcher.Exceptions.BackendErrorException;
import se.lexicon.job_matcher.service.JobMatcherService;

@Slf4j
@RestController
@RequestMapping("/api/v1/ai")
@RequiredArgsConstructor
public class JobMatcherController {
    private final JobMatcherService jobMatcherService;

    @PostMapping("/match")
    public String matchApplicant(@RequestParam String resume, @RequestParam String job_requirements){
        try {
            return jobMatcherService.match(resume, job_requirements);
        } catch (BackendErrorException e) {
            return "Something is wrong with the backend";
        }

    }

    @RequestMapping("/matchfromfile")
    public String handleFile(@RequestParam MultipartFile resume, @RequestParam MultipartFile jobRequirements){

    }
}
