package job.prod.controller;

import java.time.LocalDateTime;

import job.prod.entity.ApplicationDTO;
import job.prod.repo.Applications;
import job.prod.repo.ApplicationsRepo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RequestMapping("/api")
@RestController
public class CrudController {

    @Autowired
    private ApplicationsRepo appRepo;

    @PostMapping("/application")
    public ResponseEntity<String> application(@RequestBody ApplicationDTO form) {
        String problem = ApplicationCheck.checkNew(form);
        if (problem != null) {
            return ResponseEntity.badRequest().body(problem);
        }

        Applications app = new Applications();
        app.setJob(form.getJob());
        app.setPosition(form.getPosition());
        app.setStatus(form.getStatus());
        app.setDescription(form.getDescription());
        app.setDate(LocalDateTime.now());
        app.setInterviewDate(form.getInterviewDate());

        appRepo.save(app);
        return ResponseEntity.ok("Application received");
    }

    @GetMapping("/appdata")
    public ResponseEntity<?> getAppData() {
        return ResponseEntity.ok(appRepo.findAll());
    }

    @PostMapping("/editapp")
    public ResponseEntity<String> editApp(@RequestBody Applications form) {
        Applications appId = appRepo.findApplicationsById(form.getId());
        if (appId == null) {
            return ResponseEntity.badRequest().body("Application not found");
        }

        String problem = ApplicationCheck.checkEdit(form, appId.getInterviewDate());
        if (problem != null) {
            return ResponseEntity.badRequest().body(problem);
        }

        appId.setJob(form.getJob());
        appId.setPosition(form.getPosition());
        appId.setStatus(form.getStatus());
        appId.setDescription(form.getDescription());
        appId.setInterviewDate(form.getInterviewDate());

        appRepo.save(appId);
        return ResponseEntity.ok("Application updated");
    }

    @PostMapping("/deleteapp")
    public ResponseEntity<String> deleteApp(@RequestParam String id) {
        Long trackId;
        try {
            trackId = Long.parseLong(id);
        } catch (NumberFormatException e) {
            return ResponseEntity.badRequest().body("Invalid ID format");
        }

        Applications appId = appRepo.findApplicationsById(trackId);
        if (appId == null || !appRepo.existsById(trackId)) {
            return ResponseEntity.badRequest().body("Application does not exist");
        }

        appRepo.delete(appId);
        return ResponseEntity.ok("Application deleted");
    }
}
