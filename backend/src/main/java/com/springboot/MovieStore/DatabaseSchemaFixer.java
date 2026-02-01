package com.springboot.MovieStore;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class DatabaseSchemaFixer {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @PostConstruct
    public void fixSchema() {
        try {
            System.out.println("Applying database schema fixes (LONGTEXT for URLs)...");
            
            // Forcefully alter the columns to LONGTEXT to handle large Base64 strings or long URLs
            jdbcTemplate.execute("ALTER TABLE actors MODIFY profile_photo_url LONGTEXT");
            jdbcTemplate.execute("ALTER TABLE movies MODIFY trailer_url LONGTEXT");
            jdbcTemplate.execute("ALTER TABLE songs MODIFY audio_url LONGTEXT");
            
            System.out.println("Database schema fixes applied successfully.");
        } catch (Exception e) {
            System.err.println("Warning: Could not apply schema fix automatically: " + e.getMessage());
            System.err.println("You may need to run this manually in MySQL: ALTER TABLE actors MODIFY profile_photo_url LONGTEXT");
        }
    }
}
