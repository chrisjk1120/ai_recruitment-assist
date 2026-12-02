package se.lexicon.job_matcher.parser;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import se.lexicon.job_matcher.Exceptions.BackendErrorException;

import java.io.File;
import java.io.IOException;
import java.nio.file.Path;




public class helper {

    public static String PDF2Text(File filename){
        try(PDDocument document = Loader.loadPDF(filename)) {
            PDFTextStripper stripper = new PDFTextStripper();
            stripper.setSortByPosition(true);
            return stripper.getText(document);
        } catch (IOException e) {

            throw new BackendErrorException("An error occured parsing provided PDF" + e.getMessage());
        }
    }
}
