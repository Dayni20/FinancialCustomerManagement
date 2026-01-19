package com.bank.msa.bs.account.customer.api.domain;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class Customer extends Person {
    private Integer customerId;
    private String password;
    private Boolean status;
}
