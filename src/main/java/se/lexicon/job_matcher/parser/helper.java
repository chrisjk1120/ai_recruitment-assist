package se.lexicon.job_matcher.parser;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import se.lexicon.job_matcher.Exceptions.BackendErrorException;

import java.io.File;
import java.io.IOException;
import ai.philterd.phileas.PhileasConfiguration;
import ai.philterd.phileas.policy.Policy;
import ai.philterd.phileas.model.filtering.TextFilterResult;
import ai.philterd.phileas.services.context.DefaultContextService;
import ai.philterd.phileas.services.disambiguation.vector.InMemoryVectorService;
import ai.philterd.phileas.services.filters.filtering.PlainTextFilterService;
import java.util.Properties;
import java.nio.file.Path;




public class helper {

    public static String PDF2Text(File filename){
        try(PDDocument document = Loader.loadPDF(filename)) {
            PDFTextStripper stripper = new PDFTextStripper();
            stripper.setSortByPosition(true);
            return PIIRedactor(stripper.getText(document)); // Run the text through the redactor
        } catch (IOException e) {

            throw new BackendErrorException("An error occured parsing provided PDF" + e.getMessage());
        }
    }

    private static String PIIRedactor(String strippedText)
    {
        PhileasConfiguration config = new PhileasConfiguration(new Properties());
        PlainTextFilterService filterService = new PlainTextFilterService(
                config,
                new DefaultContextService(),
                new InMemoryVectorService(),
                null

        );
        Policy policy = Policy.fromPhiSQL("""
                        REDACT EMAIL_ADDRESS WITH REDACT;
                        REDACT PHONE_NUMBER WITH REDACT;
                        REDACT SSN WITH REDACT;
                        """

        );
        try {
            TextFilterResult result = filterService.filter(policy, "doc-context", strippedText);
            return result.getFilteredText();
        } catch (Exception e) {
            throw new BackendErrorException("Problem occured during PII-filtering: " + e.getMessage() );
        }
    }
}

