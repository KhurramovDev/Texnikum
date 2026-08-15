package uz.texnikum.dto;

import java.time.LocalDateTime;

public record LinkCodeResponse(String code, LocalDateTime expiresAt) {
}
