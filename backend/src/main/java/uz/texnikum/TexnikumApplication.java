package uz.texnikum;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class TexnikumApplication {
    public static void main(String[] args) {
        SpringApplication.run(TexnikumApplication.class, args);
    }
}
