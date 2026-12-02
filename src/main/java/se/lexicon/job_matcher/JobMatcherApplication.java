package se.lexicon.job_matcher;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;


@SpringBootApplication
public class JobMatcherApplication {

    public static void main(String[] args) {
        SpringApplication.run(JobMatcherApplication.class, args);
    }

}
