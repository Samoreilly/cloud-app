package job.prod.controller;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import job.prod.entity.ApplicationDTO;
import job.prod.repo.Applications;

public class ApplicationCheck {

    public static String checkNew(ApplicationDTO form) {
        String fields = checkFields(form.getJob(), form.getPosition(), form.getStatus(), form.getDescription());
        if (fields != null) {
            return fields;
        }
        if (isNewPastDate(form.getInterviewDate(), null)) {
            return "interview date cannot be before today";
        }
        return null;
    }

    public static String checkEdit(Applications form, LocalDateTime existingInterview) {
        String fields = checkFields(form.getJob(), form.getPosition(), form.getStatus(), form.getDescription());
        if (fields != null) {
            return fields;
        }
        if (isNewPastDate(form.getInterviewDate(), existingInterview)) {
            return "interview date cannot be before today";
        }
        return null;
    }

    private static boolean isNewPastDate(LocalDateTime incoming, LocalDateTime existing) {
        if (incoming == null || !incoming.isBefore(LocalDateTime.now())) {
            return false;
        }
        if (existing == null) {
            return true;
        }
        return !incoming.truncatedTo(ChronoUnit.MINUTES).equals(existing.truncatedTo(ChronoUnit.MINUTES));
    }

    //Check that all fields are filled and correctly
    private static String checkFields(String job, String position, String status, String description) {
        if (blank(job) || blank(position) || blank(status) || blank(description)) {
            return "fill in company, position, status and description";
        }
        if (!status.equals("Hired") && !status.equals("Interviewing") && !status.equals("Offered") && !status.equals("Rejected")) {
            return "status is not valid";
        }
        return null;
    }

    private static boolean blank(String value) {
        return value == null || value.isBlank();
    }
}
