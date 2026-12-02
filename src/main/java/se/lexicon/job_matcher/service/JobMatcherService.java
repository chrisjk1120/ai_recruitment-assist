package se.lexicon.job_matcher.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.openai.OpenAiChatModel;
import org.springframework.stereotype.Service;

@Service
public class JobMatcherService {
    private final ChatClient chatClient;
    private final OpenAiChatModel chatModel;


    public JobMatcherService(OpenAiChatModel openAiChatModel, ChatClient.Builder builder){
        this.chatModel = openAiChatModel;
        this.chatClient = builder.build();

    }

    public String match(String resume, String requirements)
    {

        return "i am in backend." + resume + ", "+requirements;
    }
}
