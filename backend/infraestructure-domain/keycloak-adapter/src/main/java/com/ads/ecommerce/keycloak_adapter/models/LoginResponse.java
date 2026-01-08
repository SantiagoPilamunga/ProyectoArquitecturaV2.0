package com.ads.ecommerce.keycloak_adapter.models;

import lombok.Data;

@Data
public class LoginResponse {
    
    private String token;
    private UserSessionInfo user;

}
