package se.lexicon.job_matcher.service;

import org.springframework.ai.chat.messages.Message;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.chat.prompt.PromptTemplate;
import org.springframework.ai.chat.prompt.SystemPromptTemplate;
import org.springframework.ai.openai.OpenAiChatModel;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import se.lexicon.job_matcher.Exceptions.BackendErrorException;

import java.util.List;
import java.util.Map;

@Service
public class JobMatcherService {

    private final OpenAiChatModel chatModel;
    private final Resource systemPromptResource;
    private final Resource userPromptResource;

    public JobMatcherService(
            OpenAiChatModel chatModel,
            @Value("classpath:prompts/system-prompt.st") Resource systemPromptResource,
            @Value("classpath:prompts/job-matcher.st") Resource userPromptResource) {
        this.chatModel = chatModel;
        this.systemPromptResource = systemPromptResource;
        this.userPromptResource = userPromptResource;
    }

    public String match(String resume, String requirements) {
        Message systemMessage = new SystemPromptTemplate(systemPromptResource).createMessage();
        Message userMessage = new PromptTemplate(userPromptResource)
                .createMessage(Map.of(
                        "resume", resume,
                        "requirements", requirements
                ));
        try {
            Prompt prompt = new Prompt(List.of(systemMessage, userMessage));
            return chatModel.call(prompt)
                    .getResult()
                    .getOutput()
                    .getText();
        } catch (Exception e) {
            throw new BackendErrorException("Something is wrong with backend");
        }
    }
}