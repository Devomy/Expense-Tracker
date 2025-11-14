package com.expensetracker.expensetracker;

import com.expensetracker.expensetracker.security.JwtUtil;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class JwtUtilTest {

    private final JwtUtil jwtUtil = new JwtUtil();

    @Test
    void testGenerateAndValidateToken() {
        String username = "testuser";
        String token = jwtUtil.generateToken(username);

        assertNotNull(token);
        assertTrue(jwtUtil.validateToken(token, username));
        assertEquals(username, jwtUtil.extractUsername(token));
    }

    @Test
    void testExpiredOrInvalidTokenFails() {
        String fakeToken = "invalid.token.value";
        assertThrows(Exception.class, () -> jwtUtil.extractUsername(fakeToken));
    }
}
