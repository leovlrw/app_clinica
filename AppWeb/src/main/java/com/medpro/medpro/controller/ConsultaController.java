package com.medpro.medpro.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.UriComponentsBuilder; // ADICIONEI ESSE IMPORT

import com.medpro.medpro.model.dto.*;
import com.medpro.medpro.service.ConsultaService;

import jakarta.transaction.Transactional;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/consultas")
public class ConsultaController {

    @Autowired
    private ConsultaService service;

    
    @PostMapping
    @Transactional
    public ResponseEntity<?> agendar(@RequestBody @Valid DadosAgendamentoConsulta dados, UriComponentsBuilder uriBuilder) {
        var consulta = service.agendar(dados);
        
        
        var uri = uriBuilder.path("/consultas/{id}").buildAndExpand(consulta.getId()).toUri();
        
        return ResponseEntity.created(uri).body(new DadosDetalhamentoConsulta(consulta));
    }

    
    @DeleteMapping("/{id}") 
    @Transactional
    public ResponseEntity<?> cancelarAgendamento(@PathVariable Long id, @RequestBody @Valid DadosCancelamentoConsulta dados) {
        
        service.cancelar(dados); 
        return ResponseEntity.noContent().build();
    }
}