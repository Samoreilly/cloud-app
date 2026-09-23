package job.prod;

import java.time.LocalDateTime;
import job.prod.repo.Applications;
import job.prod.repo.ApplicationsRepo;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.hasItem;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ApplicationApiTest {

    @Autowired
    private MockMvc mvc;

    @Autowired
    private ApplicationsRepo appRepo;

    @BeforeEach
    void clean() {
        appRepo.deleteAll();
    }

    //Creates an application and tests if the item exists after creation via two apis
    @Test
    void savesAndListsAnApplication() throws Exception {
        String future = LocalDateTime.now().plusDays(3).withNano(0).toString();

        mvc.perform(post("/api/application")
                .contentType(MediaType.APPLICATION_JSON)
                .content(body("Acme", "Dev", "Hired", "notes", future)))
                .andExpect(status().isOk());

        mvc.perform(get("/api/appdata"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].job", hasItem("Acme")));
    }

    //Tests to see if the application date is valid
    @Test
    void rejectsAnInterviewDateBeforeToday() throws Exception {
        mvc.perform(post("/api/application")
                .contentType(MediaType.APPLICATION_JSON)
                .content(body("Acme", "Dev", "Hired", "notes", "2020-01-01T10:00:00")))
                .andExpect(status().isBadRequest());

        assertEquals(0, appRepo.count());
    }

    //Checks to see if no company name fails as it should
    @Test
    void rejectsABlankCompany() throws Exception {
        mvc.perform(post("/api/application")
                .contentType(MediaType.APPLICATION_JSON)
                .content(body("", "Dev", "Hired", "notes", null)))
                .andExpect(status().isBadRequest());
    }

    //Test to make sure older applications created are not removed due to old date
    @Test
    void keepsAnOlderApplicationAlreadyStored() throws Exception {
        Applications old = new Applications();
        old.setJob("Old Co");
        old.setPosition("Dev");
        old.setStatus("Interviewing");
        old.setDescription("already saved");
        old.setDate(LocalDateTime.now().minusDays(20));
        old.setInterviewDate(LocalDateTime.now().minusDays(10));
        Applications saved = appRepo.save(old);

        mvc.perform(get("/api/appdata"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].job", hasItem("Old Co")));

        mvc.perform(post("/api/editapp")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"id\":" + saved.getId()
                        + ",\"job\":\"Old Co\",\"position\":\"Dev\",\"status\":\"Interviewing\",\"description\":\"already saved\",\"interviewDate\":\""
                        + saved.getInterviewDate().truncatedTo(java.time.temporal.ChronoUnit.MINUTES) + "\"}"))
                .andExpect(status().isOk());
    }

    //Verifys an edit/delete is successful
    @Test
    void editsAndDeletesAnApplication() throws Exception {
        String future = LocalDateTime.now().plusDays(2).withNano(0).toString();
        mvc.perform(post("/api/application")
                .contentType(MediaType.APPLICATION_JSON)
                .content(body("Acme", "Dev", "Offered", "notes", future)))
                .andExpect(status().isOk());

        Long id = appRepo.findAll().get(0).getId();

        mvc.perform(post("/api/editapp")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"id\":" + id + ",\"job\":\"Acme\",\"position\":\"Lead\",\"status\":\"Offered\",\"description\":\"notes\",\"interviewDate\":\"" + future + "\"}"))
                .andExpect(status().isOk());

        mvc.perform(post("/api/deleteapp").param("id", id.toString()))
                .andExpect(status().isOk());

        assertEquals(0, appRepo.count());
    }

    //To match format of the backend
    private String body(String job, String position, String status, String description, String interviewDate) {
        String date = interviewDate == null ? "null" : "\"" + interviewDate + "\"";
        return "{\"job\":\"" + job + "\",\"position\":\"" + position + "\",\"status\":\"" + status
                + "\",\"description\":\"" + description + "\",\"interviewDate\":" + date + "}";
    }
}
