package uz.texnikum.security;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtFilter jwtFilter;

    @Value("${app.cors.allowed-origins}")
    private String allowedOrigins;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable()) // Since we use strictly stateless JWT
            .headers(headers -> headers
                .xssProtection(xss -> xss.and().contentSecurityPolicy(cps -> cps.policyDirectives("default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src * data:; font-src 'self' data:; frame-ancestors 'none';")))
                .frameOptions(frame -> frame.deny())
                .contentTypeOptions(contentTypeOptions -> {})
                .httpStrictTransportSecurity(hsts -> hsts.includeSubDomains(true).maxAgeInSeconds(31536000))
            )
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                // Public endpoints — no auth required
                .requestMatchers(HttpMethod.POST, "/api/auth/login").permitAll()
                .requestMatchers(HttpMethod.GET,  "/api/programs/**").permitAll()
                .requestMatchers(HttpMethod.GET,  "/api/announcements").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/admissions").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/files/upload").permitAll()
                .requestMatchers(HttpMethod.GET,  "/uploads/**").permitAll()
                // Leaders — GET public, mutate admin only
                .requestMatchers(HttpMethod.GET,    "/api/leaders/**").permitAll()
                .requestMatchers(HttpMethod.POST,   "/api/leaders/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.PUT,    "/api/leaders/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/api/leaders/**").hasRole("ADMIN")
                // Teachers — GET public, mutate admin only
                .requestMatchers(HttpMethod.GET,    "/api/teachers/**").permitAll()
                .requestMatchers(HttpMethod.POST,   "/api/teachers/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.PUT,    "/api/teachers/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/api/teachers/**").hasRole("ADMIN")
                // Admin only
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.POST,   "/api/programs/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.PUT,    "/api/programs/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/api/programs/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.POST,   "/api/admin/announcements/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.PUT,    "/api/admin/announcements/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/api/admin/announcements/**").hasRole("ADMIN")
                // Portal (student) endpoints require auth
                .requestMatchers("/api/portal/**").authenticated()
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of(allowedOrigins));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }
}
