package com.sideb.backend.controller;

public class ConfigController {
    
}
package com.sideb.backend.controller;

import java.math.BigDecimal;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/config")
public class ConfigController {

    @Value("${app.shipping-cost}")
    private BigDecimal shippingCost;

    @Value("${app.free-shipping-threshold}")
    private BigDecimal freeShippingThreshold;

    @GetMapping
    public Map<String, Object> getConfig() {
        return Map.of(
                "shippingCost", shippingCost,
                "freeShippingThreshold", freeShippingThreshold
        );
    }
}