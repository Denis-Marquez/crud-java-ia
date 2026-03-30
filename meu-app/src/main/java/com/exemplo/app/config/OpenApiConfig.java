package com.exemplo.app.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Configuração do SpringDoc OpenAPI (Swagger UI).
 * Acessível em: http://localhost:8080/swagger-ui.html
 */
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Task App API")
                        .version("1.0.0")
                        .description("API REST para gerenciamento de tarefas (Tasks). "
                                + "Desenvolvida com Spring Boot 3.x, Spring Data JPA e SQLite.")
                        .contact(new Contact()
                                .name("Desenvolvedor")
                                .email("dev@exemplo.com"))
                        .license(new License()
                                .name("MIT License")
                                .url("https://opensource.org/licenses/MIT")));
    }
}
