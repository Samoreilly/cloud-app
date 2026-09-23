package job.prod.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.time.LocalDateTime;
import java.util.Optional;

import job.prod.entity.ApplicationDTO;
import job.prod.entity.Crud;
import job.prod.repo.Applications;
import job.prod.repo.ApplicationsRepo;
import job.prod.repo.User;
import job.prod.repo.UserRepo;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RequestMapping("/api")
@RestController
public class CrudController {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private ApplicationsRepo appRepo;

    @Autowired
    private Crud crud;

    @GetMapping("/id")
    public ResponseEntity<?> currentSession(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("id") == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Not logged in");
        }

        Long id = (Long) session.getAttribute("id");
        Optional<User> user = userRepo.findById(id);

        return user.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.UNAUTHORIZED).build());
    }

    @PostMapping("/application")
    public ResponseEntity<String> application(@RequestBody ApplicationDTO form, HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("id") == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not logged in");
        }

        Long id = (Long) session.getAttribute("id");
        User user = userRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Applications app = new Applications();
        app.setUser(user);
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
    public ResponseEntity<?> getAppData(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("id") == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Not logged in");
        }

        Long id = (Long) session.getAttribute("id");
        return ResponseEntity.ok(appRepo.findApplicationsByUser_Id(id));
    }

    @PostMapping("/editapp")
    public ResponseEntity<String> editApp(@RequestBody Applications form, HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("id") == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Not logged in");
        }

        Applications appId = appRepo.findApplicationsById(form.getId());
        if (appId == null) {
            return ResponseEntity.badRequest().body("Application not found");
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
    public ResponseEntity<String> deleteApp(@RequestParam String id, HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session == null || session.getAttribute("id") == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Not logged in");
        }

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
