package se.lexicon.job_matcher.Exceptions;

public class BackendErrorException extends RuntimeException {
    public BackendErrorException(String message) {
        super(message);
    }
}
