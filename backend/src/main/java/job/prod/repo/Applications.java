package job.prod.repo;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import java.time.LocalDateTime;


//Database table structure
@Entity
public class Applications {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; 

    @Column(nullable = true)
    private String job;
    
    @Column(nullable = true)
    private String position;
    
    @Column(nullable = true)
    private String status;
    
    @Column(nullable = true)
    private String description;
    
    @Column(nullable = true)
    private LocalDateTime date;
    
    @Column(nullable = true)
    private LocalDateTime interviewDate;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getJob() {
        return job;
    }

    public void setJob(String job) {
        this.job = job;
    }

    public LocalDateTime getDate() {
        return date;
    }

    public void setDate(LocalDateTime date) {
        this.date = date;
    }

    public String getPosition() {
        return position;
    }

    public void setPosition(String position) {
        this.position = position;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getDescription() {
        return description;
    }

    public LocalDateTime getInterviewDate() {
        return interviewDate;
    }

    public void setInterviewDate(LocalDateTime interviewDate) {
        this.interviewDate = interviewDate;
    }
    public void setDescription(String description) {
        this.description = description;
    }
    
    public Applications() {
        
    }

    public Applications(String job, String position, String status, String description, LocalDateTime date, LocalDateTime interviewDate) {
        this.job = job;
        this.position = position;
        this.status = status;
        this.description = description;
        this.interviewDate = interviewDate;
        this.date = date;
    }
}
