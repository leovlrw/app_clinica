package com.medpro.medpro.model.entity;

import java.time.Duration;
import java.time.LocalDateTime;

import com.medpro.medpro.enums.MotivoCancelamento;

import jakarta.persistence.*; 
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "consulta")
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
public class Consulta {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "id_paciente", nullable = false)
    private Paciente paciente;

    @ManyToOne
    @JoinColumn(name = "id_medico", nullable = false)
    private Medico medico;

    @Column(name = "data_hora_consulta", nullable = false)
    private LocalDateTime dataHoraConsulta;

    private boolean cancelada;

    @Enumerated(EnumType.STRING)
    private MotivoCancelamento motivoCancelamento;

    
    public void verificarDisponibilidadeDeHorario() { 
        var agora = LocalDateTime.now();
        var trintaMinutosFuturo = agora.plusMinutes(30);

        if (this.dataHoraConsulta.isBefore(trintaMinutosFuturo)) {
            throw new IllegalArgumentException("Erro: É necessário agendar com pelo menos 30 minutos de antecedência.");
        }

        // Regra: Domingo Fechado
        if (this.dataHoraConsulta.getDayOfWeek().getValue() == 7) {
            throw new IllegalArgumentException("Erro: A clínica não possui expediente aos domingos.");
        }

       
        var hora = dataHoraConsulta.getHour();
        if (hora < 7 || hora >= 19) {
            throw new IllegalArgumentException("Erro: Horário inválido. Selecione entre 07:00 e 19:00.");
        }
    }

    public void realizarCancelamento(MotivoCancelamento motivo) { 
        if (this.cancelada) {
            throw new IllegalArgumentException("Esta consulta já se encontra cancelada no sistema.");
        }

       
        var agora = LocalDateTime.now();
        var horasRestantes = Duration.between(agora, this.dataHoraConsulta).toHours();

        if (horasRestantes < 24) {
            throw new IllegalArgumentException("Não é possível cancelar. O prazo limite é de 24 horas antes.");
        }

        this.cancelada = true;
        this.motivoCancelamento = motivo;
    }
}