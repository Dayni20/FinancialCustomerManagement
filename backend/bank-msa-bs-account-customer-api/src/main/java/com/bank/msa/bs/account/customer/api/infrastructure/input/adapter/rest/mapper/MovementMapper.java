package com.bank.msa.bs.account.customer.api.infrastructure.input.adapter.rest.mapper;

import com.bank.msa.bs.account.customer.api.domain.Movement;
import com.bank.msa.bs.account.customer.api.infrastructure.input.adapter.rest.models.TransactionRequest;
import com.bank.msa.bs.account.customer.api.infrastructure.input.adapter.rest.models.TransactionResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

@Mapper(componentModel = "spring")
public interface MovementMapper {

    MovementMapper INSTANCE = Mappers.getMapper(MovementMapper.class);

    @Mapping(target = "movementId", ignore = true)
    @Mapping(target = "accountId", ignore = true)
    @Mapping(target = "finalAmount", ignore = true)
    @Mapping(target = "accountNumber", source = "accountNumber")
    @Mapping(target = "transactionType", source = "transactionType")
    @Mapping(target = "amount", source = "amount")
    Movement toDomainFromCreate(TransactionRequest request);

    @Mapping(target = "movementId", ignore = true)
    @Mapping(target = "accountId", ignore = true)
    @Mapping(target = "finalAmount", ignore = true)
    @Mapping(target = "accountNumber", ignore = true)
    @Mapping(target = "transactionType", source = "transactionType")
    @Mapping(target = "amount", source = "amount")
    Movement toDomainFromUpdate(TransactionRequest request);

    @Mapping(target = "movementId", source = "movementId")
    @Mapping(target = "accountNumber", source = "accountNumber")
    @Mapping(target = "transactionType", source = "transactionType")
    @Mapping(target = "amount", source = "amount")
    @Mapping(target = "finalAmount", source = "finalAmount")
    TransactionResponse toResponse(Movement domain);
}