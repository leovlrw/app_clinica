package com.medpro.medpro.infra.exception;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import jakarta.persistence.EntityNotFoundException;

@RestControllerAdvice
public class TratadorDeErros {
    
    
    @ExceptionHandler(EntityNotFoundException.class)
    public ResponseEntity<Void> tratarEntidadeNaoEncontrada(){
        return ResponseEntity.notFound().build();
    }

    
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<List<ErroValidacao>> tratarErroDeValidacao(MethodArgumentNotValidException excecao) {
        var erros = excecao.getFieldErrors();
        return ResponseEntity
            .badRequest()
            .body(erros.stream().map(ErroValidacao::new).toList());
    }

   
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<String> tratarErroDeRegra(IllegalArgumentException excecao) {
        return ResponseEntity
                .badRequest()
                .body(excecao.getMessage());
    }

    
    private record ErroValidacao(String campo, String mensagem) {
        public ErroValidacao(FieldError erro){
            this(erro.getField(), erro.getDefaultMessage());
        }
    }
}