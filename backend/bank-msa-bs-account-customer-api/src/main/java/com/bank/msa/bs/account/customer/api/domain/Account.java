package com.bank.msa.bs.account.customer.api.domain;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
public class Account {
    private Integer accountId;
    private String accountNumber;
    private String accountType;
    private BigDecimal initialAmount;
    private Boolean status;
    private Integer customerId;
    private String customerName;
}
