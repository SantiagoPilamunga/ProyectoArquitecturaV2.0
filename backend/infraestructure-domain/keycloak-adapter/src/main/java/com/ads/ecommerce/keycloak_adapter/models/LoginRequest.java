package com.ads.ecommerce.keycloak_adapter.models;

import lombok.Data;

@Data
public class LoginRequest {

    private String username;
    private String password;

}