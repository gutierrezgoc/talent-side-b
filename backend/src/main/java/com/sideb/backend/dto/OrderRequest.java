package com.sideb.backend.dto;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record OrderRequest(

    @NotEmpty(message = "El pedido debe contener productos")
    List<@NotNull @Valid Item> items

) {

    public record Item(

        @NotNull(message = "El producto es obligatorio")
        @Positive
        Long productId,

        @NotNull(message = "La cantidad es obligatoria")
        @Positive(message = "La cantidad debe ser mayor que cero")
        Integer quantity

    ) {
    }
}