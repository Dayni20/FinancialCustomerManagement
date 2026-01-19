package com.bank.msa.bs.account.customer.api.infrastructure.input.adapter.rest.impl;

import com.bank.msa.bs.account.customer.api.application.port.input.ReportService;
import com.bank.msa.bs.account.customer.api.infrastructure.input.adapter.rest.ReportsApi;
import com.bank.msa.bs.account.customer.api.infrastructure.input.adapter.rest.models.AccountStatement;
import lombok.RequiredArgsConstructor;
import java.util.Base64;
import com.bank.msa.bs.account.customer.api.infrastructure.input.adapter.rest.models.DownloadAccountStatementPdf200Response;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
@RestController
@RequiredArgsConstructor
public class ReportController implements ReportsApi {

    private final ReportService reportService;


    public ResponseEntity<AccountStatement> getAccountStatement(Integer customerId, LocalDate startDate, LocalDate endDate) {
        AccountStatement statement = reportService.getAccountStatement(String.valueOf(customerId), startDate, endDate);
        return ResponseEntity.ok(statement);
    }

    public ResponseEntity<DownloadAccountStatementPdf200Response> downloadAccountStatementPdf(Integer customerId, LocalDate startDate, LocalDate endDate) {
        if (endDate.isBefore(startDate)) {
            throw new IllegalArgumentException("endDate must be on or after startDate");
        }
        byte[] pdfBytes = reportService.buildAccountStatementPdf(String.valueOf(customerId), startDate, endDate);
        String pdfBase64 = Base64.getEncoder().encodeToString(pdfBytes);
        DownloadAccountStatementPdf200Response response = new DownloadAccountStatementPdf200Response();
        response.setPdfBase64(pdfBase64);
        return ResponseEntity.ok(response);
    }
}