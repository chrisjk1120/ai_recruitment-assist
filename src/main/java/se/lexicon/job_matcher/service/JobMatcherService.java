package se.lexicon.job_matcher.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.messages.Message;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.chat.prompt.PromptTemplate;
import org.springframework.ai.chat.prompt.SystemPromptTemplate;
import org.springframework.ai.openai.OpenAiChatModel;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import se.lexicon.job_matcher.ApplicantData;
import se.lexicon.job_matcher.Exceptions.BackendErrorException;
import se.lexicon.job_matcher.ApplicantData;
import se.lexicon.job_matcher.Skill;
import java.util.List;
import java.util.Map;

@Service
public class JobMatcherService {

    private final OpenAiChatModel chatModel;
    private final ChatClient chatClient;
    private final Resource systemPromptResource;
    private final Resource userPromptResource;

    public JobMatcherService(
            OpenAiChatModel chatModel,
            ChatClient.Builder builder,
            @Value("classpath:prompts/system-prompt.st") Resource systemPromptResource,
            @Value("classpath:prompts/job-matcher.st") Resource userPromptResource) {
        this.chatModel = chatModel;
        this.chatClient = builder.build();
        this.systemPromptResource = systemPromptResource;
        this.userPromptResource = userPromptResource;
    }

    public ApplicantData match(String resume, String requirements) {
        Message systemMessage = new SystemPromptTemplate(systemPromptResource).createMessage();
        Message userMessage = new PromptTemplate(userPromptResource)
                .createMessage(Map.of(
                        "resume", resume,
                        "requirements", requirements
                ));
        try {
            Prompt prompt = new Prompt(List.of(systemMessage, userMessage));
            return chatClient.prompt()
                    .system(systemPromptResource)
                    .user(u -> u.text(userPromptResource)
                    .param("resume",resume)
                            .param("requirements",requirements))
                    .call()
                    .entity(ApplicantData.class);
        } catch (Exception e) {
            throw new BackendErrorException("Something is wrong with backend");
        }
    }
}